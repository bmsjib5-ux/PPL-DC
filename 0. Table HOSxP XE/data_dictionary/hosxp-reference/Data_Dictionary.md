# 📚 HOSxP Data Dictionary
# Database: dbtest3
# จำนวนตารางทั้งหมด: 6556 ตาราง
# Generated: 2025-12-18

================================================================================

## 📋 สรุปหมวดหมู่ตาราง

| หมวด | จำนวนตาราง |
|------|------------|
| IPT (ผู้ป่วยใน) | 156 |
| OPD/OVST (ผู้ป่วยนอก) | 247 |
| Patient (ผู้ป่วย) | 220 |
| Doctor (แพทย์) | 78 |
| Officer (เจ้าหน้าที่) | 26 |
| Drug (ยา) | 141 |
| Lab (ห้องปฏิบัติการ) | 148 |
| Xray (รังสี) | 61 |
| Ward (หอผู้ป่วย) | 7 |
| ICD (รหัสโรค) | 28 |
| Accident (อุบัติเหตุ) | 19 |

================================================================================

## IPT (ผู้ป่วยใน)

### ipt

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| an | varchar(9) | NO |  |
| admdoctor | varchar(7) | YES | NULL |
| dchdate | date | YES | NULL |
| dchstts | char(2) | YES | NULL |
| dchtime | time | YES | NULL |
| dchtype | char(2) | YES | NULL |
| dthdiagdct | varchar(7) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| ivstist | char(2) | YES | NULL |
| ivstost | varchar(4) | YES | NULL |
| lockdx | tinyint(4) | YES | NULL |
| prediag | varchar(250) | YES | NULL |
| pttype | char(2) | YES | NULL |
| regdate | date | YES | NULL |
| regtime | time | YES | NULL |
| rfrics | char(1) | YES | NULL |
| rfrilct | varchar(9) | YES | NULL |
| rfrocs | char(1) | YES | NULL |
| rfrolct | varchar(9) | YES | NULL |
| spclty | char(2) | YES | NULL |
| ... | (84 more columns) | | |

### ipt_accident

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| an | varchar(9) | NO |  |
| ac_date | date | YES | NULL |
| ac_time | time | YES | NULL |
| ac_place | tinyint(4) | YES | NULL |
| ac_type | char(1) | YES | NULL |
| claim_code | varchar(20) | YES | NULL |
| ac_ae | char(1) | YES | NULL |
| ac_emtype | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### ipt_accident_ae_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_accident_ae_type_code | char(1) | NO |  |
| ipt_accident_ae_type_name | varchar(200) | YES | NULL |

### ipt_accident_emtype

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_accident_emtype_code | char(1) | NO |  |
| ipt_accident_emtype_name | varchar(200) | YES | NULL |

### ipt_accident_place

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_accident_place_id | int(11) | NO |  |
| ipt_accident_place_name | varchar(200) | YES | NULL |

### ipt_accident_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_accident_type_code | char(1) | NO |  |
| ipt_accident_type_name | varchar(200) | YES | NULL |

