/**
 * IPD DC Summary – API Server v2
 * รองรับ 2 โหมด:
 *   1) BMS Tunnel  → https://[code]-aew.tunnel.hosxp.net/api/sql  (แนะนำ)
 *   2) Direct DB   → MySQL / PostgreSQL ผ่าน hosxp-config.json    (fallback)
 *
 * Auth: BMS Session ID (7 วัน TTL)
 */

const express  = require('express');
const cors     = require('cors');
const crypto   = require('crypto');
const fs       = require('fs');
const path     = require('path');
const https    = require('https');
const http     = require('http');

const app  = express();
const PORT = process.env.PORT || 3001;

const CONFIG_FILE   = path.join(__dirname, 'hosxp-config.json');
const CONFIG_ENC    = path.join(__dirname, 'db-config.enc');
const SESSIONS_FILE = path.join(__dirname, '.sessions.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

/* ═══════════════════════════════════════════
   HTTP helper (ใช้ built-in https/http ไม่ต้องลง module เพิ่ม)
═══════════════════════════════════════════ */
function httpGet(url, headers = {}, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    let urlObj;
    try { urlObj = new URL(url); } catch (e) { return reject(new Error(`URL ไม่ถูกต้อง: ${url}`)); }
    const lib  = urlObj.protocol === 'https:' ? https : http;
    const opts = {
      hostname: urlObj.hostname,
      port:     urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
      path:     urlObj.pathname + urlObj.search,
      method:   'GET',
      headers,
      timeout:  timeoutMs,
      rejectUnauthorized: false,   // รองรับ self-signed cert ของ tunnel
    };
    const req = lib.request(opts, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('Request timeout')); });
    req.on('error', reject);
    req.end();
  });
}

/* แปลง BLOB → base64 รองรับ Buffer / hex string \x... / {type:'Buffer'} / base64 string */
function blobToBase64(data) {
  if (!data) return null;
  if (Buffer.isBuffer(data)) return data.toString('base64');
  if (data && data.type === 'Buffer' && Array.isArray(data.data))
    return Buffer.from(data.data).toString('base64');
  if (typeof data === 'string') {
    const hex = data.startsWith('\\x') ? data.slice(2)
              : data.startsWith('\x00') ? null : null;
    if (hex !== null) return Buffer.from(hex, 'hex').toString('base64');
    /* ถ้าเป็น hex โดยไม่มี prefix */
    if (/^[0-9a-fA-F]+$/.test(data) && data.length % 2 === 0)
      return Buffer.from(data, 'hex').toString('base64');
    return data; /* assume already base64 */
  }
  try { return Buffer.from(data).toString('base64'); } catch { return null; }
}

/* ═══════════════════════════════════════════
   BMS Tunnel Query
═══════════════════════════════════════════ */
function buildSqlString(sql, params) {
  let idx = 0;
  return sql.replace(/\?/g, () => {
    const val = params[idx++];
    if (val === null || val === undefined) return 'NULL';
    if (typeof val === 'number') return String(val);
    return `'${String(val)
      .replace(/\\/g, '\\\\').replace(/'/g, "\\'")
      .replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\0/g, '\\0')}'`;
  });
}

async function runQueryTunnel(sql, params, tunnelUrl, sessionId) {
  const finalSql = buildSqlString(sql, params);
  const base     = tunnelUrl.replace(/\/$/, '');
  const apiUrl   = `${base}/api/sql?sql=${encodeURIComponent(finalSql)}&app=BMS.Dashboard.React`;

  const res = await httpGet(apiUrl, {
    'Cookie':       `bms-session-id=${sessionId}`,
    'X-Session-ID': sessionId,
    'Authorization': `Bearer ${sessionId}`,
    'Accept':       'application/json',
  });

  if (res.status === 401 || res.status === 403)
    throw new Error('Session ไม่ถูกต้องหรือหมดอายุ (Tunnel ปฏิเสธ)');
  if (res.status !== 200)
    throw new Error(`Tunnel API ตอบกลับ HTTP ${res.status}`);

  let data;
  try { data = JSON.parse(res.body); } catch { throw new Error('Tunnel ตอบกลับข้อมูลไม่ถูก format'); }

  if (Array.isArray(data))              return data;
  if (Array.isArray(data?.data))        return data.data;
  if (Array.isArray(data?.rows))        return data.rows;
  if (Array.isArray(data?.result))      return data.result;
  return [];
}

/* ═══════════════════════════════════════════
   Config (direct DB – hosxp-config.json)
═══════════════════════════════════════════ */
const DEFAULT_CONFIG = { dbType:'mysql', host:'localhost', port:3306,
                          database:'hosxp', user:'root', password:'', ssl:false };

function migrateFromEnc() {
  if (!fs.existsSync(CONFIG_ENC)) return null;
  try {
    const key  = crypto.scryptSync('IPD-HOSxP-DC-SummaryKey-2025-v1','hosxp-ipd-dc-summary-salt-v1',32);
    const data = fs.readFileSync(CONFIG_ENC,'utf8').trim().split(':');
    const dec  = crypto.createDecipheriv('aes-256-cbc', key, Buffer.from(data[0],'hex'));
    let out = dec.update(data.slice(1).join(':'),'hex','utf8'); out += dec.final('utf8');
    const cfg = JSON.parse(out);
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg,null,2),'utf8');
    console.log('[INFO] migrated db-config.enc → hosxp-config.json');
    return cfg;
  } catch (e) { return null; }
}

function loadConfig() {
  if (fs.existsSync(CONFIG_FILE)) {
    try { return JSON.parse(fs.readFileSync(CONFIG_FILE,'utf8')); } catch {}
  }
  return migrateFromEnc() || { ...DEFAULT_CONFIG };
}

/* ═══════════════════════════════════════════
   Direct DB Query
═══════════════════════════════════════════ */
async function runQueryDB(sql, params, cfg) {
  if (cfg.dbType === 'postgresql') {
    const { Pool } = require('pg');
    const pool = new Pool({ host:cfg.host, port:parseInt(cfg.port)||5432,
      database:cfg.database, user:cfg.user, password:cfg.password,
      ssl:cfg.ssl?{rejectUnauthorized:false}:false, connectionTimeoutMillis:8000 });
    try {
      let n=1, pgSql = sql.replace(/\?/g, ()=>`$${n++}`);
      return (await pool.query(pgSql, params)).rows;
    } finally { await pool.end(); }
  } else {
    const mysql = require('mysql2/promise');
    const conn  = await mysql.createConnection({ host:cfg.host, port:parseInt(cfg.port)||3306,
      database:cfg.database, user:cfg.user, password:cfg.password,
      ssl:cfg.ssl?{rejectUnauthorized:false}:false, connectTimeout:8000, charset:'UTF8MB4' });
    try { return (await conn.query(sql,params))[0]; }
    finally { await conn.end(); }
  }
}

/* รวม runQuery — ตรวจ mode อัตโนมัติ */
async function runQuery(sql, params, cfg) {
  if (cfg?.mode === 'tunnel') return runQueryTunnel(sql, params, cfg.tunnelUrl, cfg.sessionId);
  return runQueryDB(sql, params, cfg || loadConfig());
}

/* ═══════════════════════════════════════════
   Session Management (7-day TTL)
═══════════════════════════════════════════ */
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const sessions = new Map(); // token → { sessionId, tunnelUrl|null, createdAt }

function loadSessions() {
  if (!fs.existsSync(SESSIONS_FILE)) return;
  try {
    JSON.parse(fs.readFileSync(SESSIONS_FILE,'utf8')).forEach(({token,...v}) => {
      if (Date.now()-v.createdAt < SESSION_TTL_MS) sessions.set(token, v);
    });
    console.log(`[INFO] loaded ${sessions.size} active session(s)`);
  } catch {}
}
function saveSessions() {
  const list = []; sessions.forEach((v,k)=>list.push({token:k,...v}));
  try { fs.writeFileSync(SESSIONS_FILE, JSON.stringify(list),'utf8'); } catch {}
}
function cleanExpired() {
  const now = Date.now();
  for (const [t,{createdAt}] of sessions) if (now-createdAt>=SESSION_TTL_MS) sessions.delete(t);
}
loadSessions();

