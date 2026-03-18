/**
 * IPD DC Summary – Database Setup Tool
 * ตั้งค่าการเชื่อมต่อฐานข้อมูล (Encrypted Config)
 *
 * รัน:  node setup.js
 *       หรือ ดับเบิลคลิก ตั้งค่าDB.bat
 */

const readline = require('readline');
const crypto   = require('crypto');
const fs       = require('fs');
const path     = require('path');

const CONFIG_FILE = path.join(__dirname, 'db-config.enc');

/* ══════════════════════════════════════
   AES-256-CBC Encrypt / Decrypt
══════════════════════════════════════ */
const SECRET = 'IPD-HOSxP-DC-SummaryKey-2025-v1';
const SALT   = 'hosxp-ipd-dc-summary-salt-v1';

function deriveKey() {
  return crypto.scryptSync(SECRET, SALT, 32);
}
function encryptConfig(obj) {
  const plain  = JSON.stringify(obj, null, 2);
  const iv     = crypto.randomBytes(16);
  const key    = deriveKey();
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let enc = cipher.update(plain, 'utf8', 'hex');
  enc    += cipher.final('hex');
  return iv.toString('hex') + ':' + enc;
}
function decryptConfig(data) {
  const parts  = data.trim().split(':');
  const iv     = Buffer.from(parts[0], 'hex');
  const encHex = parts.slice(1).join(':');
  const key    = deriveKey();
  const dec    = crypto.createDecipheriv('aes-256-cbc', key, iv);
  let out = dec.update(encHex, 'hex', 'utf8');
  out    += dec.final('utf8');
  return JSON.parse(out);
}
function loadConfig() {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      return decryptConfig(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
  } catch (_) {}
  return { dbType:'mysql', host:'127.0.0.1', port:3306,
           database:'hosxp', user:'sa', password:'', ssl:false };
}

/* ══════════════════════════════════════
   Test Connection
══════════════════════════════════════ */
async function testConnection(cfg) {
  if (cfg.dbType === 'postgresql') {
    const { Pool } = require('pg');
    const pool = new Pool({
      host: cfg.host, port: parseInt(cfg.port) || 5432,
      database: cfg.database, user: cfg.user, password: cfg.password,
      ssl: cfg.ssl ? { rejectUnauthorized: false } : false,
      connectionTimeoutMillis: 6000,
    });
    try   { await pool.query('SELECT 1'); return { ok: true }; }
    catch (e) { return { ok: false, msg: e.message }; }
    finally   { await pool.end().catch(()=>{}); }
  } else {
    const mysql = require('mysql2/promise');
    let conn;
    try {
      conn = await mysql.createConnection({
        host: cfg.host, port: parseInt(cfg.port) || 3306,
        database: cfg.database, user: cfg.user, password: cfg.password,
        connectTimeout: 6000, charset: 'UTF8MB4', ssl: false,
      });
      await conn.query('SELECT 1');
      return { ok: true };
    } catch (e) {
      return { ok: false, msg: e.message };
    } finally {
      if (conn) await conn.end().catch(()=>{});
    }
  }
}

/* ══════════════════════════════════════
   Console Helpers
══════════════════════════════════════ */
const C = {
  reset:'\x1b[0m', bold:'\x1b[1m',
  green:'\x1b[32m', cyan:'\x1b[36m', yellow:'\x1b[33m',
  red:'\x1b[31m',   gray:'\x1b[90m', white:'\x1b[97m',
};
const G  = s => C.green  + s + C.reset;
const Cy = s => C.cyan   + s + C.reset;
const Y  = s => C.yellow + s + C.reset;
const R  = s => C.red    + s + C.reset;
const B  = s => C.bold   + s + C.reset;
const GR = s => C.gray   + s + C.reset;

function hr(char='-', len=54) {
  return GR(char.repeat(len));
}

function printHeader() {
  console.clear();
  console.log();
  console.log(G('  ╔══════════════════════════════════════════════════════╗'));
  console.log(G('  ║') + B('   ⚙  IPD DC Summary — ตั้งค่าฐานข้อมูล              ') + G('║'));
  console.log(G('  ║') + GR('      HOSxP XE  |  Config: AES-256 Encrypted         ') + G('║'));
  console.log(G('  ╚══════════════════════════════════════════════════════╝'));
  console.log();
}

function printCurrent(cfg) {
  console.log(Cy('  ┌─ การตั้งค่าปัจจุบัน ─────────────────────────────'));
  console.log(Cy('  │') + `  Type     : ${B(cfg.dbType==='postgresql'?'PostgreSQL':'MySQL / MariaDB')}`);
  console.log(Cy('  │') + `  Host     : ${B(cfg.host)}   Port: ${B(String(cfg.port))}`);
  console.log(Cy('  │') + `  Database : ${B(cfg.database)}`);
  console.log(Cy('  │') + `  User     : ${B(cfg.user)}   Password: ${cfg.password ? GR('(ตั้งค่าแล้ว)') : GR('(ว่าง)')}`);
  console.log(Cy('  │') + `  SSL      : ${cfg.ssl ? G('เปิด') : GR('ปิด')}`);
  console.log(Cy('  └───────────────────────────────────────────────────'));
  console.log();
}

/* ── Readline ask (ปกติ ไม่ซ่อน input) ── */
function ask(rl, question, defaultVal) {
  return new Promise(resolve => {
    const hint = defaultVal !== undefined && defaultVal !== ''
      ? GR(` [${defaultVal}]`) : '';
    rl.question(`  ${Y('›')} ${question}${hint}: `, ans => {
      resolve(ans.trim() || defaultVal || '');
    });
  });
}