### ipt_act_money

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| an | varchar(9) | NO |  |
| income | char(2) | YES | NULL |
| amount | double(15, 3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### ipt_acute_care

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_acute_care_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| ipt_acute_phase_id | int(11) | YES | NULL |
| begin_date | date | YES | NULL |
| end_date | date | YES | NULL |
| staff | varchar(15) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| care_note | text | YES |  |
| ward | char(2) | YES | NULL |

### ipt_acute_phase

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_acute_phase_id | int(11) | NO |  |
| ipt_acute_phase_name | varchar(200) | YES | NULL |

### ipt_admit_cause_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_admit_cause_list_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| ipt_cause_type_id | int(11) | YES | NULL |
| selected | char(1) | YES | NULL |
| staff | varchar(25) | YES | NULL |
| cause_note | text | YES |  |
| update_datetime | datetime | YES | NULL |

### ipt_admit_cc

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_admit_cc_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| icnp_cc_id | int(11) | YES | NULL |
| icnp_cc_value | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### ipt_admit_queue

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| vn | varchar(13) | NO |  |
| hn | varchar(9) | YES | NULL |
| request_date_time | datetime | YES | NULL |
| staff | varchar(25) | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| admited | char(1) | YES | NULL |
| request_an | varchar(9) | YES | NULL |
| admit_date_time | datetime | YES | NULL |
| request_ward | varchar(4) | YES | NULL |
| request_cc | varchar(250) | YES | NULL |
| request_queue | int(11) | YES | NULL |
| request_pe | longtext | YES |  |
| request_depcode | char(3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| note | text | YES |  |

### ipt_admit_queue_risk

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_admit_queue_risk_id | int(11) | NO |  |
| vn | varchar(12) | NO |  |
| ipt_admit_risk_type_id | int(11) | NO |  |
| doctor_code | varchar(20) | YES | NULL |

### ipt_admit_risk_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_admit_risk_type_id | int(11) | NO |  |
| ipt_admit_risk_type_name | varchar(250) | NO |  |

### ipt_admit_stat

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| admit_stat_id | int(11) | NO |  |
| ward | char(2) | YES | NULL |
| an | varchar(9) | YES | NULL |
| in_date | date | YES | NULL |
| in_time | time | YES | NULL |
| out_date | date | YES | NULL |
| out_time | time | YES | NULL |
| admdate | int(11) | YES | NULL |
| admit_hour | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### ipt_admit_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_admit_type_id | int(11) | NO |  |
| ipt_admit_type_name | varchar(200) | YES | NULL |
| is_ambulatory | char(1) | YES | NULL |

### ipt_against_advice

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| an | varchar(9) | NO |  |
| against_advice_text | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### ipt_bed_stat

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_bed_stat_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| adm_date | date | YES | NULL |
| bedno | varchar(6) | YES | NULL |
| service_charge | char(1) | YES | NULL |

### ipt_blood_glu_lab

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_blood_glu_lab_id | int(11) | NO |  |
| icode | varchar(7) | YES | NULL |
| no_service_status | char(1) | YES | NULL |

### ipt_blood_glu_test_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_blood_glu_test_list_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| an | varchar(9) | YES | NULL |
| ipt_blood_glu_test_date | date | YES | NULL |
| ipt_blood_glu_test_time | time | YES | NULL |
| ipt_blood_glu_test_dtx | float | YES | NULL |
| icode | varchar(7) | YES | NULL |
| ipt_blood_glu_test_unit | int(11) | YES | NULL |
| ipt_blood_glu_test_text | text | YES |  |
| doctor_check | varchar(7) | YES | NULL |
| doctor_injector | varchar(7) | YES | NULL |
| doctor_auditor | varchar(7) | YES | NULL |
| lastupdate | datetime | YES | NULL |
| staff | varchar(7) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_dtx | varchar(38) | YES | NULL |

### ipt_cancel_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_cancel_log_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| cancel_datetime | datetime | YES | NULL |
| cancel_staff | varchar(50) | YES | NULL |
| cancel_reason_text | text | YES |  |

### ipt_cause_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_cause_list_id | int(11) | NO |  |
| an | varchar(9) | YES | NULL |
| ipt_cause_type_id | int(11) | YES | NULL |
| cause_note | text | YES |  |

### ipt_cause_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_cause_type_id | int(11) | NO |  |
| ipt_cause_type_name | varchar(200) | YES | NULL |

### ipt_chart_add

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_chart_add_id | int(11) | NO |  |
| an | varchar(9) | NO |  |
| chart_date | date | NO |  |
| add_chart_datetime | datetime | NO |  |

### ipt_chart_location

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| an | varchar(9) | NO |  |
| hospital_location_id | int(11) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| chart_note | text | YES |  |
| staff | varchar(30) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| chart_date | date | YES | NULL |

### ipt_chart_location_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_cll_id | int(11) | NO |  |
| staff | varchar(50) | YES | NULL |
| log_datetime | datetime | YES | NULL |
| hospital_location_id | int(11) | YES | NULL |
| an | varchar(9) | YES | NULL |
| depcode | varchar(3) | YES | NULL |

### ipt_chart_scan

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_chart_scan_id | int(11) | NO |  |
| ipt_chart_scan_type_id | int(11) | YES | NULL |
| an | varchar(9) | YES | NULL |
| scan_data | longblob | YES |  |
| scan_datetime | datetime | YES | NULL |
| image_type | char(3) | YES | NULL |
| officer_id | int(11) | YES | NULL |

### ipt_chart_scan_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_chart_scan_type_id | int(11) | NO |  |
| ipt_chart_scan_type_name | varchar(200) | YES | NULL |

### ipt_chart_state

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | int(11) | NO |  |
| name | varchar(100) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### ipt_coll_stat

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ipt_coll_stat_id | int(11) | NO |  |
| an | varchar(9) | NO |  |
| ipt_coll_status_type_id | int(11) | NO |  |

*... และอีก 126 ตาราง*

--------------------------------------------------------------------------------

## OPD/OVST (ผู้ป่วยนอก)

### opd_ai_summarize

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_ai_summarize_id | int(11) | NO |  |
| vn | varchar(12) | NO |  |
| rx_summarize_text | text | YES |  |
| update_datetime | datetime | YES | NULL |
| patient_text | text | YES |  |
| last_send_patient_notify | datetime | YES | NULL |
| short_summarize_text | text | YES |  |
| last_emr_md5 | varchar(50) | YES | NULL |
| herbal_med_text | text | YES |  |

### opd_allergy

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hn | varchar(9) | NO |  |
| report_date | date | YES | NULL |
| agent | varchar(250) | NO |  |
| symptom | varchar(250) | YES | NULL |
| reporter | varchar(250) | YES | NULL |
| relation_level | varchar(50) | YES | NULL |
| note | text | YES |  |
| allergy_type | char(1) | YES | NULL |
| display_order | int(11) | YES | NULL |
| begin_date | date | YES | NULL |
| allergy_group_id | int(11) | YES | NULL |
| seriousness_id | int(11) | YES | NULL |
| allergy_result_id | int(11) | YES | NULL |
| allergy_relation_id | int(11) | YES | NULL |
| ward | varchar(4) | YES | NULL |
| department | char(3) | YES | NULL |
| spclty | char(2) | YES | NULL |
| entry_datetime | datetime | YES | NULL |
| update_datetime | datetime | YES | NULL |
| depcode | char(3) | YES | NULL |
| ... | (25 more columns) | | |

### opd_allergy_alert_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_alert_type_id | int(11) | NO |  |
| opd_allergy_alert_type_name | varchar(150) | NO |  |
| hos_guid | varchar(38) | YES | NULL |

### opd_allergy_cross_chk

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_cross_chk_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| agent | varchar(250) | YES | NULL |
| cross_agent | varchar(250) | YES | NULL |
| allow_order | char(1) | YES | NULL |

### opd_allergy_naranjo

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_naranjo_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| agent | varchar(250) | YES | NULL |
| naranjo_algorithm_id | int(11) | YES | NULL |
| naranjo_score | int(11) | YES | NULL |
| naranjo_check_id | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### opd_allergy_pc_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_pc_group_id | int(11) | NO |  |
| opd_allergy_id | int(11) | YES | NULL |
| pharmacology_group_id | int(11) | YES | NULL |
| cross_check | char(1) | YES | NULL |

### opd_allergy_picture

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_picture_id | int(11) | NO |  |
| opd_allergy_id | int(11) | YES | NULL |
| picture_data_blob | longblob | YES |  |

### opd_allergy_preventable

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_preventable_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| adr_preventable_id | int(11) | YES | NULL |
| preventable_score | int(11) | YES | NULL |
| adr_preventable_check_id | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| agent | varchar(200) | YES | NULL |

### opd_allergy_report_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_report_type_id | int(11) | NO |  |
| opd_allergy_report_type_name | varchar(200) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### opd_allergy_source

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_source_id | int(11) | NO |  |
| opd_allergy_source_name | varchar(200) | YES | NULL |

### opd_allergy_symptom_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_symptom_type_id | int(11) | NO |  |
| opd_allergy_symtom_type_name | varchar(200) | YES | NULL |
| provis_export_code | varchar(3) | YES | NULL |
| icd10 | varchar(10) | YES | NULL |

### opd_allergy_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_allergy_type_id | int(11) | NO |  |
| opd_allergy_type_name | varchar(200) | YES | NULL |

### opd_card_request

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| vn | varchar(13) | NO |  |
| hn | varchar(9) | YES | NULL |
| request_date_time | datetime | YES | NULL |
| request_computer | varchar(100) | YES | NULL |
| request_depcode | varchar(25) | YES | NULL |
| request_staff | varchar(25) | YES | NULL |
| print_request | char(1) | YES | NULL |
| print_count | int(11) | YES | NULL |
| checkout_staff | varchar(150) | YES | NULL |
| checkout_date_time | datetime | YES | NULL |
| service_ok | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### opd_dep_counter

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_dep_counter_id | int(11) | NO |  |
| opd_dep_counter_name | varchar(200) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| current_queue_no | int(11) | YES | NULL |
| counter_busy | char(1) | YES | NULL |
| active_officer_id | int(11) | YES | NULL |
| counter_no | int(11) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| background_color | int(11) | YES | NULL |
| last_active | datetime | YES | NULL |
| use_queue_range | char(1) | YES | NULL |
| current_queue_no_end | int(11) | YES | NULL |
| current_queue_no_text | varchar(200) | YES | NULL |
| queue_font_color | int(11) | YES | NULL |
| counter_font_color | int(11) | YES | NULL |

### opd_dep_counter_wait

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_dep_counter_wait_id | int(11) | NO |  |
| opd_dep_counter_id | int(11) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| queue_no | int(11) | YES | NULL |
| wait_datetime | datetime | YES | NULL |
| opd_dep_counter_wait_type_id | int(11) | YES | NULL |

### opd_dep_counter_wait_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_dep_counter_wait_type_id | int(11) | NO |  |
| name | varchar(200) | YES | NULL |

### opd_dep_queue

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_dep_queue_id | int(11) | NO |  |
| vn | varchar(12) | YES | NULL |
| depcode | char(3) | YES | NULL |
| queue_datetime | datetime | YES | NULL |
| accept_datetime | datetime | YES | NULL |
| finish_datetime | datetime | YES | NULL |
| tx_status | char(1) | YES | NULL |
| from_depcode | char(3) | YES | NULL |
| check_in | char(1) | YES | NULL |
| day_queue_no | int(11) | YES | NULL |
| item_no | int(11) | YES | NULL |

### opd_department

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_department_id | int(11) | NO |  |
| opd_department_name | varchar(100) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| remark | varchar(150) | YES | NULL |

### opd_finance_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| vn | varchar(13) | NO |  |
| doctor | varchar(7) | YES | NULL |
| dx_name1 | varchar(150) | YES | NULL |
| dx_name2 | varchar(150) | YES | NULL |
| oper_name1 | varchar(150) | YES | NULL |
| oper_name2 | varchar(150) | YES | NULL |
| claim_code | varchar(25) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### opd_gen_counter

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_gen_counter_id | int(11) | NO |  |
| opd_gen_counter_name | varchar(200) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| current_queue_no | int(11) | YES | NULL |
| counter_busy | char(1) | YES | NULL |
| active_officer_id | int(11) | YES | NULL |
| counter_no | int(11) | YES | NULL |
| last_active | datetime | YES | NULL |

### opd_gen_queue

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_gen_queue_id | int(11) | NO |  |

### opd_hn_change

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hos_guid | varchar(38) | NO |  |
| old_hn | varchar(9) | YES | NULL |
| new_hn | varchar(9) | YES | NULL |
| change_date | datetime | YES | NULL |
| staff | varchar(50) | YES | NULL |
| change_type | varchar(10) | YES | NULL |
| opd_hn_change_id | int(11) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### opd_ill_history

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hn | varchar(9) | NO |  |
| cc_negative_operation | char(1) | YES | NULL |
| cc_persist_disease | varchar(250) | YES | NULL |
| cc_operation_name | varchar(250) | YES | NULL |
| cc_operation_year | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| has_persist_disease | char(1) | YES | NULL |
| has_operation | char(1) | YES | NULL |
| cc_negative_disease | char(1) | YES | NULL |
| cc_negative_convulsion | char(1) | YES | NULL |
| cc_negative_head_injure | char(1) | YES | NULL |

### opd_ipd_transfer

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| oitr_id | int(11) | NO |  |
| vn | varchar(13) | YES | NULL |
| an | varchar(9) | YES | NULL |
| icode | varchar(7) | YES | NULL |
| qty | int(11) | YES | NULL |
| drugusage | varchar(9) | YES | NULL |
| sp_use | varchar(9) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| sum_price | double(15, 3) | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| item_no | int(11) | YES | NULL |
| unitprice | double(15, 3) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| discount | double(15, 3) | YES | NULL |

### opd_kios_computer

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kios_computer_id | int(11) | NO |  |
| opd_kios_computer_name | varchar(200) | NO |  |
| menu_column | int(11) | YES | NULL |
| note | varchar(200) | YES | NULL |
| allow_register_new_patient | char(1) | YES | NULL |
| disallow_multiple_visit | char(1) | YES | NULL |
| max_multiple_visit | int(11) | YES | NULL |
| auto_generate_nhso_auth_code | char(1) | YES | NULL |

### opd_kios_computer_printer

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kios_computer_printer_id | int(11) | NO |  |
| computer_name | varchar(200) | NO |  |
| printer_name | varchar(200) | NO |  |

### opd_kios_dep_menu

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kios_dep_menu_id | int(11) | NO |  |
| depcode | char(3) | NO |  |
| description | varchar(200) | YES | NULL |
| ovstist | char(2) | YES | NULL |
| spclty | char(2) | YES | NULL |
| button_caption | varchar(200) | YES | NULL |
| symptom | varchar(250) | YES | NULL |
| print_form_name | varchar(200) | YES | NULL |
| order_no | int(11) | YES | NULL |
| button_width | int(11) | YES | NULL |
| button_height | int(11) | YES | NULL |
| font_name | varchar(150) | YES | NULL |
| font_size | int(11) | YES | NULL |
| font_color | int(11) | YES | NULL |
| hospital_department_id | int(11) | YES | NULL |
| computer_name | varchar(150) | YES | NULL |
| use_opd_qs_location_queue | char(1) | YES | NULL |
| opd_qs_location_id | int(11) | YES | NULL |
| opd_qs_room_id | int(11) | YES | NULL |
| ovstost | char(2) | YES | NULL |
| ... | (10 more columns) | | |

### opd_kios_dep_menu_info

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kios_dep_menu_id | int(11) | NO |  |
| confirm_rtf | longtext | YES |  |
| button_image | longblob | YES |  |

### opd_kios_dep_menu_print

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kios_dep_menu_print_id | int(11) | NO |  |
| opd_kios_dep_menu_id | int(11) | YES | NULL |
| report_name | varchar(200) | YES | NULL |
| printer_name | varchar(200) | YES | NULL |

### opd_kiosk_error_msg

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| opd_kiosk_error_msg_id | int(11) | NO |  |
| error_rtf_text | longtext | YES |  |
| error_code | varchar(25) | YES | NULL |

*... และอีก 217 ตาราง*

--------------------------------------------------------------------------------

## Patient (ผู้ป่วย)

### patient

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hos_guid | varchar(38) | NO |  |
| hn | varchar(9) | YES | NULL |
| pname | varchar(25) | YES | NULL |
| fname | varchar(100) | YES | NULL |
| lname | varchar(100) | YES | NULL |
| occupation | varchar(4) | YES | NULL |
| citizenship | char(3) | YES | NULL |
| birthday | date | YES | NULL |
| addrpart | varchar(50) | YES | NULL |
| moopart | char(3) | YES | NULL |
| tmbpart | char(2) | YES | NULL |
| amppart | char(2) | YES | NULL |
| chwpart | char(2) | YES | NULL |
| bloodgrp | varchar(20) | YES | NULL |
| clinic | varchar(100) | YES | NULL |
| deathday | date | YES | NULL |
| drugallergy | varchar(250) | YES | NULL |
| familyno | int(11) | YES | NULL |
| fathername | varchar(100) | YES | NULL |
| firstday | date | YES | NULL |
| ... | (81 more columns) | | |

### patient_address

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hn | varchar(9) | NO |  |
| province_code | varchar(2) | YES | NULL |
| district_code | varchar(4) | YES | NULL |
| tambol_code | varchar(6) | YES | NULL |

### patient_adr

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_adr_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| department | char(3) | YES | NULL |
| an | varchar(9) | YES | NULL |
| has_adr_history | char(1) | YES | NULL |
| other_dx | varchar(7) | YES | NULL |
| adr_product_type_id | int(11) | YES | NULL |
| adverse_effect | longtext | YES |  |
| adverse_effect_date | date | YES | NULL |
| lab_pe_text | longtext | YES |  |
| adr_seriousness_id | int(11) | YES | NULL |
| adr_dechallange | char(1) | YES | NULL |
| adr_rechallenge | char(1) | YES | NULL |
| adr_rechallenge_type_id | int(11) | YES | NULL |
| adr_dechallenge_type_id | int(11) | YES | NULL |
| adr_continue_rechallenge | char(1) | YES | NULL |
| adr_continue_rechallenge_id | int(11) | YES | NULL |
| adr_norechallenge | char(1) | YES | NULL |
| adr_outcome_id | int(11) | YES | NULL |
| dx_doctor_name | varchar(150) | YES | NULL |
| ... | (9 more columns) | | |

### patient_adr_death

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_adr_death_id | int(11) | NO |  |
| patient_adr_id | int(11) | YES | NULL |
| adr_death_id | int(11) | YES | NULL |
| adr_death_icd | varchar(7) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### patient_adr_medication

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_adr_medication_id | int(11) | NO |  |
| patient_adr_id | int(11) | YES | NULL |
| adr_medication_type_id | int(11) | YES | NULL |
| medication_begin_date | date | YES | NULL |
| medication_end_date | date | YES | NULL |
| medication_icd | varchar(9) | YES | NULL |
| adr_medication_source_id | int(11) | YES | NULL |
| medication_name | varchar(150) | YES | NULL |
| medication_idr | varchar(150) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### patient_allergy_pcu_screen

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_allergy_pcu_screen_id | int(11) | NO |  |
| cid | varchar(13) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| agent | varchar(250) | YES | NULL |
| symptom | varchar(250) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| screen_date | date | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### patient_arrear

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_arrear_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| vn | varchar(12) | YES | NULL |
| an | varchar(9) | YES | NULL |
| pttype | char(2) | YES | NULL |
| arrear_date | date | YES | NULL |
| arrear_time | time | YES | NULL |
| staff | varchar(25) | YES | NULL |
| amount | double(15, 3) | YES | NULL |
| arrear_datetime | datetime | YES | NULL |
| finance_number | varchar(7) | YES | NULL |

### patient_arrear_detail

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_arrear_detail_id | int(11) | NO |  |
| patient_arrear_id | int(11) | YES | NULL |
| income | char(2) | YES | NULL |
| amount | double(15, 3) | YES | NULL |
| status_ok | char(1) | YES | NULL |
| paidst | char(2) | YES | NULL |
| selected | char(1) | YES | NULL |
| clear_datetime | datetime | YES | NULL |
| clear_staff | varchar(25) | YES | NULL |
| finance_number | varchar(7) | YES | NULL |
| origin_finance_number | varchar(10) | YES | NULL |

### patient_asthma_broncho_dilator_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_broncho_dilator_type_id | int(11) | NO |  |
| patient_asthma_broncho_dilator_type_name | varchar(200) | YES | NULL |
| nhso_export_code | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_asthma_day_symptom_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_day_symptom_type_id | int(11) | NO |  |
| patient_asthma_day_symptom_type_name | varchar(200) | YES | NULL |
| nhso_export_code | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_asthma_exa_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_exa_type_id | int(11) | NO |  |
| patient_asthma_exa_type_name | varchar(200) | YES | NULL |
| nhso_export_code | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_asthma_night_symptom_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_night_symptom_type_id | int(11) | NO |  |
| patient_asthma_night_symptom_type_name | varchar(200) | YES | NULL |
| nhso_export_code | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_asthma_pefr_status

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_pefr_status_id | int(11) | NO |  |
| patient_asthma_pefr_status_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_asthma_screen

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_screen_id | int(11) | NO |  |
| vn | varchar(12) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| asthma_smoking_advice_type_id | int(11) | YES | NULL |
| screen_caugh_history | char(1) | YES | NULL |
| screen_asthma_progress | char(1) | YES | NULL |
| asthma_dyspnea_scale_type_id | int(11) | YES | NULL |
| rx_bronchodilator | char(1) | YES | NULL |
| asthma_assessment_test_level | int(11) | YES | NULL |
| fev1_percent | double(15, 3) | YES | NULL |
| rx_influenza_vaccine | char(1) | YES | NULL |
| six_minute_walk_distance_level | double(15, 3) | YES | NULL |
| service_long_term_oxygen_therapy | char(1) | YES | NULL |
| service_end_of_life_plan | char(1) | YES | NULL |
| screen_date | date | YES | NULL |
| screen_time | time | YES | NULL |
| screen_note | varchar(200) | YES | NULL |
| education_bronchodilator | char(1) | YES | NULL |
| patient_asthma_pefr_status_id | int(11) | YES | NULL |
| pefr | int(11) | YES | NULL |
| ... | (7 more columns) | | |

### patient_asthma_visit_medication

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_asthma_visit_medication_id | int(11) | NO |  |
| vn | varchar(12) | YES | NULL |
| medication_note | varchar(200) | YES | NULL |
| asthma_bronchodilator_medication_id | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### patient_behavior_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_behavior_list_id | int(11) | NO |  |
| hn | varchar(9) | NO |  |
| person_behavior_id | int(11) | NO |  |
| person_behavior_value | varchar(100) | YES | NULL |
| person_behavior_text | varchar(1500) | YES | NULL |
| provider_cid | varchar(13) | YES | NULL |
| provider_name | varchar(50) | YES | NULL |
| recorded_datetime | datetime | YES | NULL |
| person_behavior_goal_text | varchar(1500) | YES | NULL |

### patient_bio_id

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hn | varchar(9) | NO |  |
| bio_id | varchar(200) | NO |  |
| update_datetime | datetime | YES | NULL |

### patient_birth

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| hn | varchar(9) | NO |  |
| body_weight_gram | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### patient_cancer_3dcrt

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_id | int(11) | NO |  |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| phase3_organ | varchar(100) | YES | NULL |
| ... | (7 more columns) | | |

### patient_cancer_3dcrt_abdomen

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_abdomen_id | int(11) | NO |  |
| patient_cancer_abdomen_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_bone_met

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_bone_met_id | int(11) | NO |  |
| patient_cancer_bone_met_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_breast

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_breast_id | int(11) | NO |  |
| patient_cancer_breast_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_cervix

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_cervix_id | int(11) | NO |  |
| patient_cancer_cervix_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_faceneck

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_faceneck_id | int(11) | NO |  |
| patient_cancer_faceneck_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_head_id | int(11) | NO |  |
| patient_cancer_head_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_lung

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_lung_id | int(11) | NO |  |
| patient_cancer_lung_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_other

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_other_id | int(11) | NO |  |
| patient_cancer_other_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_3dcrt_pelvis

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_3dcrt_pelvis_id | int(11) | NO |  |
| patient_cancer_pelvis_id | int(11) | YES | NULL |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| daily_dose | double(22, 3) | YES | NULL |
| total_dose | double(22, 3) | YES | NULL |
| previous_dose | double(22, 3) | YES | NULL |
| gtv | double(22, 3) | YES | NULL |
| ctv | double(22, 3) | YES | NULL |
| ptv | double(22, 3) | YES | NULL |
| phase1_dose | double(22, 3) | YES | NULL |
| phase1_organ | varchar(100) | YES | NULL |
| phase1_limit_dose | double(22, 3) | YES | NULL |
| phase2_dose | double(22, 3) | YES | NULL |
| phase2_organ | varchar(100) | YES | NULL |
| phase2_limit_dose | double(22, 3) | YES | NULL |
| phase3_dose | double(22, 3) | YES | NULL |
| ... | (6 more columns) | | |

### patient_cancer_abdomen

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_abdomen_id | int(11) | NO |  |
| patient_cancer_cure_plan_id | int(11) | YES | NULL |
| cancer_plan_status_id | int(11) | YES | NULL |
| cancer_cure_technic_id | int(11) | YES | NULL |
| cancer_machine_id | int(11) | YES | NULL |
| cancer_region_id | int(11) | YES | NULL |
| daily_dose | int(11) | YES | NULL |
| total_dose | int(11) | YES | NULL |
| depth | int(11) | YES | NULL |
| off_cord_back | int(11) | YES | NULL |
| off_cord_back_type | varchar(2) | YES | NULL |
| fs_back | int(11) | YES | NULL |
| fs_back_type | varchar(2) | YES | NULL |
| swindle_barium_status | varchar(1) | YES | NULL |
| ivp_status | varchar(1) | YES | NULL |
| other_status | varchar(1) | YES | NULL |
| other_text | text | YES |  |
| crt_status | varchar(2) | YES | NULL |
| patient_cancer_abdomen_order_date | date | YES | NULL |
| crt_action | varchar(10) | YES | NULL |
| ... | (3 more columns) | | |

### patient_cancer_abdomen_image

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| patient_cancer_abdomen_image_id | int(11) | NO |  |
| patient_cancer_abdomen_id | int(11) | YES | NULL |
| picture_no1 | longblob | YES |  |
| picture_no2 | longblob | YES |  |
| picture_note | varchar(100) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

*... และอีก 190 ตาราง*

--------------------------------------------------------------------------------

## Doctor (แพทย์)

### doctor

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(15) | NO |  |
| name | varchar(150) | YES | NULL |
| shortname | varchar(50) | YES | NULL |
| licenseno | varchar(50) | YES | NULL |
| department | varchar(250) | YES | NULL |
| jobposition | varchar(50) | YES | NULL |
| active | char(1) | YES | NULL |
| force_diagnosis | char(1) | YES | NULL |
| oldcode | varchar(25) | YES | NULL |
| search_keyword | varchar(25) | YES | NULL |
| cid | varchar(17) | YES | NULL |
| position_id | int(11) | YES | NULL |
| addrpart | varchar(20) | YES | NULL |
| moopart | varchar(20) | YES | NULL |
| zoipart | varchar(20) | YES | NULL |
| roadpart | varchar(20) | YES | NULL |
| tmbpart | varchar(20) | YES | NULL |
| amppart | varchar(20) | YES | NULL |
| chwpart | varchar(20) | YES | NULL |
| nationality | varchar(20) | YES | NULL |
| ... | (44 more columns) | | |

### doctor_access_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_access_group_id | int(11) | NO |  |
| doctor_access_group_name | varchar(200) | YES | NULL |

### doctor_access_group_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_access_group_list_id | int(11) | NO |  |
| doctor_access_group_id | int(11) | YES | NULL |
| doctor_code | varchar(20) | YES | NULL |

### doctor_cert

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_cert_id | int(11) | NO |  |
| doctor_code | varchar(15) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| ptname | varchar(250) | YES | NULL |
| doctor_name | varchar(150) | YES | NULL |
| cid | varchar(25) | YES | NULL |
| doctor_license_no | varchar(25) | YES | NULL |
| hospital_address | varchar(250) | YES | NULL |
| hospital_name | varchar(150) | YES | NULL |
| note1 | text | YES |  |
| note2 | text | YES |  |
| date1 | date | YES | NULL |
| date2 | date | YES | NULL |
| pt_address | varchar(250) | YES | NULL |
| staff | varchar(15) | YES | NULL |
| vn | varchar(13) | YES | NULL |
| confirm | char(1) | YES | NULL |
| confirm_date | date | YES | NULL |
| confirm_note | varchar(250) | YES | NULL |
| print_count | int(11) | YES | NULL |
| ... | (19 more columns) | | |

### doctor_cert_covid19

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_cert_covid19_id | int(11) | NO |  |
| doctor_cert_id | int(11) | NO |  |
| moph_certificate_code | varchar(50) | YES | NULL |
| moph_certificate_serial_no | varchar(15) | YES | NULL |
| patient_name | varchar(150) | YES | NULL |
| patient_name_english | varchar(150) | YES | NULL |
| patient_sex_name | varchar(10) | YES | NULL |
| patient_sex_name_english | varchar(10) | YES | NULL |
| patient_date_of_birth | varchar(100) | YES | NULL |
| patient_date_of_birth_english | varchar(100) | YES | NULL |
| patient_cid | varchar(20) | YES | NULL |
| patient_passport_no | varchar(20) | YES | NULL |
| patient_address | varchar(250) | YES | NULL |
| patient_address_english | varchar(250) | YES | NULL |

### doctor_cert_covid19_vaccine

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_cert_covid19_vaccine_id | int(11) | NO |  |
| doctor_cert_id | int(11) | NO |  |
| vaccine_date | date | YES | NULL |
| vaccine_name | varchar(150) | YES | NULL |
| vaccine_manufacturer_name | varchar(150) | YES | NULL |
| vaccine_lot_number | varchar(50) | YES | NULL |
| vaccine_place | varchar(150) | YES | NULL |
| vaccine_dose_no | int(11) | YES | NULL |
| eu_qr_code | text | YES |  |
| vaccine_serial_no | varchar(100) | YES | NULL |
| eu_qr_code_image | blob | YES |  |

### doctor_cert_digital_pdf

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_cert_digital_pdf_id | int(11) | NO |  |
| doctor_cert_id | int(11) | NO |  |
| digital_pdf | longblob | YES |  |
| issue_datetime | datetime | YES | NULL |
| doctor_code | varchar(25) | YES | NULL |
| cid | varchar(13) | YES | NULL |
| document_id | varchar(100) | YES | NULL |
| pdf_url | varchar(250) | YES | NULL |

### doctor_cert_help1

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| name | varchar(150) | NO |  |
| rest_day_add | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### doctor_cert_help2

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| name | varchar(150) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### doctor_cert_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_cert_type_id | int(11) | NO |  |
| doctor_cert_type_name | varchar(200) | YES | NULL |
| icode | varchar(9) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| is_covid19_cert | char(1) | YES | NULL |
| inet_signed_document_type_id | int(11) | YES | NULL |

### doctor_consult

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| consult_id | int(11) | NO |  |
| vn | varchar(13) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| consult_date | date | YES | NULL |
| consult_time | time | YES | NULL |
| consult_question | longtext | YES |  |
| consult_reply | longtext | YES |  |
| staff | varchar(25) | YES | NULL |
| reply_date | date | YES | NULL |
| reply_time | time | YES | NULL |
| urgent_flag | char(1) | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| confirm | char(1) | YES | NULL |
| depcode | char(3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| consult_to_doctor | char(1) | YES | NULL |
| consult_to_depcode | char(1) | YES | NULL |
| reply_staff | varchar(50) | YES | NULL |
| anonymous_consult | char(1) | YES | NULL |
| doctor_consult_priority_id | int(11) | YES | NULL |
| ... | (2 more columns) | | |

### doctor_consult_history

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_consult_history_id | int(11) | NO |  |
| consult_id | int(11) | YES | NULL |
| reply_date | date | YES | NULL |
| reply_time | time | YES | NULL |
| reply_doctor | varchar(7) | YES | NULL |
| consult_reply | longtext | YES |  |
| hos_guid | char(38) | YES | NULL |

### doctor_consult_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| consult_id | int(11) | NO |  |
| doctor | varchar(6) | YES | NULL |
| send_date | date | YES | NULL |
| send_time | time | YES | NULL |
| send_staff | varchar(20) | YES | NULL |
| send_text | longtext | YES |  |
| consult_text | longtext | YES |  |
| complete | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### doctor_consult_priority

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_consult_priority_id | int(11) | NO |  |
| doctor_consult_priority_name | varchar(200) | YES | NULL |

### doctor_copy1

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(15) | NO |  |
| name | varchar(150) | YES | NULL |
| shortname | varchar(50) | YES | NULL |
| licenseno | varchar(50) | YES | NULL |
| department | varchar(250) | YES | NULL |
| jobposition | varchar(50) | YES | NULL |
| active | char(1) | YES | NULL |
| force_diagnosis | char(1) | YES | NULL |
| oldcode | varchar(25) | YES | NULL |
| search_keyword | varchar(25) | YES | NULL |
| cid | varchar(17) | YES | NULL |
| position_id | int(11) | YES | NULL |
| addrpart | varchar(20) | YES | NULL |
| moopart | varchar(20) | YES | NULL |
| zoipart | varchar(20) | YES | NULL |
| roadpart | varchar(20) | YES | NULL |
| tmbpart | varchar(20) | YES | NULL |
| amppart | varchar(20) | YES | NULL |
| chwpart | varchar(20) | YES | NULL |
| nationality | varchar(20) | YES | NULL |
| ... | (37 more columns) | | |

### doctor_deformed_ab_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_ab_type_id | int(11) | NO |  |
| doctor_deformed_ab_type_name | varchar(200) | YES | NULL |

### doctor_deformed_abnormal

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_abnormal_id | int(11) | NO |  |
| doctor_deformed_type_id | int(11) | YES | NULL |
| doctor_deformed_abnormal_name | varchar(200) | YES | NULL |

### doctor_deformed_cause

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_cause_id | int(11) | NO |  |
| doctor_deformed_cause_name | varchar(200) | YES | NULL |

### doctor_deformed_cert

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_cert_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| doctor_code | varchar(25) | YES | NULL |
| cert_date | date | YES | NULL |
| found_deformed | char(1) | YES | NULL |
| doctor_deformed_status_id | int(11) | YES | NULL |
| doctor_deformed_status_text | text | YES |  |
| cert_time | time | YES | NULL |
| update_datetime | datetime | YES | NULL |
| doctor_cert_id | int(11) | YES | NULL |
| staff | varchar(20) | YES | NULL |

### doctor_deformed_cert_detail

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_cert_detail_id | int(11) | NO |  |
| doctor_deformed_cert_result_id | int(11) | YES | NULL |
| doctor_deformed_abnormal_id | int(11) | YES | NULL |
| doctor_deformed_ab_type_id | int(11) | YES | NULL |
| doctor_deformed_ab_text | text | YES |  |
| ab_year | int(11) | YES | NULL |
| ab_month | int(11) | YES | NULL |
| doctor_deformed_cause_id | int(11) | YES | NULL |
| doctor_deformed_cause_text | text | YES |  |

### doctor_deformed_cert_result

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_cert_result_id | int(11) | NO |  |
| doctor_deformed_cert_id | int(11) | YES | NULL |
| doctor_deformed_topic_id | int(11) | YES | NULL |
| result_normal | char(1) | YES | NULL |
| doctor_deformed_type_id | int(11) | YES | NULL |

### doctor_deformed_cert_st

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_cert_st_id | int(11) | NO |  |
| doctor_deformed_cert_id | int(11) | YES | NULL |
| doctor_deformed_status_id | int(11) | YES | NULL |
| st_note | text | YES |  |

### doctor_deformed_status

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_status_id | int(11) | NO |  |
| doctor_deformed_status_name | varchar(200) | YES | NULL |

### doctor_deformed_topic

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_topic_id | int(11) | NO |  |
| doctor_deformed_type_id | int(11) | YES | NULL |
| doctor_deformed_topic_name | varchar(200) | YES | NULL |

### doctor_deformed_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_deformed_type_id | int(11) | NO |  |
| doctor_deformed_type_name | varchar(200) | YES | NULL |

### doctor_dental_template

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_dental_template_id | int(11) | NO |  |
| doctor | varchar(6) | YES | NULL |
| template_name | varchar(50) | YES | NULL |
| template_text | longtext | YES |  |
| hos_guid | char(38) | YES | NULL |
| template_field_text | text | YES |  |
| template_normal_text | text | YES |  |
| order_no | int(11) | YES | NULL |

### doctor_dep_dlg_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_dep_dlg_list_id | int(11) | NO |  |
| item_number | int(11) | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### doctor_department

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_department_id | int(11) | NO |  |
| doctor_department_name | varchar(150) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### doctor_desk_online

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_desk_online_id | int(11) | NO |  |
| doctor_code | varchar(20) | YES | NULL |
| ip_address | varchar(100) | YES | NULL |
| online_datetime | datetime | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### doctor_desk_tx

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| doctor_desk_tx_id | int(11) | NO |  |
| doctor_code | varchar(10) | YES | NULL |
| vn | varchar(12) | YES | NULL |
| tx_type_id | int(11) | YES | NULL |
| tx_datetime | datetime | YES | NULL |
| tx_datetime_int | int(11) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| computer_name | varchar(100) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| department | char(3) | YES | NULL |
| tx_time_refresh_sec | int(11) | YES | NULL |
| tx_class_name | varchar(200) | YES | NULL |

*... และอีก 48 ตาราง*

--------------------------------------------------------------------------------

## Officer (เจ้าหน้าที่)

### officer

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_id | int(11) | NO |  |
| officer_name | varchar(100) | YES | NULL |
| officer_group_list_text | varchar(200) | YES | NULL |
| officer_login_name | varchar(100) | YES | NULL |
| emp_id | int(11) | YES | NULL |
| officer_login_password_md5 | varchar(200) | YES | NULL |
| officer_login_password | varchar(250) | YES | NULL |
| officer_pname | varchar(50) | YES | NULL |
| officer_fname | varchar(100) | YES | NULL |
| officer_lname | varchar(100) | YES | NULL |
| officer_doctor_code | varchar(10) | YES | NULL |
| officer_phone | varchar(100) | YES | NULL |
| officer_mobile | varchar(100) | YES | NULL |
| officer_email | varchar(100) | YES | NULL |
| auto_lockout | char(1) | YES | NULL |
| auto_lockout_minute | int(11) | YES | NULL |
| officer_line_id | varchar(100) | YES | NULL |
| allow_med_template_transfer | char(1) | YES | NULL |
| allow_oper_template_transfer | char(1) | YES | NULL |
| officer_fax | varchar(100) | YES | NULL |
| ... | (10 more columns) | | |

### officer_activity_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_activity_log_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| officer_activity_log_datetime | datetime | YES | NULL |
| officer_activity_log_computer | varchar(150) | YES | NULL |
| officer_activity_log_table | varchar(100) | YES | NULL |
| officer_activity_log_operation | varchar(10) | YES | NULL |
| officer_activity_log_old_delta | longtext | YES |  |
| officer_activity_log_new_delta | longtext | YES |  |
| officer_activity_log_key_value | varchar(200) | YES | NULL |
| officer_task_id | int(11) | YES | NULL |
| officer_operation_id | int(11) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| depcode | varchar(3) | YES | NULL |
| officer_activity_track_id | int(11) | YES | NULL |
| officer_activity_log_parent_kv | varchar(200) | YES | NULL |
| active_screen_class | varchar(200) | YES | NULL |
| officer_activity_log_date | date | YES | NULL |
| log_field_change | text | YES |  |
| log_note | varchar(200) | YES | NULL |
| officer_activity_log_key_version | double(15, 3) | YES | NULL |
| ... | (1 more columns) | | |

### officer_activity_track

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_activity_track_id | int(11) | NO |  |
| officer_task_id | int(11) | YES | NULL |
| officer_operation_id | int(11) | YES | NULL |
| officer_activity_track_dt | datetime | YES | NULL |

### officer_authentication_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_authentication_type_id | int(11) | NO |  |
| officer_authentication_type_name | varchar(200) | YES | NULL |

### officer_copy1

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_id | int(11) | NO |  |
| officer_name | varchar(100) | YES | NULL |
| officer_group_list_text | varchar(200) | YES | NULL |
| officer_login_name | varchar(100) | YES | NULL |
| emp_id | int(11) | YES | NULL |
| officer_login_password_md5 | varchar(200) | YES | NULL |
| officer_login_password | varchar(250) | YES | NULL |
| officer_pname | varchar(50) | YES | NULL |
| officer_fname | varchar(100) | YES | NULL |
| officer_lname | varchar(100) | YES | NULL |
| officer_doctor_code | varchar(10) | YES | NULL |
| officer_phone | varchar(100) | YES | NULL |
| officer_mobile | varchar(100) | YES | NULL |
| officer_email | varchar(100) | YES | NULL |
| auto_lockout | char(1) | YES | NULL |
| auto_lockout_minute | int(11) | YES | NULL |
| officer_line_id | varchar(100) | YES | NULL |
| allow_med_template_transfer | char(1) | YES | NULL |
| allow_oper_template_transfer | char(1) | YES | NULL |
| officer_fax | varchar(100) | YES | NULL |
| ... | (9 more columns) | | |

### officer_department

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_department_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| depcode | char(3) | NO |  |

### officer_face_template

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_face_template_id | int(11) | NO |  |
| key_value | varchar(25) | NO |  |
| fx1 | int(11) | YES | NULL |
| fx2 | int(11) | YES | NULL |
| fy1 | int(11) | YES | NULL |
| fy2 | int(11) | YES | NULL |
| angle | double(22, 3) | YES | NULL |
| fw | int(11) | YES | NULL |
| crc32 | int(11) | YES | NULL |
| face_template | blob | YES |  |

### officer_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_group_id | int(11) | NO |  |
| officer_group_name | varchar(200) | NO |  |
| officer_group_code | varchar(100) | YES | NULL |
| officer_module_list_text | varchar(2000) | YES | NULL |
| officer_task_list_text | varchar(3000) | YES | NULL |

### officer_group_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_group_list_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| officer_group_id | int(11) | NO |  |

### officer_group_module_access

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_group_module_access_id | int(11) | NO |  |
| officer_group_id | int(11) | NO |  |
| officer_module_id | int(11) | NO |  |
| staff | varchar(50) | YES | NULL |
| update_datetime | datetime | YES | NULL |

### officer_group_task_access

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_group_task_access_id | int(11) | NO |  |
| officer_group_id | int(11) | NO |  |
| officer_task_id | int(11) | NO |  |
| officer_operation_id | int(11) | NO |  |
| staff | varchar(50) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| can_view | char(1) | YES | NULL |
| can_add | char(1) | YES | NULL |
| can_edit | char(1) | YES | NULL |
| can_delete | char(1) | YES | NULL |

### officer_group_task_access_copy1

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_group_task_access_id | int(11) | NO |  |
| officer_group_id | int(11) | NO |  |
| officer_task_id | int(11) | NO |  |
| officer_operation_id | int(11) | NO |  |
| staff | varchar(50) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| can_view | char(1) | YES | NULL |
| can_add | char(1) | YES | NULL |
| can_edit | char(1) | YES | NULL |
| can_delete | char(1) | YES | NULL |

### officer_hospital_department

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_hospital_department_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| hospital_department_id | int(11) | NO |  |

### officer_module

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_module_id | int(11) | NO |  |
| officer_module_name | varchar(200) | YES | NULL |
| officer_module_code | varchar(100) | YES | NULL |

### officer_module_task_access

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_module_task_access_id | int(11) | NO |  |
| officer_module_id | int(11) | YES | NULL |
| officer_task_id | int(11) | YES | NULL |
| officer_operation_id | int(11) | YES | NULL |

### officer_note_template

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_note_template_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| officer_note_code | varchar(25) | NO |  |
| officer_note | text | YES |  |

### officer_operation

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_operation_id | int(11) | NO |  |
| officer_operation_name | varchar(200) | YES | NULL |
| officer_operation_code | varchar(100) | YES | NULL |

### officer_password_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_password_log_id | int(11) | NO |  |
| officer_id | int(11) | YES | NULL |
| password_date | date | YES | NULL |
| password_md5 | varchar(50) | YES | NULL |

### officer_picture

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_picture_id | int(11) | NO |  |
| officer_id | int(11) | NO |  |
| officer_picture_blob | longblob | YES |  |
| width | int(11) | YES | NULL |
| height | int(11) | YES | NULL |
| capture_datetime | datetime | YES | NULL |

### officer_report_access

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_report_access_id | int(11) | NO |  |
| officer_group_id | int(11) | YES | NULL |
| has_time_acl | char(1) | YES | NULL |
| reporttemplate_id | int(11) | YES | NULL |
| report_group_type_id | int(11) | YES | NULL |
| report_access_name | varchar(200) | YES | NULL |

### officer_report_time_access

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_report_time_access_id | int(11) | NO |  |
| officer_report_access_id | int(11) | YES | NULL |
| time_begin | time | YES | NULL |
| time_end | time | YES | NULL |

### officer_signature

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_signature_id | int(11) | NO |  |
| officer_id | int(11) | YES | NULL |
| officer_signature_jpeg_blob | longblob | YES |  |

### officer_stock_authorize

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_stock_authorize_id | int(11) | NO |  |
| officer_id | int(11) | YES | NULL |
| stock_authorize_position_id | int(11) | YES | NULL |

### officer_stock_role

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_stock_role_id | int(11) | NO |  |
| officer_id | int(11) | YES | NULL |
| stock_user_role_id | int(11) | YES | NULL |

### officer_task

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_task_id | int(11) | NO |  |
| officer_task_name | varchar(200) | YES | NULL |
| officer_task_code | varchar(100) | YES | NULL |
| officer_module_id | int(11) | YES | NULL |

### officer_text_template

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| officer_text_template_id | int(11) | NO |  |
| officer_id | int(11) | YES | NULL |
| template_name | varchar(200) | YES | NULL |
| template_type | varchar(50) | YES | NULL |
| template_text | text | YES |  |

--------------------------------------------------------------------------------

## Drug (ยา)

### drug_catalog

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_catalog_id | int(11) | NO |  |
| drug_catalog_hospdrugcode | varchar(250) | YES | NULL |
| drug_catalog_productcat | varchar(250) | YES | NULL |
| drug_catalog_tmtid | varchar(250) | YES | NULL |
| drug_catalog_specprep | varchar(250) | YES | NULL |
| drug_catalog_genericname | varchar(250) | YES | NULL |
| drug_catalog_tradename | varchar(250) | YES | NULL |
| drug_catalog_dsfcode | varchar(250) | YES | NULL |
| drug_catalog_dosageform | varchar(250) | YES | NULL |
| drug_catalog_strength | varchar(250) | YES | NULL |
| drug_catalog_content | varchar(250) | YES | NULL |
| drug_catalog_unitprice | double(13, 3) | YES | NULL |
| drug_catalog_distributor | varchar(250) | YES | NULL |
| drug_catalog_manufacturer | varchar(250) | YES | NULL |
| drug_catalog_ised | varchar(250) | YES | NULL |
| drug_catalog_ndc24 | varchar(250) | YES | NULL |
| drug_catalog_packsize | varchar(250) | YES | NULL |
| drug_catalog_packprice | double(13, 3) | YES | NULL |
| drug_catalog_updateflag | char(1) | YES | NULL |
| drug_catalog_datechange | datetime | YES | NULL |
| ... | (3 more columns) | | |

### drug_catalog_export

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_catalog_export_id | int(11) | NO |  |
| drug_catalog_export_date | date | YES | NULL |
| drug_catalog_export_time | time | YES | NULL |
| drug_catalog_export_doctor | char(6) | YES | NULL |
| drug_catalog_export_no | int(11) | YES | NULL |
| drug_catalog_export_name | varchar(250) | YES | NULL |

### drug_control_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_control_type_id | int(11) | NO |  |
| drug_control_type_name | varchar(200) | YES | NULL |
| print_document | char(1) | YES | NULL |
| drug_control_code_prefix | varchar(20) | YES | NULL |
| report_template_name | varchar(150) | YES | NULL |

### drug_counseling_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_counseling_group_id | int(11) | NO |  |
| drug_counseling_group_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### drug_counseling_group_check

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_counseling_group_check_id | int(11) | NO |  |
| drug_counseling_group_id | int(11) | YES | NULL |
| drug_counseling_check_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### drug_counseling_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_counseling_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| reg_date | date | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| problem_id | int(11) | YES | NULL |
| note | varchar(150) | YES | NULL |
| reg_time | time | YES | NULL |
| indication_check | char(1) | YES | NULL |
| indication | longtext | YES |  |
| dosage_check | char(1) | YES | NULL |
| dosage | longtext | YES |  |
| administration_check | char(1) | YES | NULL |
| administration | longtext | YES |  |
| duration_check | char(1) | YES | NULL |
| duration | longtext | YES |  |
| drug_interaction_check | char(1) | YES | NULL |
| drug_interaction | longtext | YES |  |
| contra_indication_check | char(1) | YES | NULL |
| contra_indication | longtext | YES |  |
| outcome_measure_check | char(1) | YES | NULL |
| ... | (22 more columns) | | |

### drug_counseling_problem

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| counseling_problem_id | int(11) | NO |  |
| problem_name | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### drug_counseling_pttype

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| counseling_pttype | int(11) | NO |  |
| counseling_pttype_name | varchar(150) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### drug_delivery

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_delivery_id | int(11) | NO |  |
| drug_delivery_datetime | datetime | YES | NULL |
| receive_staff | varchar(50) | YES | NULL |
| ovst_home_rx_package_id | int(11) | YES | NULL |

### drug_delivery_address

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_delivery_address_id | int(11) | NO |  |
| hn | varchar(13) | YES | NULL |
| addrpart | varchar(50) | YES | NULL |
| village | varchar(50) | YES | NULL |
| moopart | char(3) | YES | NULL |
| soi | varchar(100) | YES | NULL |
| road | varchar(50) | YES | NULL |
| tmbpart | char(2) | YES | NULL |
| amppart | char(2) | YES | NULL |
| chwpart | char(2) | YES | NULL |
| po_code | varchar(5) | YES | NULL |
| latitude | varchar(50) | YES | NULL |
| longitude | varchar(50) | YES | NULL |

### drug_delivery_signature

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_delivery_signature_id | int(11) | NO |  |
| signature_datetime | datetime | YES | NULL |
| signature_blob | longblob | YES |  |
| signature_width | int(11) | YES | NULL |
| signature_height | int(11) | YES | NULL |
| signature_type | char(3) | YES | NULL |
| receive_status | char(1) | YES | NULL |
| send_staff | varchar(50) | YES | NULL |
| longitude | varchar(50) | YES | NULL |
| latitude | varchar(50) | YES | NULL |
| ovst_home_rx_package_detail_id | int(11) | YES | NULL |
| drug_delivery_id | int(11) | YES | NULL |

### drug_due

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| generic_name | varchar(200) | NO |  |
| due_note | text | YES |  |
| start_date | date | YES | NULL |
| end_date | date | YES | NULL |
| indication_check | char(1) | YES | NULL |
| critical_indicator_check | char(1) | YES | NULL |
| drug_interaction_check | char(1) | YES | NULL |
| contra_indication_check | char(1) | YES | NULL |
| dosage_check | char(1) | YES | NULL |
| administration_check | char(1) | YES | NULL |
| duration_check | char(1) | YES | NULL |
| outcome_measure_check | char(1) | YES | NULL |
| complication_check | char(1) | YES | NULL |
| adverse_drug_reaction_check | char(1) | YES | NULL |
| universal_form_id | int(11) | YES | NULL |
| show_ue | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| drug_due_id | int(11) | YES | NULL |
| show_only_pass_cri | char(1) | YES | NULL |

### drug_due_cri

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_due_cri_id | int(11) | NO |  |
| drug_due_id | int(11) | YES | NULL |
| drug_due_cri_type_id | int(11) | YES | NULL |
| drug_due_cri_min | double(15, 3) | YES | NULL |
| drug_due_cri_max | double(15, 3) | YES | NULL |
| drug_due_alert_text | longtext | YES |  |
| lock_qty | char(1) | YES | NULL |
| item_qty | int(11) | YES | NULL |

### drug_due_cri_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_due_cri_type_id | int(11) | NO |  |
| drug_due_cri_type_name | varchar(200) | YES | NULL |

### drug_due_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_due_id | int(11) | NO |  |
| generic_name | varchar(200) | YES | NULL |
| department | char(3) | YES | NULL |
| vn | varchar(13) | YES | NULL |
| doctor | varchar(7) | YES | NULL |
| entry_date | date | YES | NULL |
| indication | text | YES |  |
| critical_indicator | text | YES |  |
| drug_interaction | text | YES |  |
| contra_indication | text | YES |  |
| dosage | text | YES |  |
| administration | text | YES |  |
| duration | text | YES |  |
| outcome_measure | text | YES |  |
| complication | text | YES |  |
| adverse_drug_reaction | text | YES |  |
| staff | varchar(25) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| drug_due_xe_id | int(11) | YES | NULL |

### drug_due_xe

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_due_xe_id | int(11) | NO |  |
| generic_name | varchar(200) | YES | NULL |
| due_note | text | YES |  |
| start_date | date | YES | NULL |
| end_date | date | YES | NULL |
| indication_check | char(1) | YES | NULL |
| critical_indicator_check | char(1) | YES | NULL |
| drug_interaction_check | char(1) | YES | NULL |
| contra_indication_check | char(1) | YES | NULL |
| dosage_check | char(1) | YES | NULL |
| administration_check | char(1) | YES | NULL |
| duration_check | char(1) | YES | NULL |
| outcome_measure_check | char(1) | YES | NULL |
| complication_check | char(1) | YES | NULL |
| adverse_drug_reaction_check | char(1) | YES | NULL |
| universal_form_id | int(11) | YES | NULL |
| show_ue | char(1) | YES | NULL |

### drug_group_check

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icode | varchar(7) | YES | NULL |
| group_name | varchar(25) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### drug_incompatibility

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_incompatibility_id | int(11) | NO |  |
| generic_name | varchar(200) | YES | NULL |
| di_note | text | YES |  |

### drug_incompatibility_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_incompatibility_list_id | int(11) | NO |  |
| drug_incompatibility_id | int(11) | YES | NULL |
| generic_name | varchar(200) | YES | NULL |
| drug_incompatibility_type_id | int(11) | YES | NULL |

### drug_incompatibility_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_incompatibility_type_id | int(11) | NO |  |
| drug_incompatibility_type_name | varchar(200) | YES | NULL |

### drug_information_service

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_information_service_id | int(11) | NO |  |
| dis_date | date | YES | NULL |
| person_name | varchar(150) | YES | NULL |
| person_address | varchar(200) | YES | NULL |
| person_phone | varchar(150) | YES | NULL |
| person_fax | varchar(150) | YES | NULL |
| person_email | varchar(100) | YES | NULL |
| dis_person_type_id | int(11) | YES | NULL |
| dis_question_type_id | int(11) | YES | NULL |
| dis_objective_id | int(11) | YES | NULL |
| dis_urgent_type_id | int(11) | YES | NULL |
| question_text | longtext | YES |  |
| search_keywords | varchar(250) | YES | NULL |
| dis_qestion_class_id | int(11) | YES | NULL |
| patient_sex | char(1) | YES | NULL |
| patient_age_y | int(11) | YES | NULL |
| patient_age_m | int(11) | YES | NULL |
| patient_bw | int(11) | YES | NULL |
| patient_lbw | int(11) | YES | NULL |
| patient_height | int(11) | YES | NULL |
| ... | (20 more columns) | | |

### drug_interaction

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_interaction_id | int(11) | NO |  |
| drugname1 | varchar(250) | NO |  |
| drugname2 | varchar(250) | NO |  |
| drug_interaction_type | int(11) | NO |  |
| note | text | YES |  |
| severity | int(11) | YES | NULL |
| show_doctor | char(1) | YES | NULL |
| print_sticker | char(1) | YES | NULL |
| not_allow | char(1) | YES | NULL |
| check_old_prescription | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| check_old_interval | int(11) | YES | NULL |
| tmt_substance_code1 | varchar(6) | YES | NULL |
| tmt_substance_code2 | varchar(6) | YES | NULL |

### drug_interaction_incident

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| vn | varchar(13) | NO |  |
| drugname1 | varchar(100) | NO |  |
| drugname2 | varchar(100) | NO |  |
| doctor | varchar(10) | YES | NULL |
| note | varchar(250) | YES | NULL |
| print_sticker | char(1) | YES | NULL |
| order_no | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| department | char(3) | YES | NULL |
| opi_guid | varchar(38) | YES | NULL |
| drug_interaction_id | int(11) | YES | NULL |
| icode | varchar(7) | YES | NULL |
| incident_date | date | YES | NULL |
| incident_time | time | YES | NULL |

### drug_interaction_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | int(11) | NO |  |
| name | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### drug_lab_criteria_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_lab_criteria_type_id | int(11) | NO |  |
| drug_lab_criteria_type_name | varchar(200) | YES | NULL |

### drug_lab_dose_chk_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_lab_dose_chk_type_id | int(11) | NO |  |
| drug_lab_dose_chk_type_name | varchar(200) | YES | NULL |

### drug_lab_interaction

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_lab_interaction_id | int(11) | NO |  |
| generic_name | varchar(200) | YES | NULL |

### drug_lab_interaction_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| drug_lab_interaction_list_id | int(11) | NO |  |
| drug_lab_interaction_id | int(11) | YES | NULL |
| lab_items_code | int(11) | YES | NULL |
| interaction_text | text | YES |  |
| drug_lab_criteria_type_id | int(11) | YES | NULL |
| ref_value | double(15, 3) | YES | NULL |
| ref_value_min | double(15, 3) | YES | NULL |
| ref_value_max | double(15, 3) | YES | NULL |
| total_mg | double(15, 4) | YES | NULL |
| drug_lab_dose_chk_type_id | int(11) | YES | NULL |
| check_history | char(1) | YES | NULL |
| max_history_day | int(11) | YES | NULL |

### drug_monograph

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icode | varchar(7) | NO |  |
| generic_name | varchar(150) | YES | NULL |
| brand_name | varchar(150) | YES | NULL |
| manufacturer | varchar(150) | YES | NULL |
| distributor | varchar(150) | YES | NULL |
| dosage_form | varchar(150) | YES | NULL |
| strength | varchar(150) | YES | NULL |
| classification | varchar(150) | YES | NULL |
| similar_drug | text | YES |  |
| summary_formulary_recommendation | longtext | YES |  |
| approved_indication | text | YES |  |
| pharmacology | longtext | YES |  |
| clinical_efficacy | longtext | YES |  |
| pharmacokinetics | longtext | YES |  |
| precaution | longtext | YES |  |
| contraindication | longtext | YES |  |
| adverse_drug_reaction | longtext | YES |  |
| dosage_and_administration | longtext | YES |  |
| cost_comparision | longtext | YES |  |
| hos_guid | char(38) | YES | NULL |
| ... | (1 more columns) | | |

### drug_user_check

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icode | varchar(7) | YES | NULL |
| loginname | varchar(25) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

*... และอีก 111 ตาราง*

--------------------------------------------------------------------------------

## Lab (ห้องปฏิบัติการ)

### lab_abort_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_abort_type_id | int(11) | NO |  |
| lab_abort_type_name | varchar(200) | NO |  |

### lab_access_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| log_number | int(11) | NO |  |
| lab_order_number | int(11) | YES | NULL |
| log_date_time | datetime | YES | NULL |
| staff | varchar(50) | YES | NULL |
| doctor_code | varchar(50) | YES | NULL |

### lab_app_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_app_order_number | int(11) | NO |  |
| doctor_code | varchar(7) | YES | NULL |
| lab_items_group_code | int(11) | YES | NULL |
| vn | varchar(13) | YES | NULL |
| lab_head_remark | varchar(250) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| order_date | date | YES | NULL |
| report_date | date | YES | NULL |
| reporter_name | varchar(100) | YES | NULL |
| report_time | time | YES | NULL |
| confirm_specimen | char(1) | YES | NULL |
| confirm_report | char(1) | YES | NULL |
| department | varchar(5) | YES | NULL |
| form_name | varchar(200) | YES | NULL |
| sub_group_list | varchar(200) | YES | NULL |
| order_time | time | YES | NULL |
| receive_date | date | YES | NULL |
| receive_time | time | YES | NULL |
| ward | char(2) | YES | NULL |
| result_note | text | YES |  |
| ... | (24 more columns) | | |

### lab_app_order

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_app_order_number | int(11) | NO |  |
| lab_items_code | int(11) | NO |  |
| lab_order_result | varchar(250) | YES | NULL |
| lab_order_remark | varchar(250) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| confirm | char(1) | YES | NULL |
| specimen_code | int(11) | YES | NULL |
| lab_items_sub_group_code | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| order_type | char(1) | YES | NULL |
| lab_items_name_ref | varchar(150) | YES | NULL |
| lab_items_normal_value_ref | varchar(200) | YES | NULL |
| check_key_a | varchar(50) | YES | NULL |

### lab_app_order_service

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_app_order_service_id | int(11) | NO |  |
| lab_app_order_number | int(11) | YES | NULL |
| lab_order_type | varchar(15) | YES | NULL |
| lab_code | int(11) | YES | NULL |
| lab_name | varchar(250) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| icode | varchar(7) | YES | NULL |
| vn | varchar(13) | YES | NULL |
| department | char(3) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| opi_guid | varchar(38) | YES | NULL |
| ref_order_number | int(11) | YES | NULL |
| specimen_code | int(11) | YES | NULL |
| update_flag | int(11) | YES | NULL |

### lab_auto_print_queue

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_auto_print_queue_id | int(11) | NO |  |
| lab_auto_print_queue_datetime | datetime | YES | NULL |
| lab_order_number | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### lab_bethesda_detail

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| bethesda_detail_id | int(11) | NO |  |
| lab_order_number | int(11) | YES | NULL |
| bethesda_report_id | char(3) | YES | NULL |
| detail_text | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### lab_bethesda_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_order_number | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| cytologic_no | int(11) | YES | NULL |
| bethesda_specimen_id | int(11) | YES | NULL |
| previous_treatment | text | YES |  |
| clinical_findings | text | YES |  |
| clinical_dx | varchar(7) | YES | NULL |
| last_pap_smear | text | YES |  |
| screener_stf | varchar(25) | YES | NULL |
| cytotechnologist_stf | varchar(25) | YES | NULL |
| pathologist_stf | varchar(25) | YES | NULL |
| report_date | datetime | YES | NULL |
| request_date | datetime | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### lab_blood_queue

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_blood_queue_id | int(11) | NO |  |
| lab_blood_queue_date | date | YES | NULL |
| lab_blood_queue_time | time | YES | NULL |
| lab_blood_queue_no | int(11) | YES | NULL |
| lab_blood_queue_complete | char(1) | YES | NULL |
| vn | varchar(13) | YES | NULL |
| call_status | char(1) | YES | NULL |
| call_slot_number | varchar(10) | YES | NULL |
| call_first_datetime | datetime | YES | NULL |
| call_datetime | datetime | YES | NULL |
| lab_blood_queue_type_id | int(11) | YES | NULL |
| lab_blood_queue_ref | varchar(10) | YES | NULL |
| hn | varchar(13) | YES | NULL |
| staff_generate | varchar(50) | YES | NULL |
| staff_called | varchar(50) | YES | NULL |
| lab_blood_queue_create_date | date | YES | NULL |

### lab_blood_queue_display

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_blood_queue_display_id | int(11) | NO |  |
| lab_blood_queue_display_date | date | YES | NULL |
| lab_blood_queue_display_time | time | YES | NULL |
| lab_blood_queue_display_no | int(11) | YES | NULL |
| lab_blood_queue_display_type | char(2) | YES | NULL |
| lab_blood_queue_display_slot | varchar(10) | YES | NULL |
| call_status | char(1) | YES | NULL |
| lab_blood_queue_id | int(11) | YES | NULL |

### lab_blood_queue_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_blood_queue_group_id | int(11) | NO |  |
| lab_blood_queue_group_name | varchar(50) | YES | NULL |
| depcode | char(3) | YES | NULL |

### lab_blood_queue_slot

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_blood_queue_slot_id | int(11) | NO |  |
| lab_blood_queue_slot_no | char(2) | YES | NULL |
| lab_blood_queue_slot_date | date | YES | NULL |
| lab_blood_queue_slot_type | varchar(50) | YES | NULL |
| staff | varchar(255) | YES | NULL |
| machine_name | varchar(100) | YES | NULL |
| depcode | char(3) | YES | NULL |

### lab_blood_queue_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_blood_queue_type_id | int(11) | NO |  |
| lab_blood_queue_type_name | varchar(50) | YES | NULL |
| lab_blood_queue_type_prefix | char(2) | YES | NULL |
| lab_blood_queue_group_id | int(11) | YES | NULL |
| lab_blood_queue_robo_type | int(11) | YES | NULL |

### lab_catalog

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_catalog_items_id | int(11) | NO |  |
| lab_catalog_items_code | int(11) | YES | NULL |
| lab_catalog_items_name | varchar(100) | YES | NULL |
| lab_catalog_price | double(22, 3) | YES | NULL |
| lab_catalog_result_type | varchar(100) | YES | NULL |
| lab_catalog_items_unit | varchar(100) | YES | NULL |
| lab_catalog_specimen | varchar(100) | YES | NULL |
| lab_catalog_method | varchar(100) | YES | NULL |
| lab_catalog_billcode | varchar(255) | YES | NULL |
| lab_catalog_tmlt_id | int(11) | YES | NULL |
| lab_catalog_export_id | int(11) | YES | NULL |
| lab_catalog_date | datetime | YES | NULL |
| lab_catalog_type | int(11) | YES | NULL |
| lab_catalog_location | int(11) | YES | NULL |
| lab_catalog_component | varchar(250) | YES | NULL |
| lab_catalog_scale | varchar(250) | YES | NULL |
| lab_catalog_cscode | varchar(10) | YES | NULL |
| lab_catalog_loinc_num | varchar(15) | YES | NULL |

### lab_catalog_export

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_catalog_export_id | int(11) | NO |  |
| lab_catalog_export_date | date | YES | NULL |
| lab_catalog_export_time | time | YES | NULL |
| lab_catalog_export_doctor | char(6) | YES | NULL |
| lab_catalog_export_no | int(11) | YES | NULL |
| lab_catalog_export_name | varchar(250) | YES | NULL |
| lab_catalog_export_version | varchar(50) | NO |  |
| lab_catalog_export_note | varchar(250) | NO |  |
| lab_catalog_export_status | char(1) | YES | NULL |
| lab_catalog_export_chi_status | char(1) | YES | NULL |

### lab_catalog_import

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_catalog_import_id | int(11) | NO |  |
| lab_catalog_import_file_name | varchar(250) | YES | NULL |
| lab_catalog_import_datetime | datetime | YES | NULL |
| lab_catalog_import_count | int(11) | YES | NULL |
| lab_catalog_import_confirm | varchar(1) | YES | NULL |

### lab_catalog_import_detail

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_catalog_import_detail_id | int(11) | NO |  |
| lab_catalog_lc_code | varchar(10) | YES | NULL |
| lab_catalog_bill_group | varchar(10) | YES | NULL |
| lab_catalog_cs_code | varchar(10) | YES | NULL |
| lab_catalog_tmlt | varchar(10) | YES | NULL |
| lab_catalog_loinc | varchar(10) | YES | NULL |
| lab_catalog_panel | varchar(10) | YES | NULL |
| lab_catalog_name | varchar(250) | YES | NULL |
| lab_catalog_sflag | char(1) | YES | NULL |
| lab_catalog_charge_cat | char(1) | YES | NULL |
| lab_catalog_unit_price | double(22, 3) | YES | NULL |
| lab_catalog_benefit_plan | varchar(50) | YES | NULL |
| lab_catalog_reimb_price | double(22, 3) | YES | NULL |
| lab_catalog_update_flag | char(1) | YES | NULL |
| lab_catalog_update_begin | datetime | YES | NULL |
| lab_catalog_update_end | datetime | YES | NULL |
| lab_catalog_rp_date_begin | datetime | YES | NULL |
| lab_catalog_rp_date_end | datetime | YES | NULL |
| lab_catalog_date_update | datetime | YES | NULL |
| lab_catalog_import_id | int(11) | NO |  |

### lab_critical_alert_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_critical_alert_type_id | int(11) | NO |  |
| lab_critical_alert_type_name | varchar(200) | YES | NULL |

### lab_department

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_department_code | int(11) | NO |  |
| lab_department_name | varchar(250) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### lab_doctor_customize_view

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_doctor_customize_view_id | int(11) | NO |  |
| doctor | varchar(20) | YES | NULL |
| lab_items_code | int(11) | YES | NULL |
| display_order | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| view_type_id | int(11) | YES | NULL |

### lab_entry_log

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| log_number | int(11) | NO |  |
| lab_order_number | int(11) | YES | NULL |
| log_date_time | datetime | YES | NULL |
| staff | varchar(50) | YES | NULL |
| old_delta | longblob | YES |  |
| new_delta | longblob | YES |  |

### lab_fixed_report

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| id | int(11) | NO |  |
| lab_items_code | int(11) | YES | NULL |
| remark | varchar(50) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### lab_form

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| form_name | varchar(250) | NO |  |
| lab_items_code | int(11) | YES | NULL |
| form_position_left | int(11) | YES | NULL |
| form_position_top | int(11) | YES | NULL |
| tab_order | tinyint(4) | YES | NULL |
| form_position_width | int(11) | YES | NULL |
| component_name | varchar(200) | NO |  |
| parent_name | varchar(200) | YES | NULL |
| component_type | varchar(25) | YES | NULL |
| component_caption | varchar(250) | YES | NULL |
| checked | char(1) | YES | NULL |
| form_position_height | int(11) | YES | NULL |
| font_name | varchar(50) | YES | NULL |
| font_size | int(11) | YES | NULL |
| font_color | int(11) | YES | NULL |
| specimen_code | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### lab_form_event

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_form_event_id | int(11) | NO |  |
| form_name | varchar(250) | YES | NULL |
| event_name | varchar(200) | YES | NULL |
| event_text | longtext | YES |  |

### lab_form_group_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_form_group_type_id | int(11) | NO |  |
| lab_form_group_type_name | varchar(200) | YES | NULL |

### lab_form_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| form_name | varchar(250) | NO |  |
| owner | varchar(25) | YES | NULL |
| anonymous | char(1) | YES | NULL |
| bethesda_cytologic | char(1) | YES | NULL |
| confirm_charge_money | char(1) | YES | NULL |
| finance_lab_confirm | char(1) | YES | NULL |
| lab_room_id | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| out_lab | char(1) | YES | NULL |
| allow_online_report | char(1) | YES | NULL |
| report_online_only | char(1) | YES | NULL |
| active_status | char(1) | YES | NULL |
| design_dfm | longtext | YES |  |
| design_pas | longtext | YES |  |
| use_design | char(1) | YES | NULL |
| enable_script | char(1) | YES | NULL |
| lab_form_group_type_id | int(11) | YES | NULL |
| view_result_text | char(1) | YES | NULL |
| allow_manual_item | char(1) | YES | NULL |
| immediate_report | char(1) | YES | NULL |
| ... | (5 more columns) | | |

### lab_form_item

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_form_item_id | int(11) | NO |  |
| form_name | varchar(250) | YES | NULL |
| item_type | varchar(15) | YES | NULL |
| item_id | int(11) | YES | NULL |
| item_flag | int(11) | YES | NULL |

### lab_form_room

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_form_room_id | int(11) | NO |  |
| form_name | varchar(250) | YES | NULL |
| lab_room_id | int(11) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### lab_form_web

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_form_web_id | int(11) | NO |  |
| form_name | varchar(200) | NO |  |
| form_data | longtext | YES |  |
| update_datetime | datetime | YES | NULL |
| confirm_charge_money | char(1) | YES | NULL |
| finance_lab_confirm | char(1) | YES | NULL |
| allow_manual_entry | char(1) | YES | NULL |

### lab_form_web_request

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| lab_order_number | int(11) | NO |  |
| form_data | longtext | YES |  |
| staff | varchar(25) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| lab_form_web_id | int(11) | YES | NULL |
| manual_lab_items | varchar(3000) | YES | NULL |
| manual_lab_profile | varchar(3000) | YES | NULL |

*... และอีก 118 ตาราง*

--------------------------------------------------------------------------------

## Xray (รังสี)

### xray_ai_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_ai_type_id | int(11) | NO |  |
| xray_ai_type_name | varchar(200) | NO |  |

### xray_appointment

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_appointment_id | int(11) | NO |  |
| xn | int(11) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| nextdate | date | YES | NULL |
| nexttime | time | YES | NULL |
| staff | varchar(100) | YES | NULL |
| xray_room_id | int(11) | YES | NULL |
| appointment_note | text | YES |  |
| hos_guid | varchar(38) | YES | NULL |

### xray_cancel_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_cancel_type_id | int(11) | NO |  |
| xray_cancel_type_name | varchar(200) | YES | NULL |

### xray_class_rent

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_class_rent_id | int(11) | NO |  |
| rent_date | date | YES | NULL |
| rent_time | time | YES | NULL |
| rent_staff_name | varchar(50) | YES | NULL |
| authrize_staff | varchar(50) | YES | NULL |
| rent_reason_id | int(11) | YES | NULL |
| xray_rent_department_id | int(11) | YES | NULL |
| xray_rent_type_id | int(11) | YES | NULL |
| return_date | date | YES | NULL |
| return_time | time | YES | NULL |
| return_staff | varchar(25) | YES | NULL |
| return_complete | char(1) | YES | NULL |
| spclty | varchar(2) | YES | NULL |
| ward | varchar(3) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| xray_items_group | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| pt_class_xn | int(11) | YES | NULL |

### xray_class_xn

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_class_xn_id | int(11) | NO |  |
| pt_xn | int(11) | YES | NULL |
| pt_class_xn | int(11) | YES | NULL |
| xray_rent_status_id | int(11) | YES | NULL |
| hn | varchar(9) | YES | NULL |
| xray_items_group | int(11) | YES | NULL |
| xray_xn | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_contrast_media

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_contrast_media_id | int(11) | NO |  |
| xray_contrast_media_name | varchar(150) | YES | NULL |
| icode | char(7) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_contrast_media_use

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_contrast_media_use_id | int(11) | NO |  |
| xn | int(11) | YES | NULL |
| xray_contrast_media_id | int(11) | YES | NULL |
| qty | int(11) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| opi_guid | varchar(38) | YES | NULL |
| volume_cc | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| staff | varchar(25) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| allergy_use_reason | varchar(250) | YES | NULL |

### xray_damage

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| damage_id | int(11) | NO |  |
| damage_name | varchar(250) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_film

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| film_id | int(11) | NO |  |
| film_name | varchar(200) | YES | NULL |
| price | double(15, 3) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| icode | varchar(7) | YES | NULL |

### xray_film_image

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_film_image_id | int(11) | NO |  |
| xn | int(11) | YES | NULL |
| film_image | longblob | YES |  |
| film_image_note | text | YES |  |
| original_filename | varchar(200) | YES | NULL |
| file_extension | varchar(10) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| update_datetime | datetime | YES | NULL |
| ai_status | char(1) | YES | NULL |
| ai_upload_datetime | datetime | YES | NULL |
| ai_reply_datetime | datetime | YES | NULL |
| ai_result | text | YES |  |
| ai_result_image | longblob | YES |  |
| ai_request_id | varchar(100) | YES | NULL |
| film_image_size | int(11) | YES | NULL |
| ai_response_1 | text | YES |  |
| ai_response_2 | text | YES |  |
| ai_film_cardiothoracic_ratio | longblob | YES |  |
| ai_film_heatmap | longblob | YES |  |
| ai_overall_result | varchar(100) | YES | NULL |
| ... | (3 more columns) | | |

### xray_film_staff

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_film_staff_id | int(11) | NO |  |
| xn | int(11) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_form_event

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_form_event_id | int(11) | NO |  |
| xray_form_name | varchar(250) | YES | NULL |
| event_name | varchar(200) | YES | NULL |
| event_text | longtext | YES |  |

### xray_form_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_form_head_id | int(11) | NO |  |
| xray_form_name | varchar(250) | NO |  |
| active_status | char(1) | YES | NULL |
| design_dfm | longtext | YES |  |
| design_pas | longtext | YES |  |
| enable_script | char(1) | YES | NULL |

### xray_form_order

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_form_order_id | int(11) | NO |  |
| form_order_datetime | datetime | YES | NULL |
| staff | varchar(50) | YES | NULL |
| xray_form_head_id | int(11) | YES | NULL |

### xray_head

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| vn | varchar(13) | NO |  |
| hn | varchar(9) | YES | NULL |
| xray_list | text | YES |  |
| confirm_all | char(1) | YES | NULL |
| order_date_time | datetime | YES | NULL |
| department | char(3) | YES | NULL |
| pt_xn | int(11) | YES | NULL |
| age_y | int(11) | YES | NULL |
| pttype | char(2) | YES | NULL |
| doctor_list | text | YES |  |
| receive_no | int(11) | YES | NULL |
| print_status | char(1) | YES | NULL |
| confirm_read_film | char(1) | YES | NULL |
| department_code | varchar(4) | YES | NULL |
| department_name | varchar(100) | YES | NULL |
| xray_priority_id | int(11) | YES | NULL |
| xray_price | double(15, 3) | YES | NULL |
| total_price | double(15, 3) | YES | NULL |
| xray_order_number | int(11) | YES | NULL |
| doctor_code | varchar(4) | YES | NULL |
| ... | (25 more columns) | | |

### xray_image

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xn | int(11) | NO |  |
| image1 | longblob | YES |  |
| image1_note | text | YES |  |
| image2 | longblob | YES |  |
| image2_note | text | YES |  |
| image3 | longblob | YES |  |
| image3_note | text | YES |  |
| image4 | longblob | YES |  |
| image4_note | text | YES |  |
| image5 | longblob | YES |  |
| image5_note | text | YES |  |
| image1_filename | varchar(150) | YES | NULL |
| image2_filename | varchar(150) | YES | NULL |
| image3_filename | varchar(150) | YES | NULL |
| image4_filename | varchar(150) | YES | NULL |
| image5_filename | varchar(150) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_items

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_code | int(11) | NO |  |
| xray_items_name | varchar(250) | YES | NULL |
| xray_type_code | tinyint(4) | YES | NULL |
| service_price | double(15, 3) | YES | NULL |
| icode | varchar(7) | YES | NULL |
| group_order | char(1) | YES | NULL |
| ultrasound_item | char(1) | YES | NULL |
| service_price2 | double(15, 3) | YES | NULL |
| service_price3 | double(15, 3) | YES | NULL |
| service_price_ipd | double(15, 3) | YES | NULL |
| service_price_ipd2 | double(15, 3) | YES | NULL |
| service_price_ipd3 | double(15, 3) | YES | NULL |
| dental_item | char(1) | YES | NULL |
| fixed_price | char(1) | YES | NULL |
| xray_items_group | int(11) | YES | NULL |
| doctor_fee | double(15, 3) | YES | NULL |
| active_status | char(1) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| icd9 | varchar(10) | YES | NULL |
| loinc_code | varchar(15) | YES | NULL |
| ... | (9 more columns) | | |

### xray_items_charge

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_charge_id | int(11) | NO |  |
| xray_items_code | int(11) | YES | NULL |
| icode | varchar(7) | YES | NULL |
| price | double(15, 3) | YES | NULL |

### xray_items_charge_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_charge_list_id | int(11) | NO |  |
| xn | int(11) | YES | NULL |
| xray_items_charge_id | int(11) | YES | NULL |
| opi_guid | varchar(38) | YES | NULL |
| price | double(15, 3) | YES | NULL |

### xray_items_doctor

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_doctor_id | int(11) | NO |  |
| xray_items_code | int(11) | YES | NULL |
| doctor | varchar(9) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_items_film

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_film_id | int(11) | NO |  |
| xray_items_code | int(11) | YES | NULL |
| film_id | int(11) | YES | NULL |
| qty | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_items_group

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_group | int(11) | NO |  |
| name | varchar(200) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| ecode | varchar(20) | YES | NULL |

### xray_items_group_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_group_type_id | int(11) | NO |  |
| xray_items_group | int(11) | YES | NULL |
| xray_items_group_type_name | varchar(200) | YES | NULL |

### xray_items_service_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_service_type_id | int(11) | NO |  |
| xray_items_service_type_name | varchar(200) | YES | NULL |

### xray_keeper

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_keeper_id | int(11) | NO |  |
| xray_keeper_name | varchar(150) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_map_items

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_items_code | int(11) | NO |  |
| xray_items_name | varchar(255) | YES | NULL |
| xray_send | char(1) | YES | NULL |

### xray_order

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_order_number | int(11) | NO |  |
| xray_items_code | int(11) | NO |  |
| xray_order_result | varchar(250) | YES | NULL |
| xray_order_remark | varchar(250) | YES | NULL |
| staff | varchar(50) | YES | NULL |
| confirm | char(1) | YES | NULL |
| xn | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_pack

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_report_xn | int(11) | NO |  |
| pack_accession_no | varchar(32) | NO |  |
| xray_pack_status | char(1) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

### xray_pacs_transaction

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_pacs_transaction_id | int(11) | NO |  |
| transaction_datetime | datetime | YES | NULL |
| xn | int(11) | YES | NULL |
| transaction_type_id | int(11) | YES | NULL |
| gateway_process | char(1) | YES | NULL |
| gateway_process_datetime | datetime | YES | NULL |
| pacs_lock | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| xn_encrypt | text | YES |  |

### xray_priority

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| xray_priority_id | int(11) | NO |  |
| priority_name | varchar(200) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |

*... และอีก 31 ตาราง*

--------------------------------------------------------------------------------

## Ward (หอผู้ป่วย)

### ward

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward | varchar(4) | NO |  |
| name | varchar(250) | YES | NULL |
| old_code | varchar(15) | YES | NULL |
| spclty | char(2) | YES | NULL |
| bedcount | int(11) | YES | NULL |
| shortname | varchar(20) | YES | NULL |
| sss_code | varchar(10) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| ward_export_code | varchar(50) | YES | NULL |
| ward_active | char(1) | YES | NULL |
| ipd_rx_shift_type_id | int(11) | YES | NULL |
| select_bedno_from_layout | char(1) | YES | NULL |
| ip_key | varchar(50) | YES | NULL |
| strict_access | char(1) | YES | NULL |
| lock_bedcount | char(1) | YES | NULL |
| real_bedcount | int(11) | YES | NULL |

### ward_admit_snapshot

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward_admit_snapshot_id | int(11) | NO |  |
| ward | varchar(4) | YES | NULL |
| an | varchar(9) | YES | NULL |
| snap_date | date | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### ward_computer

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward_computer_id | int(11) | NO |  |
| computer_name | varchar(200) | YES | NULL |
| ward | varchar(4) | YES | NULL |
| allow_access | char(1) | YES | NULL |

### ward_diagram

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward_diagram_id | int(11) | NO |  |
| ward | varchar(4) | NO |  |
| ward_diagram_type_id | int(11) | NO |  |
| ward_diagram | longblob | YES |  |
| zoom_percent | double(15, 2) | YES | NULL |

### ward_do_med_inv

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward_do_med_inv_id | int(11) | NO |  |
| ward | varchar(4) | NO |  |
| icode | varchar(7) | NO |  |
| comment | varchar(250) | YES | NULL |

### ward_pc_online

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| computer_name | varchar(150) | NO |  |
| ip_address | varchar(200) | YES | NULL |
| last_agent_active | datetime | YES | NULL |
| current_ward_code | varchar(10) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### ward_rx_shift_uf

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| ward_rx_shift_uf_id | int(11) | NO |  |
| ipd_rx_shift_type_id | int(11) | YES | NULL |
| unit | varchar(25) | YES | NULL |
| frequency | int(11) | YES | NULL |

--------------------------------------------------------------------------------

## ICD (รหัสโรค)

### icd10

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(7) | NO |  |
| name | varchar(200) | YES | NULL |
| spclty | char(2) | YES | NULL |
| tname | varchar(150) | YES | NULL |
| code3 | char(3) | YES | NULL |
| code4 | char(1) | YES | NULL |
| code5 | char(1) | YES | NULL |
| sex | int(11) | YES | NULL |
| ipd_valid | char(1) | YES | NULL |
| icd10compat | char(1) | YES | NULL |
| icd10tmcompat | char(1) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd101

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(7) | NO |  |
| name | varchar(200) | YES | NULL |
| spclty | char(2) | YES | NULL |
| tname | varchar(150) | YES | NULL |
| code3 | char(3) | YES | NULL |
| code4 | char(1) | YES | NULL |
| code5 | char(1) | YES | NULL |
| sex | int(11) | YES | NULL |
| ipd_valid | char(1) | YES | NULL |
| icd10compat | char(1) | YES | NULL |
| icd10tmcompat | char(1) | YES | NULL |
| active_status | varchar(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| codeset | varchar(5) | YES | NULL |

### icd102

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| kwcode | varchar(7) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd103

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| kwcode | varchar(7) | NO |  |
| name | varchar(200) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_backlist

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(10) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_chapter

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10_chapter_id | int(11) | NO |  |
| icd10_chapter_name_eng | varchar(250) | YES | NULL |
| icd10_chapter_name_thai | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### icd10_cross_check

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10_cross_check_id | int(11) | NO |  |
| code1 | varchar(20) | YES | NULL |
| code2 | varchar(20) | YES | NULL |
| note | text | YES |  |

### icd10_eclaim

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(7) | NO |  |
| name | varchar(200) | YES | NULL |
| active_status | varchar(1) | YES | 'Y' |

### icd10_health_med

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10 | varchar(9) | NO |  |
| name | varchar(150) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_nhso

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| description | varchar(250) | YES | NULL |
| active_status | varchar(1) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_risk

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10 | varchar(10) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_ssop_z

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| Code | varchar(9) | NO |  |
| Description | varchar(250) | YES | NULL |
| Active_Status | varchar(1) | YES | NULL |

### icd10_sss

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| name | varchar(250) | YES | NULL |
| ischronicdisease | int(11) | YES | NULL |
| chronicdiseasecode | varchar(5) | YES | NULL |
| islocked | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |
| active_status | varchar(1) | YES | NULL |
| is_valid | char(1) | YES | NULL |

### icd10_sss_check

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10 | varchar(9) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10_topic

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10_topic_id | int(11) | NO |  |
| icd10_chapter_id | int(11) | YES | NULL |
| icd10_topic_name_eng | varchar(250) | YES | NULL |
| icd10_topic_name_thai | varchar(250) | YES | NULL |
| icd10_begin | varchar(10) | YES | NULL |
| icd10_end | varchar(10) | YES | NULL |
| icd10_include_text | text | YES |  |
| icd10_exclude_text | text | YES |  |
| icd10_note_text | text | YES |  |
| hos_guid | char(38) | YES | NULL |

### icd10_topic_code

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10_topic_code_id | int(11) | NO |  |
| icd10_topic_id | int(11) | YES | NULL |
| icd10_code | varchar(15) | YES | NULL |
| icd10_name_eng | varchar(250) | YES | NULL |
| icd10_name_thai | varchar(250) | YES | NULL |
| icd10_include_text | text | YES |  |
| icd10_exclude_text | text | YES |  |
| hos_guid | char(38) | YES | NULL |

### icd10doctor

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icdcode | varchar(6) | NO |  |
| doctor | varchar(15) | NO |  |
| keyword | varchar(20) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10help

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| begincode | varchar(7) | NO |  |
| endcode | varchar(7) | NO |  |
| ignorecode | varchar(50) | YES | NULL |
| maingroup | varchar(250) | YES | NULL |
| note | varchar(250) | YES | NULL |
| subgroup1 | varchar(250) | YES | NULL |
| subgroup2 | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd10tm_operation

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd10tm_operation_code | varchar(7) | NO |  |
| description_english | varchar(250) | YES | NULL |
| description_thai | varchar(250) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9_sss

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| name | varchar(250) | YES | NULL |
| islocked | int(11) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9cm

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| name | varchar(200) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9cm1

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| name | varchar(200) | YES | NULL |
| export_proced | char(1) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9cm2

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| kwcode | varchar(7) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9cm3

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| kwcode | varchar(7) | NO |  |
| name | varchar(200) | NO |  |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd9cm_price

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(9) | NO |  |
| price | double(15, 3) | YES | NULL |

### icd_codemap

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(250) | NO |  |
| icd10 | varchar(7) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

### icd_doctor_codemap

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| icd_doctor_codemap_id | int(11) | NO |  |
| codemap_name | varchar(250) | YES | NULL |
| codemap_keyword | varchar(200) | YES | NULL |
| icd10 | varchar(7) | YES | NULL |
| doctor_code | varchar(20) | YES | NULL |

### icd_o

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| code | varchar(4) | NO |  |
| icd_o | varchar(5) | YES | NULL |
| name | varchar(100) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| hos_guid_ext | varchar(64) | YES | NULL |

--------------------------------------------------------------------------------

## Accident (อุบัติเหตุ)

### accident_airway_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_airway_type_id | int(11) | NO |  |
| accident_airway_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_alcohol_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_alcohol_type_id | int(11) | NO |  |
| accident_alcohol_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_belt_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_belt_type_id | int(11) | NO |  |
| accident_belt_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_bleed_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_bleed_type_id | int(11) | NO |  |
| accident_bleed_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_drug_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_drug_type_id | int(11) | NO |  |
| accident_drug_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_fluid_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_fluid_type_id | int(11) | NO |  |
| accident_fluid_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_freq_location_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_freq_location_list_id | int(11) | NO |  |
| accident_location_name | varchar(200) | YES | NULL |

### accident_helmet_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_helmet_type_id | int(11) | NO |  |
| accident_helmet_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_immo_cs_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_immo_cs_type_id | int(11) | NO |  |
| accident_immo_cs_type_name | varchar(200) | YES | NULL |

### accident_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_list_id | int(11) | NO |  |
| accident_date | date | YES | NULL |
| accident_time | time | YES | NULL |
| accident_gis_lat | varchar(50) | YES | NULL |
| accident_gis_long | varchar(50) | YES | NULL |
| er_accident_type_id | int(11) | YES | NULL |
| accident_freq_location_list_id | int(11) | YES | NULL |
| nearby_point_count | int(11) | YES | NULL |
| nearby_point_metre | int(11) | YES | NULL |

### accident_patient_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_patient_list_id | int(11) | NO |  |
| hn | varchar(9) | YES | NULL |
| accident_list_id | int(11) | YES | NULL |
| accident_vehicle_list_id | int(11) | YES | NULL |
| accident_person_type_id | int(11) | YES | NULL |

### accident_person_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_person_type_id | int(11) | NO |  |
| accident_person_type_name | varchar(200) | YES | NULL |
| export_code | varchar(2) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_place_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| name | varchar(200) | NO |  |

### accident_place_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_place_type_id | int(11) | NO |  |
| accident_place_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |
| export_code | varchar(10) | YES | NULL |

### accident_splint_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_splint_type_id | int(11) | NO |  |
| accident_splint_type_name | varchar(200) | YES | NULL |
| hos_guid | char(38) | YES | NULL |

### accident_transport_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_transport_type_id | int(11) | NO |  |
| accident_transport_type_name | varchar(150) | YES | NULL |
| hos_guid | varchar(38) | YES | NULL |
| export_code | varchar(2) | YES | NULL |

### accident_vehicle_list

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_vehicle_list_id | int(11) | NO |  |
| accident_list_id | int(11) | YES | NULL |
| accident_vehicle_type_id | int(11) | YES | NULL |
| vehicle_register_no | varchar(50) | YES | NULL |
| accident_transport_type_id | int(11) | YES | NULL |
| register_chwpart | char(2) | YES | NULL |

### accident_vehicle_picture

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_vehicle_picture_id | int(11) | NO |  |
| accident_vehicle_list_id | int(11) | YES | NULL |
| accident_vehicle_picture_blob | longblob | YES |  |

### accident_vehicle_type

| Column | Type | Nullable | Default |
|--------|------|----------|---------|
| accident_vehicle_type_id | int(11) | NO |  |
| accident_vehicle_type_name | varchar(200) | YES | NULL |

--------------------------------------------------------------------------------