function requireAuth(req, res, next) {
  const token = (req.headers['authorization']||'').replace('Bearer ','');
  if (!token) return res.status(401).json({ok:false,message:'กรุณาเชื่อมต่อด้วย BMS Session ID ก่อน'});
  cleanExpired();
  if (!sessions.has(token)) return res.status(401).json({ok:false,message:'Session หมดอายุหรือไม่ถูกต้อง กรุณาเชื่อมต่อใหม่'});
  next();
}

function getSessionCfg(req) {
  const token   = (req.headers['authorization']||'').replace('Bearer ','');
  const session = sessions.get(token);
  if (!session) return null;
  if (session.tunnelUrl)
    return { mode:'tunnel', tunnelUrl:session.tunnelUrl, sessionId:session.sessionId };
  return { mode:'db', ...loadConfig() };
}

/* ═══════════════════════════════════════════
   SQL Builder (MySQL syntax for tunnel, dual for direct)
═══════════════════════════════════════════ */
function buildSQL(cfg, opts = {}) {
  const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';

  const groupConcat = isPG
    ? `string_agg(pty.name, ', ')`
    : `GROUP_CONCAT(pty.name SEPARATOR ', ')`;

  let sql = `
    SELECT
        ipt.hn, ipt.an, ipt.regdate, ipt.dchdate,
        concat(p.pname, p.fname, ' ', p.lname)   AS ptname,
        d1.name                                   AS doctorlist,
        d2.name                                   AS dch_doctor,
        (SELECT d.name FROM ipt_doctor_diag idd
         INNER JOIN doctor d ON d.code = idd.audit_doctor_code
         WHERE idd.an = ipt.an AND idd.audit_doctor_code IS NOT NULL AND idd.audit_doctor_code <> ''
         LIMIT 1)                                 AS audit_doctor_name,
        (SELECT d.name FROM ipt_doctor_diag idd
         INNER JOIN doctor d ON d.code = idd.inspect_doctor_code
         WHERE idd.an = ipt.an AND idd.inspect_doctor_code IS NOT NULL AND idd.inspect_doctor_code <> ''
         LIMIT 1)                                 AS inspect_doctor_name,
        ss.ipt_summary_status_name,
        ipt.ward,
        w.name                                    AS ward_name,
        ${isPG
          ? `CONCAT(COALESCE(sp.name,''), CASE WHEN sp.name IS NOT NULL THEN ' - ' ELSE '' END, COALESCE(w.name,''))`
          : `CONCAT(COALESCE(sp.name,''), IF(sp.name IS NOT NULL,' - ',''), COALESCE(w.name,''))`
        }                                         AS spclty_ward_name,
        ${groupConcat}                            AS pttype_name,
        CASE WHEN (SELECT count(*) FROM ipt_doctor_diag WHERE an=ipt.an AND diagtype='1') > 0 THEN 'Y' END  AS dxtext,
        CASE WHEN (SELECT count(*) FROM iptdiag WHERE an=ipt.an AND diagtype='1') > 0 THEN 'Y' END          AS icd10,
        CASE WHEN (SELECT count(*) FROM ipt_doctor_diag WHERE audit_ok='Y' AND an=ipt.an) > 0 THEN 'Y' END  AS audit_ok,
        CASE WHEN (SELECT count(*) FROM ipt_doctor_diag WHERE an=ipt.an AND diagtype='1' AND final_diag='Y') > 0 THEN 'Y' END AS final_diag,
        CASE WHEN (SELECT count(*) FROM operation_oper_note oon
                   INNER JOIN operation_list ol ON ol.operation_id = oon.operation_id
                   WHERE ol.an = ipt.an) > 0 THEN 'Y' END AS operative,
        CASE WHEN (SELECT count(*) FROM operation_image oi
                   LEFT JOIN operation_list ol2 ON ol2.operation_id = oi.operation_id
                   WHERE ol2.an = ipt.an) > 0 THEN 'Y' END AS op_image,
        CASE WHEN dsn.ipt_discharge_summary_note_id IS NOT NULL THEN 'Y' END AS has_summary,
        dsn.summary_note_text,
        dsn.summary_datetime,
        dsn.doctor_code AS summary_doctor_code
    FROM ipt
    LEFT OUTER JOIN patient          p   ON p.hn   = ipt.hn
    LEFT OUTER JOIN ipt_doctor_list  dl  ON dl.an  = ipt.an AND dl.active_doctor='Y' AND dl.ipt_doctor_type_id='1'
    LEFT OUTER JOIN doctor           d1  ON d1.code = dl.doctor
    LEFT OUTER JOIN doctor           d2  ON d2.code = ipt.dch_doctor
    LEFT OUTER JOIN ipt_summary_status ss ON ss.ipt_summary_status_id = ipt.ipt_summary_status_id
    LEFT OUTER JOIN ipt_pttype       ip  ON ip.an    = ipt.an
    LEFT OUTER JOIN pttype           pty ON pty.pttype = ip.pttype
    LEFT OUTER JOIN ward             w   ON w.ward   = ipt.ward
    LEFT OUTER JOIN spclty           sp  ON sp.spclty = ipt.spclty
    LEFT OUTER JOIN (SELECT an, ipt_discharge_summary_note_id, summary_note_text,
                            summary_datetime, doctor_code
                     FROM ipt_discharge_summary_note dsn2
                     WHERE ipt_discharge_summary_note_id = (
                       SELECT MAX(ipt_discharge_summary_note_id)
                       FROM ipt_discharge_summary_note WHERE an = dsn2.an)
                    ) dsn ON dsn.an = ipt.an
    WHERE ${opts.onlyAdmit ? 'ipt.dchdate IS NULL' : "ipt.confirm_discharge = 'Y'"}`;

  const params = [];

  /* dchdate – ระบุแค่วันเริ่ม หรือแค่วันสิ้นสุด หรือทั้งคู่ก็ได้ */
  if (opts.dateStart && opts.dateEnd) { sql += ` AND ipt.dchdate BETWEEN ? AND ?`; params.push(opts.dateStart, opts.dateEnd); }
  else if (opts.dateStart) { sql += ` AND ipt.dchdate >= ?`; params.push(opts.dateStart); }
  else if (opts.dateEnd)   { sql += ` AND ipt.dchdate <= ?`; params.push(opts.dateEnd); }

  /* regdate (admit) */
  if (opts.admitStart && opts.admitEnd) { sql += ` AND ipt.regdate BETWEEN ? AND ?`; params.push(opts.admitStart, opts.admitEnd); }
  else if (opts.admitStart) { sql += ` AND ipt.regdate >= ?`; params.push(opts.admitStart); }
  else if (opts.admitEnd)   { sql += ` AND ipt.regdate <= ?`; params.push(opts.admitEnd); }

  if (opts.statusId)   { sql += ` AND ss.ipt_summary_status_id = ?`; params.push(opts.statusId); }
  if (opts.doctor)     { sql += ` AND (dl.doctor = ? OR ipt.dch_doctor = ?)`; params.push(opts.doctor, opts.doctor); }
  /* ค้นหาชื่อแพทย์ (LIKE) – แพทย์เจ้าของไข้หรือแพทย์ผู้จำหน่าย */
  if (opts.doctorName) {
    const like = `%${opts.doctorName.trim()}%`;
    sql += ` AND (d1.name LIKE ? OR d2.name LIKE ?)`;
    params.push(like, like);
  }
  if (opts.ward)       { sql += ` AND ipt.ward = ?`; params.push(opts.ward); }

  sql += `
    GROUP BY ipt.hn, ipt.an, ipt.regdate, ipt.dchdate,
             ptname, ipt_summary_status_name, d1.name, d2.name,
             ipt.ward, w.name, sp.name,
             dsn.ipt_discharge_summary_note_id, dsn.summary_note_text,
             dsn.summary_datetime, dsn.doctor_code
    ORDER BY ${opts.onlyAdmit ? 'ipt.regdate DESC' : 'ipt.dchdate, ipt.dchtime'}`;

  const ps       = opts.noLimit ? 99999 : Math.min(parseInt(opts.pageSize)||20, 200);
  const offset   = ((opts.page||1)-1)*ps;
  const pagedSQL = isPG ? `${sql} LIMIT ${ps} OFFSET ${offset}` : `${sql} LIMIT ${offset}, ${ps}`;
  const countSQL = `SELECT COUNT(*) AS total FROM (${sql}) AS sub`;
  return { pagedSQL, countSQL, params };
}