/* ══════════════════════════════════════
   MAIN
══════════════════════════════════════ */
async function main() {
  printHeader();

  const cfg    = loadConfig();
  const isNew  = !fs.existsSync(CONFIG_FILE);

  if (!isNew) {
    printCurrent(cfg);
    console.log(GR('  (กด Enter เพื่อใช้ค่าเดิม หรือพิมพ์ค่าใหม่)'));
    console.log();
  } else {
    console.log(Y('  ⚠  ยังไม่มีการตั้งค่า — กรุณากรอกข้อมูลการเชื่อมต่อ'));
    console.log();
  }

  const rl = readline.createInterface({
    input:  process.stdin,
    output: process.stdout,
    terminal: false,  // ✔ แก้ปัญหา Windows raw mode
  });

  /* ── 1. DB Type ── */
  console.log(hr());
  console.log(B('  1. ประเภทฐานข้อมูล'));
  console.log(GR('     1 = MySQL / MariaDB    2 = PostgreSQL'));
  const typeIn = await ask(rl, 'เลือก (1/2)', cfg.dbType==='postgresql'?'2':'1');
  cfg.dbType = typeIn==='2' ? 'postgresql' : 'mysql';
  if (cfg.dbType==='postgresql' && cfg.port===3306) cfg.port=5432;
  if (cfg.dbType==='mysql'      && cfg.port===5432) cfg.port=3306;
  console.log(`  ${G('✔')} ${cfg.dbType==='postgresql'?'🐘 PostgreSQL':'🐬 MySQL / MariaDB'}`);
  console.log();

  /* ── 2. Host / Port ── */
  console.log(hr());
  console.log(B('  2. Host และ Port'));
  cfg.host = await ask(rl, 'Host (IP)', cfg.host);
  const portIn = await ask(rl, 'Port', String(cfg.port));
  cfg.port = parseInt(portIn) || (cfg.dbType==='postgresql' ? 5432 : 3306);
  console.log();

  /* ── 3. Database ── */
  console.log(hr());
  console.log(B('  3. ชื่อฐานข้อมูล'));
  cfg.database = await ask(rl, 'Database name', cfg.database);
  console.log();

  /* ── 4. User / Password ── */
  console.log(hr());
  console.log(B('  4. ชื่อผู้ใช้และรหัสผ่าน'));
  console.log(GR('  (หมายเหตุ: รหัสผ่านจะแสดงเป็นตัวอักษรชั่วคราว แล้วจะเข้ารหัสเก็บใน db-config.enc)'));
  cfg.user = await ask(rl, 'Username', cfg.user);
  const pwIn = await ask(rl, `Password (Enter=ใช้ค่าเดิม)`, '');
  if (pwIn !== '') cfg.password = pwIn;
  console.log();

  /* ── 5. SSL ── */
  console.log(hr());
  console.log(B('  5. SSL/TLS'));
  const sslIn = await ask(rl, 'ใช้ SSL? (y/n)', cfg.ssl?'y':'n');
  cfg.ssl = sslIn.toLowerCase()==='y';
  console.log();

  rl.close();

  /* ── ทดสอบ Connection ── */
  console.log(hr('═'));
  console.log(B('  กำลังทดสอบการเชื่อมต่อ...'));
  console.log(`  ${GR('→')} ${cfg.dbType.toUpperCase()} @ ${cfg.host}:${cfg.port}/${cfg.database} (user: ${cfg.user})`);
  console.log();

  process.stdout.write('  ');
  let dots = 0;
  const timer = setInterval(()=>{
    process.stdout.write('.');
    if(++dots > 20){ clearInterval(timer); }
  }, 200);

  const result = await testConnection(cfg);
  clearInterval(timer);
  process.stdout.write('\r' + ' '.repeat(30) + '\r');

  if (result.ok) {
    console.log(G('  ✔  เชื่อมต่อสำเร็จ!'));
  } else {
    console.log(R('  ✖  เชื่อมต่อไม่สำเร็จ'));
    console.log(R('     ' + result.msg));
    console.log();
    console.log(Y('  จะบันทึกการตั้งค่าต่อไหม? (แม้เชื่อมต่อไม่สำเร็จ)'));
    const rl2 = readline.createInterface({ input:process.stdin, output:process.stdout, terminal:false });
    const cont = await ask(rl2, 'บันทึกต่อ? (y/n)', 'n');
    rl2.close();
    if (cont.toLowerCase() !== 'y') {
      console.log('\n  ยกเลิกการบันทึก');
      console.log();
      return;
    }
  }

  /* ── บันทึก Encrypted ── */
  console.log();
  const encrypted = encryptConfig(cfg);
  fs.writeFileSync(CONFIG_FILE, encrypted, 'utf8');

  console.log(hr('═'));
  console.log(G('  ✔  บันทึก db-config.enc เรียบร้อยแล้ว'));
  console.log(GR('     เข้ารหัส AES-256-CBC — อ่านได้เฉพาะ server.js'));
  console.log();
  printCurrent(cfg);
  console.log(Cy('  ► รัน server ต่อได้ด้วยการดับเบิลคลิก: ') + B('เริ่มระบบ.bat'));
  console.log();
}

main().catch(err => {
  console.error('\n' + R('ERROR: ') + err.message);
  console.error(err.stack);
  process.exitCode = 1;
});