/* ═══════════════════════════════════════════
   ROUTES
═══════════════════════════════════════════ */

/* POST /api/connect – เชื่อมต่อด้วย BMS Session ID */
app.post('/api/connect', async (req, res) => {
  const { sessionId, tunnelUrl } = req.body || {};

  if (!sessionId || typeof sessionId !== 'string')
    return res.status(400).json({ok:false, message:'กรุณาระบุ BMS Session ID'});

  const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRe.test(sessionId.trim()))
    return res.status(400).json({ok:false, message:'รูปแบบ Session ID ไม่ถูกต้อง (ต้องเป็น UUID เช่น xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)'});

  let dbTypeInfo = '', hostInfo = '', dbInfo2 = '';

  if (tunnelUrl && tunnelUrl.trim()) {
    /* ── โหมด BMS Tunnel ── */
    const cleanUrl = tunnelUrl.trim().replace(/\/$/, '');
    try {
      await runQueryTunnel('SELECT 1 AS ok', [], cleanUrl, sessionId.trim());
      dbTypeInfo = 'Tunnel'; hostInfo = cleanUrl; dbInfo2 = 'HOSxP BMS';
    } catch (e) {
      return res.status(400).json({ok:false, message:`เชื่อมต่อ Tunnel ไม่ได้: ${e.message}`});
    }
  } else {
    /* ── โหมด Direct DB ── */
    if (!fs.existsSync(CONFIG_FILE)) {
      fs.writeFileSync(CONFIG_FILE, JSON.stringify(DEFAULT_CONFIG,null,2),'utf8');
      return res.status(400).json({ok:false, message:'สร้างไฟล์ hosxp-config.json แล้ว — กรุณาแก้ไข host/database/user/password ให้ถูกต้อง แล้วลองใหม่'});
    }
    const cfg = loadConfig();
    try {
      await runQueryDB('SELECT 1', [], cfg);
      dbTypeInfo = cfg.dbType; hostInfo = cfg.host; dbInfo2 = cfg.database;
    } catch (e) {
      return res.status(400).json({ok:false, message:`เชื่อมต่อ DB ไม่ได้: ${e.message}`});
    }
  }

  cleanExpired();
  const token     = crypto.randomUUID();
  const createdAt = Date.now();
  sessions.set(token, { sessionId:sessionId.trim(), tunnelUrl:tunnelUrl?.trim()||null, createdAt });
  saveSessions();

  res.json({ ok:true, token, expireAt:new Date(createdAt+SESSION_TTL_MS).toISOString(),
             dbType:dbTypeInfo, host:hostInfo, database:dbInfo2,
             mode: tunnelUrl ? 'tunnel' : 'db' });
});

/* POST /api/disconnect */
app.post('/api/disconnect', (req, res) => {
  const token = (req.headers['authorization']||'').replace('Bearer ','');
  if (token) { sessions.delete(token); saveSessions(); }
  res.json({ok:true});
});

/* GET /api/validate-session */
app.get('/api/validate-session', (req, res) => {
  const token = (req.headers['authorization']||'').replace('Bearer ','');
  if (!token) return res.json({ok:false});
  cleanExpired();
  const session = sessions.get(token);
  if (!session) return res.json({ok:false});
  const cfg = session.tunnelUrl
    ? { mode:'tunnel', dbType:'Tunnel', host:session.tunnelUrl, database:'HOSxP BMS' }
    : { mode:'db', ...loadConfig() };
  res.json({ ok:true, expireAt:new Date(session.createdAt+SESSION_TTL_MS).toISOString(),
             dbType:cfg.dbType, host:cfg.host, database:cfg.database,
             mode: session.tunnelUrl ? 'tunnel' : 'db' });
});

/* GET /api/status (no auth) */
app.get('/api/status', (req, res) => {
  const cfg = loadConfig();
  res.json({ok:true, hasConfig:fs.existsSync(CONFIG_FILE),
            dbType:cfg.dbType, host:cfg.host, port:cfg.port, database:cfg.database});
});

/* GET /api/operative-note?an=xxx */
app.get('/api/operative-note', requireAuth, async (req, res) => {
  const { an } = req.query;
  if (!an) return res.status(400).json({ ok: false, message: 'กรุณาระบุ AN' });
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const nameExpr = isPG
      ? `TRIM(COALESCE(p.pname,'') || COALESCE(p.fname,'') || ' ' || COALESCE(p.lname,''))`
      : `TRIM(CONCAT(COALESCE(p.pname,''), COALESCE(p.fname,''), ' ', COALESCE(p.lname,'')))`;

    /* 1. รายการผ่าตัด */
    const sqlOps = `
      SELECT
        ol.operation_id,
        ol.an,
        ol.note,
        ${nameExpr} AS ptname,
        ipt.hn,
        ipt.regdate,
        ipt.dchdate,
        w.name AS wname,
        iptadm.bedno,
        p.birthday
      FROM operation_list ol
      LEFT JOIN ipt      ON ipt.an       = ol.an
      LEFT JOIN patient  p  ON p.hn        = ipt.hn
      LEFT JOIN ward     w  ON w.ward      = ipt.ward
      LEFT JOIN iptadm      ON iptadm.an   = ipt.an
      WHERE ol.an = ?`;

    const operations = await runQuery(sqlOps, [an], cfg);
    if (!operations.length) {
      return res.json({ ok: true, data: [], message: 'ไม่พบข้อมูลการผ่าตัดสำหรับ AN นี้' });
    }

    /* 2. ดึงข้อมูลรายละเอียดแต่ละ operation_id */
    const result = await Promise.all(operations.map(async (op) => {
      const oid = op.operation_id;
      /* PostgreSQL: ใช้ $1::text เพื่อบอก type ชัดเจน, MySQL: ใช้ ? */
      const p1  = isPG ? '$1::text' : '?';
      const oidVal = String(oid); /* ส่งเป็น string เสมอ */

      const safeQuery = async (sql, params) => {
        try { return await runQuery(sql, params, cfg); }
        catch(e) { console.warn('[OP sub-query]', e.message); return []; }
      };

      /* Link4: OP Note + ชื่อแพทย์ผ่าตัด — LEFT JOIN เพื่อรับข้อมูลแม้ surgeon_doctor_code เป็น NULL */
      const notesRaw = await safeQuery(`
        SELECT o1.*,
               CONCAT(COALESCE(d.name,''),' ',COALESCE(d.licenseno,'')) AS dname
        FROM operation_oper_note o1
        LEFT JOIN doctor d ON d.code = o1.surgeon_doctor_code
        WHERE CONCAT(o1.operation_id) = CONCAT(${p1})
        ORDER BY o1.operation_oper_note_id`, [oidVal]);
      const seen = new Set();
      const notes = notesRaw.filter(r => {
        const key = [r.clinical_diag_text||'', r.operation_text||'', r.post_operative_diag_text||'', r.finding_text||''].join('|');
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      /* Link5: หัวหน้าทีมผ่าตัด position_id=1 (ตามรายงาน) */
      const team = await safeQuery(`
        SELECT CONCAT(dt.name,' ',COALESCE(dt.licenseno,'')) AS doctor_name,
               COALESCE(opos.position_name,'') AS position_name,
               COALESCE(oi.name,'') AS item_name
        FROM operation_team t
        INNER JOIN operation_detail d  ON d.operation_detail_id = t.operation_detail_id
        LEFT JOIN doctor dt            ON dt.code = t.doctor
        LEFT JOIN operation_position opos ON opos.position_id = t.position_id
        LEFT JOIN operation_item oi    ON oi.operation_item_id = d.operation_item_id
        WHERE CONCAT(t.operation_id) = CONCAT(${p1})
        ORDER BY t.position_id`, [oidVal]);

      /* Link6: แพทย์วิสัญญี (ตามรายงาน) */
      const anes = await safeQuery(`
        SELECT dt.name AS doctor_name, op.anes_dct_pos_name
        FROM operation_anes oa
        LEFT JOIN operation_anes_doctor oad ON oad.anes_id = oa.anes_id
        LEFT JOIN doctor dt                 ON dt.code = oad.doctor
        LEFT JOIN operation_anes_dct_pos op ON op.anes_dct_pos_id = oad.operation_anes_doctor_position_id
        WHERE CONCAT(oa.operation_id) = ${p1}
          AND (oad.anes_dct_pos_id IS NULL OR oad.anes_dct_pos_id::text <> '2')`, [oidVal]);

      /* ชิ้นเนื้อ */
      const specimens = await safeQuery(`
        SELECT specimen_name FROM operation_specimen
        WHERE CONCAT(operation_id) = CONCAT(${p1})`, [oidVal]);

      /* Link3: ภาพการผ่าตัด — แปลง BLOB → base64 */
      const imagesRaw = await safeQuery(`
        SELECT operation_image_id, image_description, image_data, document_data
        FROM operation_image
        WHERE CONCAT(operation_id) = CONCAT(${p1})`, [oidVal]);
      const images = imagesRaw.map(img => {
        const b64 = blobToBase64(img.image_data);
        const d64 = blobToBase64(img.document_data);
        return {
          operation_image_id: img.operation_image_id,
          image_description:  img.image_description || '',
          image_b64: b64 ? 'data:image/jpeg;base64,' + b64 : null,
          doc_b64:   d64 ? 'data:image/png;base64,'  + d64 : null,
        };
      });
      console.log(`[OP Image] AN=${op.an} operation_id=${oid} (raw imagesRaw=${imagesRaw.length}) → ${images.length} images`);

      return { ...op, notes, team, anes, specimens, images };
    }));

    res.json({ ok: true, data: result });
  } catch (err) {
    console.error('[OperativeNote]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/debug-img — ทดสอบ query operation_image (ใช้ session แรกที่ active) */
app.get('/api/debug-img', async (req, res) => {
  try {
    /* หา session แรกที่ยัง active แล้วสร้าง cfg เหมือน getSessionCfg */
    let cfg = null;
    for (const [,v] of sessions.entries()) {
      cfg = v.tunnelUrl
        ? { mode:'tunnel', tunnelUrl:v.tunnelUrl, sessionId:v.sessionId }
        : { mode:'db', ...loadConfig() };
      break;
    }
    if (!cfg) return res.status(500).json({ ok: false, message: 'ไม่มี session active' });

    const { operation_id, an } = req.query;
    const p1 = (cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql') ? '$1' : '?';
    let rows;

    if (operation_id) {
      rows = await runQuery(
        `SELECT operation_image_id, image_description,
                CASE WHEN image_data IS NOT NULL THEN 'HAS_DATA' ELSE 'NULL' END AS image_data_status,
                CASE WHEN document_data IS NOT NULL THEN 'HAS_DATA' ELSE 'NULL' END AS doc_status
         FROM operation_image WHERE operation_id = ${p1}`, [operation_id], cfg);
    } else if (an) {
      rows = await runQuery(
        `SELECT oi.operation_image_id, oi.operation_id, oi.image_description,
                CASE WHEN oi.image_data IS NOT NULL THEN 'HAS_DATA' ELSE 'NULL' END AS image_data_status
         FROM operation_image oi
         LEFT JOIN operation_list ol ON ol.operation_id = oi.operation_id
         WHERE ol.an = ${p1}`, [an], cfg);
    } else {
      rows = await runQuery(`
        SELECT
          COUNT(*) AS total_rows,
          COUNT(image_data) AS has_image_data,
          COUNT(document_data) AS has_document_data
        FROM operation_image`, [], cfg);
    }
    console.log(`[DEBUG-IMG] op_id=${operation_id} an=${an}`, JSON.stringify(rows));
    res.json({ ok: true, count: rows.length, rows });
  } catch (err) {
    console.error('[DEBUG-IMG]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/op-images?an=xxx — ดึงภาพจาก operation_image ทุกรายการผ่าตัดของ AN */
app.get('/api/op-images', requireAuth, async (req, res) => {
  const { an } = req.query;
  if (!an) return res.status(400).json({ ok: false, message: 'กรุณาระบุ AN' });
  try {
    const cfg = getSessionCfg(req);
    const anP = (cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql') ? '$1' : '?';
    const rows = await runQuery(`
      SELECT img.operation_image_id, img.operation_id,
             img.image_description, img.image_data, img.document_data
      FROM operation_list o1
      LEFT JOIN operation_image img ON img.operation_id = o1.operation_id
      WHERE o1.an = ${anP}
        AND img.operation_image_id IS NOT NULL
      ORDER BY img.operation_image_id`, [an], cfg);
    const images = rows.map(img => {
      const b64 = blobToBase64(img.image_data);
      const d64 = blobToBase64(img.document_data);
      return {
        operation_image_id: img.operation_image_id,
        operation_id:       img.operation_id,
        image_description:  img.image_description || '',
        image_b64: b64 ? 'data:image/jpeg;base64,' + b64 : null,
        doc_b64:   d64 ? 'data:image/png;base64,'  + d64 : null,
      };
    });
    console.log(`[OP Images] AN=${an} → ${images.length} images`);
    res.json({ ok: true, images });
  } catch (err) {
    console.error('[OpImages]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/doctor-summary — สรุปยอดแยกตามแพทย์ */
app.get('/api/doctor-summary', requireAuth, async (req, res) => {
  const { dateStart, dateEnd, admitStart, admitEnd, statusId, ward, onlyAdmit, doctor, doctorName } = req.query;
  if (!dateStart && !dateEnd && !admitStart && !admitEnd && onlyAdmit !== '1')
    return res.status(400).json({ok:false, message:'กรุณาระบุวันที่อย่างน้อย 1 ช่อง'});
  try {
    const cfg = getSessionCfg(req);
    const { pagedSQL, params } = buildSQL(cfg, {
      dateStart, dateEnd, admitStart, admitEnd, statusId, ward,
      doctor, doctorName,
      page: 1, noLimit: true, onlyAdmit: onlyAdmit === '1'
    });
    const rows = await runQuery(pagedSQL, params, cfg);

    /* Aggregate by ward → doctor */
    const wardMap = new Map();
    rows.forEach(r => {
      const wardKey = r.ward_name || '(ไม่ระบุตึก)';
      const docKey  = r.doctorlist || '(ไม่ระบุแพทย์)';
      if (!wardMap.has(wardKey)) wardMap.set(wardKey, {
        ward_name: wardKey, total:0, has_summary:0,
        dxtext:0, final_diag:0, icd10:0, audit_ok:0, operative:0,
        doctors: new Map()
      });
      const w = wardMap.get(wardKey);
      w.total++;
      if (r.has_summary === 'Y') w.has_summary++;
      if (r.dxtext      === 'Y') w.dxtext++;
      if (r.final_diag  === 'Y') w.final_diag++;
      if (r.icd10       === 'Y') w.icd10++;
      if (r.audit_ok    === 'Y') w.audit_ok++;
      if (r.operative   === 'Y') w.operative++;
      if (!w.doctors.has(docKey)) w.doctors.set(docKey, {
        doctor_name: docKey, total:0, has_summary:0,
        dxtext:0, final_diag:0, icd10:0, audit_ok:0, operative:0,
        patients: []
      });
      const d = w.doctors.get(docKey);
      d.total++;
      if (r.has_summary === 'Y') d.has_summary++;
      if (r.dxtext      === 'Y') d.dxtext++;
      if (r.final_diag  === 'Y') d.final_diag++;
      if (r.icd10       === 'Y') d.icd10++;
      if (r.audit_ok    === 'Y') d.audit_ok++;
      if (r.operative   === 'Y') d.operative++;
      d.patients.push({
        an: r.an, hn: r.hn, ptname: r.ptname,
        regdate: r.regdate, dchdate: r.dchdate,
        ward_name: r.ward_name,
        ipt_summary_status_name: r.ipt_summary_status_name,
        has_summary: r.has_summary, dxtext: r.dxtext,
        final_diag: r.final_diag, icd10: r.icd10,
        audit_ok: r.audit_ok, operative: r.operative
      });
    });

    const data = [...wardMap.values()]
      .sort((a,b) => b.total - a.total)
      .map(w => ({ ...w, doctors: [...w.doctors.values()].sort((a,b) => b.total - a.total) }));
    console.log(`[DoctorSummary] ${data.length} doctors, ${rows.length} patients`);
    res.json({ ok: true, data });
  } catch (err) {
    console.error('[DoctorSummary]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/search */
app.get('/api/search', requireAuth, async (req, res) => {
  const { dateStart, dateEnd, admitStart, admitEnd, statusId, doctor, doctorName, ward, page, pageSize, onlyAdmit } = req.query;
  if (!dateStart && !dateEnd && !admitStart && !admitEnd && onlyAdmit !== '1')
    return res.status(400).json({ok:false, message:'กรุณาระบุวันที่อย่างน้อย 1 ช่อง'});
  try {
    const cfg = getSessionCfg(req);
    const { pagedSQL, countSQL, params } = buildSQL(cfg, {
      dateStart, dateEnd, admitStart, admitEnd, statusId, doctor, doctorName, ward,
      page:parseInt(page)||1, pageSize:parseInt(pageSize)||20, onlyAdmit: onlyAdmit==='1'
    });
    const [rows, cnt] = await Promise.all([runQuery(pagedSQL,params,cfg), runQuery(countSQL,params,cfg)]);
    /* DEBUG: แสดง op_image / operative ของ 3 แถวแรก */
    if (rows.length) console.log('[DEBUG op_image]', rows.slice(0,3).map(r=>({an:r.an,operative:r.operative,op_image:r.op_image})));
    res.json({ok:true, data:rows, total:parseInt(cnt[0]?.total||cnt[0]?.count||0), page:parseInt(page)||1});
  } catch (err) {
    console.error('[Search]', err.message);
    res.status(500).json({ok:false, message:err.message});
  }
});

/* GET /api/wards */
app.get('/api/wards', requireAuth, async (req, res) => {
  const { dateStart, dateEnd, statusId, doctor } = req.query;
  try {
    const cfg   = getSessionCfg(req);
    const isPG  = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const params = [];
    let sql = `SELECT ipt.ward,
                 MIN(${isPG
                   ? `CONCAT(COALESCE(sp.name,''), CASE WHEN sp.name IS NOT NULL THEN ' - ' ELSE '' END, w.name)`
                   : `CONCAT(COALESCE(sp.name,''), IF(sp.name IS NOT NULL,' - ',''), w.name)`
                 }) AS name
               FROM ipt
               INNER JOIN ward   w  ON w.ward   = ipt.ward
               LEFT  JOIN spclty sp ON sp.spclty = ipt.spclty
               WHERE ipt.ward IS NOT NULL AND ipt.ward <> '' AND ipt.confirm_discharge = 'Y'`;
    if (dateStart && dateEnd) { sql += ` AND ipt.dchdate BETWEEN ? AND ?`; params.push(dateStart, dateEnd); }
    if (statusId) { sql += ` AND ipt.ipt_summary_status_id = ?`; params.push(statusId); }
    if (doctor) {
      sql += ` AND (ipt.dch_doctor = ? OR EXISTS (SELECT 1 FROM ipt_doctor_list dl WHERE dl.an=ipt.an AND dl.doctor=? AND dl.active_doctor='Y' AND dl.ipt_doctor_type_id='1'))`;
      params.push(doctor, doctor);
    }
    sql += ` GROUP BY ipt.ward, w.name ORDER BY w.name LIMIT 300`;
    const rows = await runQuery(sql, params, cfg);
    res.json({ok:true, data:rows});
  } catch (err) { res.status(500).json({ok:false, message:err.message}); }
});

/* GET /api/doctors */
app.get('/api/doctors', requireAuth, async (req, res) => {
  try {
    const cfg  = getSessionCfg(req);
    const rows = await runQuery(
      `SELECT DISTINCT d.code, d.name FROM ipt INNER JOIN doctor d ON d.code=ipt.dch_doctor
       WHERE ipt.dch_doctor IS NOT NULL AND ipt.dch_doctor <> '' ORDER BY d.name LIMIT 500`,
      [], cfg
    );
    res.json({ok:true, data:rows});
  } catch (err) { res.status(500).json({ok:false, message:err.message}); }
});

/* GET /api/status-list */
app.get('/api/status-list', requireAuth, async (req, res) => {
  try {
    const cfg  = getSessionCfg(req);
    const rows = await runQuery(
      `SELECT ipt_summary_status_id AS id, ipt_summary_status_name AS name
       FROM ipt_summary_status ORDER BY ipt_summary_status_id`,
      [], cfg
    );
    res.json({ok:true, data:rows});
  } catch (err) { res.status(500).json({ok:false, message:err.message}); }
});

/* ════════════════════════════════════════════════════════
   RCS (รคส.) – ตรวจสอบแพทย์ที่มีคนไข้ Admit อยู่ (dchdate IS NULL)
════════════════════════════════════════════════════════ */

/* GET /api/rcs/columns — ตรวจสอบ columns ของ ipd_doctor_order */
app.get('/api/rcs/columns', requireAuth, async (req, res) => {
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const sql  = isPG
      ? `SELECT column_name, data_type FROM information_schema.columns
         WHERE table_name = 'ipd_doctor_order' ORDER BY ordinal_position`
      : `SHOW COLUMNS FROM ipd_doctor_order`;
    const rows = await runQuery(sql, [], cfg);
    res.json({ ok: true, columns: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/rcs/doctors — สรุปรายชื่อแพทย์ที่ถูก รคส.
   doctor_code มาจาก ipd_doctor_order.doctor_code
   take_order_from_doctor = 'Y' → รคส.แล้ว
   take_order_from_doctor IS NULL / <> 'Y' → ยังไม่ รคส. */
app.get('/api/rcs/doctors', requireAuth, async (req, res) => {
  const { admitStart, admitEnd, ward } = req.query;
  try {
    const cfg    = getSessionCfg(req);
    const params = [];

    let sql = `
      SELECT
        ido.doctor_code,
        COALESCE(d.name,'ไม่ระบุแพทย์')  AS doctor_name,
        COUNT(DISTINCT ipt.an)            AS patient_count,
        COUNT(ido.ipd_doctor_order_id)    AS order_count
      FROM ipd_doctor_order ido
      INNER JOIN ipt ON ipt.an = ido.an AND ipt.dchdate IS NULL
      LEFT JOIN doctor d ON d.code = ido.doctor_code`;

    /* ต้องระบุทั้ง admitStart และ admitEnd จึงจะ filter ได้ */
    if (!admitStart || !admitEnd) {
      return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่ Admit ทั้ง "ตั้งแต่" และ "ถึง"' });
    }
    /* เงื่อนไข รอ Ack Confirm (อ้างอิง ipd_doctor_order):
       - take_order_from_doctor = 'Y'     → รคส. แล้ว
       - ack_status IS NULL               → ยังไม่ Ack
       - take_order_ack_datetime IS NULL  → ยังไม่ Ack datetime
       - order_type_list_text <> ''       → มี order จริง */
    const whereParts = [
      `ido.take_order_from_doctor = 'Y'`,
      `ido.ack_status IS NULL`,
      `ido.take_order_ack_datetime IS NULL`,
      `ido.order_type_list_text <> ''`,
      `ipt.regdate BETWEEN ? AND ?`
    ];
    params.push(admitStart, admitEnd);
    if (ward) { whereParts.push(`ipt.ward = ?`); params.push(ward); }
    sql += ` WHERE ${whereParts.join(' AND ')}`;

    sql += `
      GROUP BY ido.doctor_code, d.name
      HAVING COUNT(DISTINCT ipt.an) > 0 AND COUNT(ido.ipd_doctor_order_id) > 0
      ORDER BY patient_count DESC, order_count DESC, d.name
      LIMIT 300`;

    const rows = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[RCS/doctors]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/rcs/patients?doctorCode=xxx — รายชื่อคนไข้ของแพทย์ที่ถูก รคส. แยกตามตึก
   กรองจาก ipd_doctor_order.doctor_code */
app.get('/api/rcs/patients', requireAuth, async (req, res) => {
  const { doctorCode, admitStart, admitEnd, ward } = req.query;
  if (doctorCode === undefined) return res.status(400).json({ ok: false, message: 'กรุณาระบุ doctorCode' });
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const params = [doctorCode];

    const wardExpr = isPG
      ? `CONCAT(COALESCE(sp.name,''), CASE WHEN sp.name IS NOT NULL AND sp.name<>'' THEN ' - ' ELSE '' END, COALESCE(w.name,''))`
      : `CONCAT(COALESCE(sp.name,''), IF(sp.name IS NOT NULL AND sp.name<>'',' - ',''), COALESCE(w.name,''))`;

    /* ต้องระบุทั้ง admitStart และ admitEnd */
    if (!admitStart || !admitEnd) {
      return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่ Admit ทั้ง "ตั้งแต่" และ "ถึง"' });
    }
    /* เงื่อนไข รอ Ack Confirm เดียวกับ /rcs/doctors */
    let innerWhere = [
      `ido.doctor_code = ?`,
      `ido.take_order_from_doctor = 'Y'`,
      `ido.ack_status IS NULL`,
      `ido.take_order_ack_datetime IS NULL`,
      `ido.order_type_list_text <> ''`,
      `ipt.regdate BETWEEN ? AND ?`
    ];
    params.push(admitStart, admitEnd);
    if (ward) { innerWhere.push(`ipt.ward = ?`); params.push(ward); }

    /* ใช้ subquery เพื่อ GROUP BY ได้ถูกต้องใน PostgreSQL */
    let sql = `
      SELECT *
      FROM (
        SELECT
          ipt.hn, ipt.an, ipt.regdate,
          concat(p.pname, p.fname, ' ', p.lname)               AS ptname,
          ipt.ward,
          COALESCE(w.name,'')                                   AS ward_name,
          COALESCE(sp.name,'')                                  AS spclty_name,
          ${wardExpr}                                           AS spclty_ward_name,
          COALESCE(ss.ipt_summary_status_name,'')               AS ipt_summary_status_name,
          COALESCE(d2.name,'')                                  AS dch_doctor,
          COUNT(ido.ipd_doctor_order_id)                        AS order_count
        FROM ipd_doctor_order ido
        INNER JOIN ipt ON ipt.an = ido.an AND ipt.dchdate IS NULL
        LEFT JOIN patient          p   ON p.hn  = ipt.hn
        LEFT JOIN ward             w   ON w.ward = ipt.ward
        LEFT JOIN spclty           sp  ON sp.spclty = ipt.spclty
        LEFT JOIN ipt_summary_status ss ON ss.ipt_summary_status_id = ipt.ipt_summary_status_id
        LEFT JOIN doctor           d2  ON d2.code = ipt.dch_doctor
        WHERE ${innerWhere.join(' AND ')}
        GROUP BY ipt.hn, ipt.an, ipt.regdate,
                 concat(p.pname, p.fname, ' ', p.lname),
                 ipt.ward, w.name, sp.name, ${wardExpr},
                 ss.ipt_summary_status_name, d2.name
      ) t
      ORDER BY spclty_ward_name, regdate`;

    const rows = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[RCS/patients]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/rcs/wards — สรุปคนไข้แยกตึก + แพทย์ในแต่ละตึก
   เงื่อนไขเดียวกับ /rcs/doctors (take_order_from_doctor='Y', ack_status IS NULL ฯลฯ) */
app.get('/api/rcs/wards', requireAuth, async (req, res) => {
  const { admitStart, admitEnd, ward } = req.query;
  if (!admitStart || !admitEnd) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่ Admit ทั้ง "ตั้งแต่" และ "ถึง"' });
  }
  try {
    const cfg   = getSessionCfg(req);
    const isPG  = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const params = [admitStart, admitEnd];

    const wardExpr = isPG
      ? `CONCAT(COALESCE(sp.name,''), CASE WHEN sp.name IS NOT NULL AND sp.name<>'' THEN ' - ' ELSE '' END, COALESCE(w.name,''))`
      : `CONCAT(COALESCE(sp.name,''), IF(sp.name IS NOT NULL AND sp.name<>'',' - ',''), COALESCE(w.name,''))`;

    const whereParts = [
      `ido.take_order_from_doctor = 'Y'`,
      `ido.ack_status IS NULL`,
      `ido.take_order_ack_datetime IS NULL`,
      `ido.order_type_list_text <> ''`,
      `ipt.dchdate IS NULL`,
      `ipt.regdate BETWEEN ? AND ?`
    ];
    if (ward) { whereParts.push(`ipt.ward = ?`); params.push(ward); }

    const sql = `
      SELECT
        ${wardExpr}                                           AS ward_label,
        COALESCE(w.name,'ไม่ระบุ')                           AS ward_name,
        COALESCE(sp.name,'')                                 AS spclty_name,
        ido.doctor_code,
        COALESCE(d.name,'ไม่ระบุแพทย์')                     AS doctor_name,
        COUNT(DISTINCT ipt.an)                               AS patient_count,
        COUNT(ido.ipd_doctor_order_id)                       AS order_count
      FROM ipd_doctor_order ido
      INNER JOIN ipt ON ipt.an = ido.an
      LEFT JOIN ward   w  ON w.ward    = ipt.ward
      LEFT JOIN spclty sp ON sp.spclty = ipt.spclty
      LEFT JOIN doctor d  ON d.code    = ido.doctor_code
      WHERE ${whereParts.join(' AND ')}
      GROUP BY ${wardExpr}, w.name, sp.name, ido.doctor_code, d.name
      ORDER BY ward_label, patient_count DESC`;

    const rows = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[RCS/wards]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/keyorder/doctors — แพทย์ที่ใช้คีย์ Order แยกตามช่วง order_date
   order_doctor_code = แพทย์ที่คีย์ Order */
app.get('/api/keyorder/doctors', requireAuth, async (req, res) => {
  const { orderStart, orderEnd } = req.query;
  if (!orderStart || !orderEnd) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่ Order ทั้ง "ตั้งแต่" และ "ถึง"' });
  }
  try {
    const cfg    = getSessionCfg(req);
    const isPG   = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const params = [orderStart, orderEnd];
    const castId = isPG ? `COALESCE(CAST(dp.id AS TEXT), '9999')` : `COALESCE(CAST(dp.id AS CHAR), '9999')`;

    /* admit_type: 'admit' = AN ปกติ, 'preadmit' = AN มีตัวอักษร P (Pre-Admit) */
    const admitExpr = `CASE WHEN ido.an LIKE '%P%' THEN 'preadmit' ELSE 'admit' END`;
    const sql = `
      SELECT
        ${admitExpr}                                                         AS admit_type,
        ido.order_doctor_code                                               AS doctor_code,
        COALESCE(d.name, 'ไม่ระบุแพทย์')                                  AS doctor_name,
        COALESCE(dp.name, 'ไม่ระบุตำแหน่ง')                               AS position_name,
        ${castId}                                                           AS position_id,
        COUNT(DISTINCT ido.an)                                              AS patient_count,
        COUNT(ido.ipd_doctor_order_id)                                      AS order_count,
        SUM(CASE WHEN ido.take_order_from_doctor = 'Y' THEN 1 ELSE 0 END)  AS rcs_count
      FROM ipd_doctor_order ido
      LEFT JOIN doctor d  ON d.code = ido.order_doctor_code
      LEFT JOIN doctor_position dp ON dp.id = d.position_id
      WHERE ido.order_date BETWEEN ? AND ?
        AND ido.order_doctor_code IS NOT NULL
        AND ido.order_doctor_code <> ''
      GROUP BY ${admitExpr}, ido.order_doctor_code, d.name, dp.name, dp.id
      HAVING COUNT(ido.ipd_doctor_order_id) > 0
      ORDER BY admit_type, dp.name, order_count DESC, patient_count DESC, d.name
      LIMIT 600`;

    const rows = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[keyorder/doctors]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/keyorder/patients — คนไข้ของแพทย์ที่คีย์ Order แยกตามตึก */
app.get('/api/keyorder/patients', requireAuth, async (req, res) => {
  const { orderDoctorCode, orderStart, orderEnd } = req.query;
  if (!orderDoctorCode) return res.status(400).json({ ok: false, message: 'กรุณาระบุ orderDoctorCode' });
  if (!orderStart || !orderEnd) return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่' });
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const wardExpr = isPG
      ? `CONCAT(COALESCE(sp.name,''), CASE WHEN sp.name IS NOT NULL AND sp.name<>'' THEN ' - ' ELSE '' END, COALESCE(w.name,''))`
      : `CONCAT(COALESCE(sp.name,''), IF(sp.name IS NOT NULL AND sp.name<>'',' - ',''), COALESCE(w.name,''))`;
    const sql = `
      SELECT * FROM (
        SELECT
          ipt.hn, ipt.an, ipt.regdate,
          CONCAT(p.pname, p.fname, ' ', p.lname)              AS ptname,
          ipt.ward,
          COALESCE(w.name,'')                                  AS ward_name,
          COALESCE(sp.name,'')                                 AS spclty_name,
          ${wardExpr}                                          AS spclty_ward_name,
          COALESCE(ss.ipt_summary_status_name,'')              AS ipt_summary_status_name,
          COUNT(ido.ipd_doctor_order_id)                       AS order_count
        FROM ipd_doctor_order ido
        INNER JOIN ipt ON ipt.an = ido.an
        LEFT JOIN patient           p   ON p.hn    = ipt.hn
        LEFT JOIN ward              w   ON w.ward   = ipt.ward
        LEFT JOIN spclty            sp  ON sp.spclty = ipt.spclty
        LEFT JOIN ipt_summary_status ss ON ss.ipt_summary_status_id = ipt.ipt_summary_status_id
        WHERE ido.order_doctor_code = ?
          AND ido.order_date BETWEEN ? AND ?
        GROUP BY ipt.hn, ipt.an, ipt.regdate,
          CONCAT(p.pname, p.fname, ' ', p.lname),
          ipt.ward, w.name, sp.name, ${wardExpr}, ss.ipt_summary_status_name
      ) t
      ORDER BY spclty_ward_name, regdate`;
    const rows = await runQuery(sql, [orderDoctorCode, orderStart, orderEnd], cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[keyorder/patients]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/keyorder/trend — Order แยกรายวัน (กราฟเส้น) */
app.get('/api/keyorder/trend', requireAuth, async (req, res) => {
  const { orderStart, orderEnd } = req.query;
  if (!orderStart || !orderEnd) return res.status(400).json({ ok: false, message: 'กรุณาระบุวันที่' });
  try {
    const cfg = getSessionCfg(req);
    const sql = `
      SELECT
        DATE(ido.order_date)                     AS order_day,
        COUNT(ido.ipd_doctor_order_id)            AS order_count,
        COUNT(DISTINCT ido.an)                    AS patient_count,
        COUNT(DISTINCT ido.order_doctor_code)     AS doctor_count
      FROM ipd_doctor_order ido
      WHERE ido.order_date BETWEEN ? AND ?
        AND ido.order_doctor_code IS NOT NULL
        AND ido.order_doctor_code <> ''
      GROUP BY DATE(ido.order_date)
      ORDER BY order_day`;
    const rows = await runQuery(sql, [orderStart, orderEnd], cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[keyorder/trend]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/paperless/wards — สรุปคนไข้ใช้ Paperless แยกตามตึก
   อ้างอิง SQL จาก CUSTOM-รายงานสรุปยอดการใช้งาน Paperless.cds
   ipd_doctor_order_detail.ipd_doctor_order_type_id <> '7' = Paperless Order */
app.get('/api/paperless/wards', requireAuth, async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุช่วงวันที่' });
  }
  try {
    const cfg = getSessionCfg(req);
    const s = startDate, e = endDate;

    const sql = `
      SELECT
        w.ward,
        COALESCE(w.name, 'ไม่ระบุตึก')                                                          AS ward_name,
        COUNT(DISTINCT CASE WHEN ipt.regdate BETWEEN ? AND ? THEN ipt.an END)                    AS reg_an,
        COUNT(DISTINCT CASE WHEN ipt.dchdate BETWEEN ? AND ? THEN ipt.an END)                    AS dch_an,
        COUNT(DISTINCT CASE WHEN ipt.dchdate IS NULL THEN ipt.an END)                            AS inward_an,
        COUNT(DISTINCT CASE WHEN ipt.regdate BETWEEN ? AND ?
              AND idd.ipd_doctor_order_id IS NOT NULL THEN ipt.an END)                           AS regnew_order,
        COUNT(DISTINCT CASE WHEN ipt.regdate BETWEEN ? AND ? THEN ipt.an END) -
        COUNT(DISTINCT CASE WHEN ipt.regdate BETWEEN ? AND ?
              AND idd.ipd_doctor_order_id IS NOT NULL THEN ipt.an END)                           AS regnew_no_order,
        COUNT(DISTINCT CASE WHEN ipt.dchdate BETWEEN ? AND ?
              AND idd.ipd_doctor_order_id IS NOT NULL THEN ipt.an END)                           AS dch_ppl,
        COUNT(DISTINCT CASE WHEN ipt.dchdate IS NULL
              AND idd.ipd_doctor_order_id IS NOT NULL THEN ipt.an END)                           AS inward_order
      FROM ipt
      JOIN ward w ON ipt.ward = w.ward
      LEFT JOIN ipd_doctor_order io ON ipt.an = io.an
      LEFT JOIN ipd_doctor_order_detail idd
             ON io.ipd_doctor_order_id = idd.ipd_doctor_order_id
            AND idd.ipd_doctor_order_type_id <> '7'
      WHERE (
        ipt.regdate BETWEEN ? AND ?
        OR ipt.dchdate BETWEEN ? AND ?
        OR (ipt.regdate <= ? AND ipt.dchdate IS NULL)
      )
      GROUP BY w.ward, w.name
      HAVING COUNT(DISTINCT ipt.an) > 0
      ORDER BY w.name
      LIMIT 200`;

    const params = [
      s, e,   /* reg_an */
      s, e,   /* dch_an */
      s, e,   /* regnew_order */
      s, e,   /* regnew_no_order numerator */
      s, e,   /* regnew_no_order denominator */
      s, e,   /* dch_ppl */
      s, e,   /* WHERE regdate */
      s, e,   /* WHERE dchdate */
      e       /* WHERE inward (<= endDate) */
    ];

    const rows = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[paperless/wards]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/inward/pending-orders — คนไข้นอนรักษาอยู่ที่มี Order (แยกตามตึก)
   ipt.dchdate IS NULL = ยังนอนรักษาอยู่
   กรองตาม ipt.regdate ช่วงวันที่ที่ระบุ                                    */
app.get('/api/inward/pending-orders', requireAuth, async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุช่วงวันที่' });
  }
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';

    const nameExpr    = isPG
      ? `TRIM(COALESCE(p.pname,'') || COALESCE(p.fname,'') || ' ' || COALESCE(p.lname,''))`
      : `TRIM(CONCAT(COALESCE(p.pname,''), COALESCE(p.fname,''), ' ', COALESCE(p.lname,'')))`;
    const regdateExpr = `CAST(ipt.regdate AS ${isPG?'TEXT':'CHAR'})`;

    const sql = `
      SELECT
        ipt.an,
        ipt.hn,
        ${nameExpr}                                        AS patient_name,
        ipt.ward,
        COALESCE(w.name, 'ไม่ระบุตึก')                    AS ward_name,
        ${regdateExpr}                                     AS regdate,
        COUNT(DISTINCT ido.ipd_doctor_order_id)            AS order_count,
        COUNT(idd.ipd_doctor_order_detail_id)              AS pending_count
      FROM ipt
      JOIN ward                    w   ON w.ward  = ipt.ward
      JOIN patient                 p   ON p.hn    = ipt.hn
      JOIN ipd_doctor_order        ido ON ido.an  = ipt.an
      JOIN ipd_doctor_order_detail idd ON idd.ipd_doctor_order_id = ido.ipd_doctor_order_id
      WHERE ipt.dchdate IS NULL
        AND ipt.regdate BETWEEN ? AND ?
        AND (idd.med_interval_type_id = 0
             OR idd.med_interval_type_id IS NULL)
        AND idd.ipd_doctor_order_type_id NOT IN (6, 7, 9)
      GROUP BY ipt.an, ipt.hn, ipt.ward, w.name, ipt.regdate,
               p.pname, p.fname, p.lname
      HAVING COUNT(idd.ipd_doctor_order_detail_id) > 0
      ORDER BY w.name, ipt.an
      LIMIT 1000`;

    const rows = await runQuery(sql, [startDate, endDate], cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[inward/pending-orders]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/inward/admitted — คนไข้ที่ Admit ยังไม่จำหน่าย แยกตามตึก
   ipt.dchdate IS NULL = ยังนอนรักษาอยู่
   กรองตาม ipt.regdate ช่วงวันที่ที่ระบุ                                    */
app.get('/api/inward/admitted', requireAuth, async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุช่วงวันที่' });
  }
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';

    const nameExpr    = isPG
      ? `TRIM(COALESCE(p.pname,'') || COALESCE(p.fname,'') || ' ' || COALESCE(p.lname,''))`
      : `TRIM(CONCAT(COALESCE(p.pname,''), COALESCE(p.fname,''), ' ', COALESCE(p.lname,'')))`;
    const regdateExpr = `CAST(ipt.regdate AS ${isPG?'TEXT':'CHAR'})`;
    const ageExpr     = isPG
      ? `DATE_PART('year', AGE(p.birthday::date))`
      : `TIMESTAMPDIFF(YEAR, p.birthday, CURDATE())`;

    const sql = `
      SELECT
        ipt.an,
        ipt.hn,
        ${nameExpr}                                   AS patient_name,
        ${ageExpr}                                    AS age,
        ipt.ward,
        COALESCE(w.name, 'ไม่ระบุตึก')               AS ward_name,
        ipt.room,
        ipt.bed,
        ${regdateExpr}                                AS regdate,
        COALESCE(d.name, ipt.doctor)                  AS doctor_name,
        COALESCE(pty.name, '')                        AS pttype_name
      FROM ipt
      JOIN ward    w   ON w.ward  = ipt.ward
      JOIN patient p   ON p.hn    = ipt.hn
      LEFT JOIN doctor   d   ON d.code   = ipt.doctor
      LEFT JOIN pttype   pty ON pty.pttype = ipt.pttype
      WHERE ipt.dchdate IS NULL
        AND ipt.regdate BETWEEN ? AND ?
      ORDER BY w.name, ipt.regdate, ipt.an
      LIMIT 2000`;

    const rows = await runQuery(sql, [startDate, endDate], cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[inward/admitted]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* GET /api/preadmit/columns — ตรวจ columns ของ patient_pre_ipt */
app.get('/api/preadmit/columns', requireAuth, async (req, res) => {
  try {
    const cfg  = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';
    const sql  = isPG
      ? `SELECT column_name, data_type FROM information_schema.columns WHERE table_name='patient_pre_ipt' ORDER BY ordinal_position`
      : `DESCRIBE patient_pre_ipt`;
    const rows = await runQuery(sql, [], cfg);
    res.json({ ok: true, data: rows });
  } catch (err) { res.status(500).json({ ok: false, message: err.message }); }
});

/* GET /api/preadmit/patients — รายชื่อคนไข้ Pre-Admit
   patient_pre_ipt.hn  → patient.hn    (ชื่อคนไข้)
   patient_pre_ipt.vn  → ovst.vn       (วัน/เวลา Visit)
   patient_pre_ipt.ward → ward.ward    (ชื่อตึก)                            */
app.get('/api/preadmit/patients', requireAuth, async (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) {
    return res.status(400).json({ ok: false, message: 'กรุณาระบุช่วงวันที่' });
  }
  try {
    const cfg = getSessionCfg(req);
    const isPG = cfg.mode !== 'tunnel' && cfg.dbType === 'postgresql';

    /* PostgreSQL ใช้ || สำหรับ CONCAT, MySQL ใช้ CONCAT() */
    const nameExpr = isPG
      ? `TRIM(COALESCE(p.pname,'') || COALESCE(p.fname,'') || ' ' || COALESCE(p.lname,''))`
      : `TRIM(CONCAT(COALESCE(p.pname,''), COALESCE(p.fname,''), ' ', COALESCE(p.lname,'')))`;

    /* ใช้เฉพาะ ppi.hn และ ppi.vn (column ที่น่าจะมีแน่นอน)
       ข้อมูลอื่น (vstdate, vsttime, doctor) ดึงจาก ovst ผ่าน vn */
    const sql = `
      SELECT
        ppi.hn,
        ${nameExpr}                                          AS patient_name,
        ppi.vn,
        COALESCE(CAST(o.vstdate AS ${isPG?'TEXT':'CHAR'}), '') AS vstdate,
        COALESCE(o.doctor, '')                               AS doctor_code,
        COALESCE(d.name, '')                                 AS doctor_name
      FROM patient_pre_ipt ppi
      LEFT JOIN patient p    ON p.hn   = ppi.hn
      LEFT JOIN ovst    o    ON o.vn   = ppi.vn
      LEFT JOIN doctor  d    ON d.code = o.doctor
      WHERE o.vstdate BETWEEN ? AND ?
      ORDER BY o.vstdate DESC
      LIMIT 1000`;

    const params = [startDate, endDate];
    const rows   = await runQuery(sql, params, cfg);
    res.json({ ok: true, data: rows });
  } catch (err) {
    console.error('[preadmit/patients]', err.message);
    res.status(500).json({ ok: false, message: err.message });
  }
});

/* ─── Global error guard (ป้องกัน server crash จาก unhandled rejection) ─── */
process.on('uncaughtException',  err => console.error('[uncaughtException]',  err.message));
process.on('unhandledRejection', err => console.error('[unhandledRejection]', err?.message || err));

/* ─── Start ─── */
app.listen(PORT, () => {
  const cfg    = loadConfig();
  const hasCfg = fs.existsSync(CONFIG_FILE);
  console.log(`\n╔══════════════════════════════════════════════════════╗`);
  console.log(`║   IPD DC Summary – API Server v2  ✔ RUNNING         ║`);
  console.log(`║   http://localhost:${PORT}                              ║`);
  console.log(`╚══════════════════════════════════════════════════════╝`);
  console.log(`\n  Mode   : BMS Tunnel API  หรือ  Direct DB (hosxp-config.json)`);
  console.log(`  Config : ${hasCfg ? 'hosxp-config.json ✓' : '⚠ ยังไม่มี hosxp-config.json (ใช้ Tunnel mode ได้)'}`);
  console.log(`  Auth   : BMS Session ID (TTL 7 วัน)`);
  console.log(`\n  เปิด Browser ที่: http://localhost:${PORT}/IPD_DC_Summary_Registry.html\n`);
});
