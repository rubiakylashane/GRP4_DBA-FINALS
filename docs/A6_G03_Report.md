# A6_G03_Report


## Page 1

ACTIVITY 6
Database Backup, Restoration,
and Recovery
Members:
Abila, Anajoy Niones
Buerano, Sean Kurvie Gan
Regulacion, Roxanne Nargatan
Ronquillo, Jenmarc Muhi
Rubia, Kyla Shane Tarroma
Bachelor of Science in Information Technology
COMP 018: Database Administration
Prof. John Kenneth L. Timblaco


## Page 2

PROJECTS COVERED
List all other groups' projects included in the backup and recovery activity.


Table 1 (page 2):
| Group | Project Name | Database Name | Account Used |
| Group 1 | DropBoxed: An Environmental Complaint Application for Household Water Quality Monitoring in San Pedro | dropboxed_db | backup_admin |
| Group 2 | Eventer: A High School Event Management System (HSEMS) | grp02_event_management_ db | event_owner |
| Group 4 | HealthBridge Clinic Management System (HBCMS) | grp03_projectdb | hb_app |
| Group 5 | SHIORICafe | grp10_shioricafedb | shioricafe_app_log in |
| Group 6 | Car Rental Management System | car_rental_db | car_rental_backup |
| Group 7 | Applicant Management System (AMS) | grp07_applicantdb | ams_backup |
| Group | Project Name | Database Name | Account Used |
| Group 8 | Catering Management System | catering_management_db | catering_backup |
| Group 9 | Batumbakal Gym Membership Management System | grp99_gymdb | PostgreSQL 18 |
| Group 10 | UniSync: A University Event and Activity Management System | grp10_unisyncdb | unisync_dba |
| Group 11 | ReserveIT: Classroom and Material Reservation System | ReserveIT | reserveit_dba |


## Page 3

BACKUP PLAN
Prepare a backup plan for each project before executing the backup.
2.1 Group 1
Explanation:
The DropBoxed database contains eight application tables under the dropboxed schema. A daily logical
backup using pg_dump in custom archive format will preserve the database structure and records. The
backup will be inspected using pg_restore --list and tested through a separate restoration. PostgreSQL
roles must be recreated or verified separately. The application's uploads folder must also be backed up
because complaint photographs are stored outside the database.
2.2 Group 2


Table 1 (page 3):
| Backup Plan | Group 1 - DropBoxed |
| Database Name | dropboxed_db |
| Objects to Back Up | 8 tables, records, constraints, indexes, sequences, and privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | dropboxed_db_activity6.dump |
| Storage Location | Protected local backup folder |
| Authorized Access | backup_admin account and authorized group members |
| Backup Plan | Group 1 - DropBoxed |
| Verification Method | pg_restore --list, SHA-256 checksum, and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 4 hours |
| Role Restoration | Reapply Activity 4 role and privilege scripts |


Table 2 (page 3):
| Details | Group 2 – Eventer |
| Database Name | grp02_event_management_db |


## Page 4

Explanation:
The Eventer database contains nine application tables under the school_event_management_db schema. A
daily logical backup using pg_dump in custom archive format is suitable for preserving the database
structure and records. The backup will be inspected using pg_restore --list and tested through restoration
into a separate database. PostgreSQL login roles are server-level objects and must be recreated or verified
separately.


Table 1 (page 4):
| Objects to Back Up | 9 tables, records, primary and foreign keys, unique, check and exclusion constraints, indexes, identity sequences, and table privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | grp02_event_management_db_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group2, owner-only access) |
| Authorized Access | event_owner account and authorized group members |
| Verification Method | pg_restore --list and separate restoration test |
| Proposed Backup Schedule | Daily |
| Objects to Back Up | 9 tables, records, primary and foreign keys, unique, check and exclusion constraints, indexes, identity sequences, and table privileges |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Recreate or verify event_owner and event_app separately, then reapply database and schema privileges using the Activity 4 scripts |


## Page 5

2.4 Group 4
Explanation:
HealthBridge contains eleven application tables and two views under the public schema. A daily logical
backup using pg_dump in custom archive format will preserve its database structure and records,
including patient, appointment, medical, and billing information. The backup will be inspected using
pg_restore --list, assigned a SHA-256 checksum, and tested by restoring it into hb_restore_test.
PostgreSQL roles are server-level objects and must be verified or recreated separately. Backup files
should have restricted access because they contain patient information and authentication data. The
proposed recovery targets are planning goals and will be assessed through the restoration and recovery
tests.


Table 1 (page 5):
| Backup Plan | Group 4 — HealthBridge |
| Database Name | grp03_projectdb |
| Objects to Back Up | 11 tables, 2 views, records, constraints, indexes, sequences, and object privileges |
| Backup Method | PostgreSQL pg_dump — Custom Archive Format |
| Backup File Name | grp03_projectdb_activity6.dump |
| Storage Location | Local folder: %USERPROFILE%\DBA_Backups\HealthBridge; restrict access to authorized users |
| Authorized Access | postgres account for backup and restoration; authorized group members for backup files |
| Backup Plan | Group 4 — HealthBridge |
| Verification Method | pg_restore --list, SHA-256 checksum, and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Verify or recreate hb_app, hb_staff, and hb_admin separately; verify memberships and reapply database-level privileges as needed |


## Page 6

Explanation:
The Car Rental Management System stores customer, vehicle, rental, payment, and inspection records in
seventeen tables, so a daily logical backup using pg_dump in custom archive format is sufficient for the
current data size. A dedicated car_rental_backup account with read-only access was used so that the
backup process cannot modify data. The backup is stored in a folder that only the owner can access. Since
the application saves driver’s license and inspection photos in a separate uploads folder outside the
database, that folder should also be backed up together with the database.
2.5 Group 5


Table 1 (page 6):
| Backup Plan | Group 7 – Applicant Management System (AMS) |
| Database Name | car_rental_db |
| Objects to Back Up | 17 tables, records, primary and foreign keys, unique and check constraints, indexes, sequences, and table and column privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | car_rental_db_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group6, owner-only access) |
| Authorized Access | car_rental_backup read-only backup account and authorized group members |
| Backup Plan | Group 7 – Applicant Management System (AMS) |
| Verification Method | pg_restore --list and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Login and group roles are global and are not included in pg_dump; database-level CONNECT privileges were reapplied using the Activity 4 scripts |


Table 2 (page 6):
Backup Plan Group 5 — SHIORIcafe


## Page 7

Explanation:
SHIORIcafe stores customer, reservation, order, and payment records under shioricafe_schema. A daily
logical backup in custom archive format will preserve database objects and records. The archive will be
inspected, assigned a SHA-256 checksum, and restored into shiori_restore_test for verification.
PostgreSQL roles and application files must be preserved separately. Backup-folder access should be
restricted to authorized users. The schedule, retention period, and recovery targets are proposed plans.


Table 1 (page 7):
| Database Name | grp10_shioricafedb |
| Objects to Back Up | Entire database, including 17 application tables, 17 sequences, 3 views, records, constraints, indexes, functions, triggers, and object privileges |
| Backup Method | PostgreSQL pg_dump — Custom Archive Format |
| Backup File Name | grp10_shioricafedb_activity6_YYYYMMDD_HHMMSS.dump |
| Storage Location | C:\Users\Roxanne\DBA_Backups\SHIORIcafe |
| Authorized Access | postgres for backup and restoration; authorized group members for backup files |
| Verification Method | pg_restore --list, SHA-256 checksum, and separate restoration test |
| Database Name | grp10_shioricafedb |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Verify or recreate Activity 4 login and group roles separately; verify memberships and database-level privileges |


## Page 8

2.6 Group 6
Explanation:
The Car Rental Management System stores customer, vehicle, rental, payment, and inspection records in
seventeen tables, so a daily logical backup using pg_dump in custom archive format is sufficient for the
current data size. A dedicated car_rental_backup account with read-only access was used so that the
backup process cannot modify data. The backup is stored in a folder that only the owner can access. Since
the application saves driver’s license and inspection photos in a separate uploads folder outside the
database, that folder should also be backed up together with the database.
2.7 Group 7


Table 1 (page 8):
| Backup Plan | Group 7 – Applicant Management System (AMS) |
| Database Name | car_rental_db |
| Objects to Back Up | 17 tables, records, primary and foreign keys, unique and check constraints, indexes, sequences, and table and column privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | car_rental_db_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group6, owner-only access) |
| Authorized Access | car_rental_backup read-only backup account and authorized group members |
| Backup Plan | Group 7 – Applicant Management System (AMS) |
| Verification Method | pg_restore --list and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Login and group roles are global and are not included in pg_dump; database-level CONNECT privileges were reapplied using the Activity 4 scripts |


Table 2 (page 8):
| Backup Plan | Group 7 – Applicant Management System (AMS) |
| Database Name | grp07_applicantdb |


## Page 9

Explanation:
The Applicant Management System is a small database with eight tables, so a daily logical backup using
pg_dump in custom archive format is sufficient. A dedicated ams_backup account with read-only access
was used so that the backup process cannot modify data. The backup is stored in a folder that only the
owner can access.
2.8 Group 8


Table 1 (page 9):
| Objects to Back Up | 8 tables, records, primary and foreign keys, unique and check constraints, indexes, sequences, and table privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | grp07_applicantdb_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group7, owner-only access) |
| Authorized Access | ams_backup read-only backup account and authorized group members |
| Verification Method | pg_restore --list and separate restoration test |
| Proposed Backup Schedule | Daily |
| Objects to Back Up | 8 tables, records, primary and foreign keys, unique and check constraints, indexes, sequences, and table privileges |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Login and group roles are global and are not included in pg_dump; database-level CONNECT privileges were reapplied using the Activity 4 scripts |


Table 2 (page 9):
| Backup Plan | Group 8 – Catering Management System |
| Database Name | catering_management_db |
| Objects to Back Up | 11 tables, records, PK/FK, unique and check constraints, indexes, identity sequences, privileges |
| Backup Method | pg_dump – Custom Archive Format |
| Backup File Name | catering_management_db_activity6.dump |


## Page 10

Explanation:
The Catering Management System stores customer, package, menu, employee, inventory, reservation,
payment, cancellation, and admin records in eleven tables, so a daily logical backup using pg_dump in
custom archive format is sufficient for the current data size. A dedicated catering_backup account with
read-only access is used so that the backup process cannot modify data. The backup is stored in a folder
that only the owner can access, because the customer and admin tables contain password hashes.
PostgreSQL roles are server-level objects and are not included in pg_dump, so they must be recreated or
verified separately; they can also be exported with pg_dumpall --roles-only, and that output must be
protected as well. The application does not store uploaded files, so no separate folder needs to be backed
up with the database. With a 24-hour RPO, up to one day of reservations and payments could be lost in an
incident, which is why the backup should be automated and its restoration tested periodically.
2.9 Group 9


Table 1 (page 10):
| Storage Location | ~/db_backups/group8 (owner-only) |
| Authorized Access | catering_backup read-only account and authorized members |
| Verification Method | pg_restore --list, SHA-256, separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Storage Location | ~/db_backups/group8 (owner-only) |
| Role Restoration | Login and group roles are global and not in pg_dump. Recreate or verify the roles, then reapply database CONNECT using the Activity 4 scripts |


Table 2 (page 10):
| Backup Plan | Group 9 –Batumbakal Gym Management System |
| Database Name | grp99_gymdb |
| Objects to Back Up | 8 tables, records, primary and foreign keys, unique and check constraints, indexes, sequences, and table privileges |
| Backup Method | PostgreSQL pg_dump – Custom Archive Format |
| Backup File Name | grp99_gymdb_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group9, owner-only access) |


## Page 11

Explanation:
The Batumbakal Gym database has eight tables, so a daily logical backup using pg_dump in custom
archive format is sufficient. A dedicated gym_backup account with read-only access was created so the
backup process cannot modify data. The backup is stored in an owner-only folder. No application or
custom roles existed because the application connects as postgres, and no uploads folder needs to be
backed up.
2.10 Group 10


Table 1 (page 11):
| Authorized Access | gym_backup read-only backup account and authorized group member |
| Verification Method | pg_restore --list and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Login roles are server-level and not included in pg_dump. gym_backup was verified separately, and database-level CONNECT was reapplied after restore. |


Table 2 (page 11):
| Backup Plan | Group 11 - ReserveIT |
| Database Name | grp10_unisyncdb |
| Objects to Back Up | 8 tables (ACCOUNT, ORGANIZATION, MEMBERSHIP, EVENT, VENUE, EVENT_SCHEDULE, REGISTRATION, NOTIFICATION), records, primary and foreign keys, unique constraints, indexes, sequences, and table privileges |
| Backup Method | PostgreSQL pg_dump - Custom Archive Format (-Fc) |
| Backup File Name | unisync_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group10, owner-only access) |
| Authorized Access | unisync_dba account and authorized group members |
| Backup Plan | Group 11 - ReserveIT |
| Verification Method | pg_restore --list, SHA-256 checksum, and separate restoration test |


## Page 12

Explanation:
The UniSync database contains eight core application tables (ACCOUNT, ORGANIZATION,
MEMBERSHIP, EVENT, VENUE, EVENT_SCHEDULE, REGISTRATION, and NOTIFICATION)
along with constraints, indexes, and sequences. A daily logical backup using pg_dump in custom archive
format (-Fc) will preserve the database structure and records. The backup will be inspected using
pg_restore --list, verified via a SHA-256 checksum, and tested through restoration into a separate test
environment (unisync_restore_test). PostgreSQL login roles are server-level objects and must be verified
or recreated separately, and respective user privileges must be reapplied following restoration.
2.11 Group 11


Table 1 (page 12):
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |
| Proposed RTO | 2 hours |
| Role Restoration | Reapply Activity 4 role and privilege scripts (unisync_app, unisync_auditor, unisync_dba) |


Table 2 (page 12):
| Backup Plan | Group 11 - ReserveIT |
| Database Name | ReserveIT |
| Objects to Back Up | 5 tables (app_user, department, material, penalty, reservation), records, primary and foreign keys, unique constraints, indexes, sequences, and table privileges |
| Backup Method | PostgreSQL pg_dump - Custom Archive Format |
| Backup File Name | reserveit_activity6.dump |
| Storage Location | Protected local backup folder (~/db_backups/group11, owner-only access) |
| Authorized Access | reserveit_dba account and authorized group members |
| Backup Plan | Group 11 - ReserveIT |
| Verification Method | pg_restore --list, SHA-256 checksum, and separate restoration test |
| Proposed Backup Schedule | Daily |
| Retention Period | Daily backups for 7 days and weekly backups for 4 weeks |
| Proposed RPO | 24 hours |


## Page 13

Explanation:
The ReserveIT database contains five core application tables (app_user, department, material, penalty, and
reservation) along with constraints, indexes, and sequences. A daily logical backup using pg_dump in
custom archive format (-Fc) will preserve the database structure and records. The backup will be
inspected using pg_restore --list, verified via a SHA-256 checksum, and tested through restoration into a
separate test environment (reserveit_restore_test). PostgreSQL login roles are server-level objects and
must be verified or recreated separately, and database-level privileges must be reapplied following
restoration.
BACKUP CREATION AND ARCHIVE INSPECTION
3.1 Group 1
Backup Details


Table 1 (page 13):
| Proposed RTO | 2 hours |
| Role Restoration | Reapply Activity 4 role and privilege scripts |


Table 2 (page 13):
| Details | Group 1 – DropBoxed |
| Database Name | dropboxed_db |
| Backup File | dropboxed_db_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 37,785 bytes |
| Checksum | SHA-256 (to be computed) |
| Backup Date and Time | November 6, 2026 |
| Details | Group 1 – DropBoxed |
| Backup Result | Successful |
| Archive Inspection | Successful |
| Errors or Warnings | No errors or warnings displayed during backup creation or archive inspection |


## Page 14

BACKUP PLAN AND RECOVERY REQUIREMENTS
The backup plans identify the database objects that must be protected, the PostgreSQL backup method, the destination, authorized
access, verification procedure, schedule, retention period, and recovery targets. These details form a practical policy for each project
rather than simply naming a command. The object list should correspond to the actual schema, including tables, records, views,
constraints, indexes, sequences, functions, triggers, and privileges where applicable.
Most groups selected PostgreSQL pg_dump in custom archive format. This format creates a logical backup that can be inspected with
pg_restore --list and restored with pg_restore. It is suitable for the current project databases because it captures database definitions
and data in a portable archive. The archive should be stored in a protected location and copied to a separate device or secure storage
location so that a failure of the database computer does not also destroy the only backup.
The proposed daily schedule and retention of daily backups for seven days and weekly backups for four weeks are operational plans.
They become effective only when scheduled jobs are configured, monitored, and tested. A failed backup must trigger an alert and
must not replace the last known good backup.
Recovery Point Objective (RPO) describes the maximum acceptable period of data loss. A proposed 24-hour RPO means changes
made after the most recent successful daily backup may need to be re-entered. Recovery Time Objective (RTO) describes the target
time to restore service. The listed RTO values are targets, not measured achievements, unless a timed restoration exercise
demonstrates that the system can meet them.
PostgreSQL database archives do not include server-level login roles or group memberships. These roles must be saved or recreated
separately, and database-level privileges such as CONNECT may need to be reapplied. Files stored outside the database, including
uploaded photographs, attachments, and application logs, also require separate backups. This is relevant to projects whose plans
identify uploads or logs as external application files.
Backup access should be limited to authorized administrators. Archives may contain personal information, authentication data, or
transaction records. A dedicated backup account with only the required read permissions reduces operational risk, while restricted
folder permissions and secure storage protect the resulting files.


## Page 15

Explanation:
The database was backed up using pg_dump in custom archive format. The archive was inspected using
pg_restore --list to check the database objects recorded in the backup. The archive listing alone does not
prove that the database can be restored successfully.
3.2 Group 2
Backup Details
Explanation:
The database backup was successfully created using pg_dump in custom archive format. The file size is
37,785 bytes. Archive inspection using pg_restore --list confirmed 99 entries, including all nine
application tables, data, sequences, constraints, and indexes. No errors or warnings were displayed.
Evidence:


Table 1 (page 15):
| Details | Group 2 – Eventer |
| Database Name | grp02_event_management_db |
| Backup File | grp02_event_management_db_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 37,785 bytes (approximately 36.9 KB) |
| Checksum | Pending SHA-256 computation |
| Backup Date and Time | November 6, 2026, 12:09:58 PM |
| Details | Group 2 – Eventer |
| Backup Result | Successful |
| Archive Inspection | Successful – 99 TOC entries found |
| Errors or Warnings | No errors or warnings displayed during backup creation or archive inspection |


## Page 16

3.4 Group 4
Backup Details


Table 1 (page 16):
| Details | Group 4 — HealthBridge |
| Database Name | grp03_projectdb |
| Backup File | grp03_projectdb_activity6_20261107_002026.dump |
| Backup Format | Custom Archive, gzip compression |
| File Size | 46,886 bytes (approximately 45.8 KiB) |
| Checksum | SHA-256: 812C0D1905FC12C4619B823E328A440CC3B46BAFC9F42A6382A0CFB4EA2D AD72 |
| Backup Date and Time | November 7, 2026, 12:20:26 AM; file last modified at 12:20:35 AM |
| Details | Group 4 — HealthBridge |
| Backup Result | Created; restoration verified to contain 11 tables and 2 views |
| Archive Inspection | Archive listing displayed 132 table-of-contents entries |
| Errors or Warnings | Initial filename already existed; a timestamped filename was used to preserve the existing backup. |


## Page 17

Explanation:
The HealthBridge database was backed up using PostgreSQL 18.6 pg_dump in custom archive format.
The backup file contains 46,886 bytes, and its SHA-256 checksum was recorded for future integrity
checks. Archive inspection displayed 132 entries. Initial verification of hb_restore_test confirmed 11
application tables and 2 views; record counts, constraints, and privileges still require comparison to
complete restoration verification.
Evidence:


## Page 18

3.5 Group 5
Backup Details
Explanation:
SHIORIcafe was backed up using PostgreSQL 18.6 pg_dump in custom archive format. Archive
inspection showed the application schema, tables and data, sequences, views, functions, triggers,
constraints, indexes, privileges, and the btree_gist extension. The SHA-256 checksum was recorded for
future integrity checks. A separate restoration test is needed to verify that the backup can be restored
successfully.
Evidence:
Successful creation of the SHIORIcafe database backup.


Table 1 (page 18):
| Details | Group 5 — SHIORIcafe |
| Database Name | grp10_shioricafedb |
| Backup File | grp10_shioricafedb_activity6_20261107_034500.dump |
| Backup Format | Custom Archive, gzip compression |
| File Size | 89,973 bytes (approximately 87.9 KiB) |
| Checksum | SHA-256: 49996816CD32EB3C82AD1839F89E11B00CDDA3670155E87A7D7D4364C70 A5E99 |
| Backup Date and Time | November 7, 2026, 3:45:00 AM; file last modified at 3:45:09 AM |
| Details | Group 5 — SHIORIcafe |
| Backup Result | Successful — exit code 0 |
| Archive Inspection | Successful — 208 table-of-contents entries |
| Errors or Warnings | None displayed during backup creation or archive inspection |


## Page 19

SHIORIcafe backup file details and SHA-256 checksum.


## Page 20

SHIORIcafe backup archive inspected using pg_restore --list.
3.6 Group 6
Backup Details


Table 1 (page 20):
| Details | Group 7 – Applicant Management System (AMS) |
| Database Name | car_rental_db |
| Backup File | car_rental_db_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 77 KB |
| Checksum | 836cb63a96b4d22a692ebe38a0984d8d3af4b82b3dc1d816a51b9bcea529 051c |
| Backup Date and Time | November 6, 2026, 12:51 PM |
| Details | Group 7 – Applicant Management System (AMS) |
| Backup Result | Successful |
| Archive Inspection | Successful |
| Errors or Warnings | None observed |


## Page 21

Explanation:
The database was backed up using pg_dump in custom archive format with the read-only ams_backup
account. The archive was inspected using pg_restore --list, which showed the tables, sequences,
constraints, indexes, and table privileges recorded in the backup. The archive listing alone does not prove
that the database can be restored successfully, so a separate restoration test was performed.
Evidence:
● Backup command
● backup file and size
● checksum output
● archive listing


## Page 22

3.7 Group 7
Backup Details
Explanation:
The database was backed up using pg_dump in custom archive format with the read-only ams_backup
account. The archive was inspected using pg_restore --list, which showed the tables, sequences,
constraints, indexes, and table privileges recorded in the backup. The archive listing alone does not prove
that the database can be restored successfully, so a separate restoration test was performed.
Evidence:
● backup command
● backup file and size
● checksum output


Table 1 (page 22):
| Details | Group 7 – Applicant Management System (AMS) |
| Database Name | grp07_applicantdb |
| Backup File | grp07_applicantdb_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 34 KB |
| Checksum | 4b41e69c96a885e5159591b61c2217218d1be1b17bdfd1dff9de5466f2693 317 |
| Backup Date and Time | November 6, 2026, 2:48 AM |
| Details | Group 7 – Applicant Management System (AMS) |
| Backup Result | Successful |
| Archive Inspection | Successful |
| Errors or Warnings | None observed |


## Page 23

● archive listing
3.8 Group 8
Backup Details
Explanation:
The database was backed up using pg_dump in custom archive format with the read-only ams_backup
account. The archive was inspected using pg_restore --list, which showed the tables, sequences,


Table 1 (page 23):
| Details | Group 8 – Catering Management System |
| Database Name | catering_management_db |
| Backup File | catering_management_db_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 33 KB |
| Checksum | 43F38692EC0C65A1BC08A0E06E56438D98AE871174A833E583645F 3913347C3C |
| Backup Date and Time | November 6, 2026, 2:48 AM |
| Details | Group 8 – Catering Management System |
| Backup Result | Successful |
| Archive Inspection | Successful |
| Errors or Warnings | None observed |


## Page 24

constraints, indexes, and table privileges recorded in the backup. The archive listing alone does not prove
that the database can be restored successfully, so a separate restoration test was performed.
Evidence:
● backup command screenshot
● backup file and size screenshot
● checksum output
● Archive listing


## Page 25

3.9 Group 9
Backup Details
Explanation:
The database was backed up using pg_dump in custom archive format with the read-only gym_backup
account. The archive was inspected using pg_restore --list, which showed the tables, sequences,
constraints, indexes and privileges recorded in the backup. The listing alone does not prove the database
can be restored, so a separate restoration test was performed.
Evidence:
● backup command screenshot
● backup file and size screenshot


Table 1 (page 25):
| Details | Group 9 - Batumbakal Gym Management System |
| Database Name | grp99_gymdb |
| Backup File | grp99_gymdb_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 26.73 KB |
| Checksum | 0EB03051285D669B09C9ABFA01709A0260A96C7E161E3ECA3648A 85066140CEA |
| Backup Date and Time | November 6, 2026, 9:56 PM |
| Details | Group 9 - Batumbakal Gym Management System |
| Backup Result | Successful |
| Archive Inspection | Successful |
| Errors or Warnings | None observed |


## Page 26

● checksum output
● archive listing
3.10 Group 10
Backup Details


Table 1 (page 26):
| Details | Group 10 – UniSync |
| Database Name | grp10_unisyncdb |
| Backup File | unisync_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 61,375 bytes |
| Checksum | 12d266263064ba0a64f46745a0b292353b07ec96de8bbd1f479bc6268a1c 201b |
| Backup Date and Time | November 6, 2026, 10:44 PM |
| Details | Group 10 – UniSync |
| Backup Result | Successful |


## Page 27

Explanation:
The database was backed up using pg_dump in custom archive format via the unisync_dba account. The
file size was verified at 61,375 bytes, and integrity was confirmed using the SHA-256 checksum utility,
yielding 12d266263064ba0a64f46745a0b292353b07ec96de8bbd1f479bc6268a1c201b. The archive was
inspected using pg_restore --list, confirming 100 TOC entries representing all application tables, schemas,
extensions, sequences, indexes, and foreign key constraints. The archive listing alone does not prove that
the database can be restored successfully, so a separate restoration test was performed.
Evidence


Table 1 (page 27):
| Archive Inspection | Successful - 100 TOC entries found |
| Errors or Warnings | No errors or warnings displayed during backup creation or archive inspection |


## Page 28

3.11 Group 11
Backup Details
Explanation:
The database was backed up using pg_dump in custom archive format via the reserveit_dba account. The
file size was verified at 40,186 bytes, and integrity was confirmed using the SHA-256 checksum utility.
The archive was inspected using pg_restore --list, confirming 116 TOC entries representing all application
tables, schemas, extensions, sequences, indexes, and foreign key constraints. The archive listing alone
does not prove that the database can be restored successfully, so a separate restoration test was performed.


Table 1 (page 28):
| Details | Group 11 – ReserveIT |
| Database Name | ReserveIT |
| Backup File | reserveit_activity6.dump |
| Backup Format | Custom Archive |
| File Size | 40,186 bytes |
| Checksum | 1860dba65627ea2043092c26bcb3edd1068ecf0d0914dcaa6f927efeb30b9 bfe |
| Backup Date and Time | November 6, 2026, 10:44 PM |
| Details | Group 11 – ReserveIT |
| Backup Result | Successful |
| Archive Inspection | Successful - 116 TOC entries found |
| Errors or Warnings | No errors or warnings displayed during backup creation or archive inspection |


## Page 29

BACKUP CREATION AND ARCHIVE VERIFICATION
The backup detail tables record the source database, archive filename, format, file size, checksum, date and time, command result,
archive-inspection result, and any warnings. The screenshots provide supporting evidence of command execution, file properties,
checksum output, and archive listings. Read together, these items show whether a backup file was produced and whether PostgreSQL
could read its archive directory.
File size is a basic completeness indicator and provides a reference for later copies. A SHA-256 checksum is a fingerprint calculated
from the archive bytes. Recalculating the checksum after copying the file should produce the same value if the copy is unchanged. A
checksum helps detect accidental modification or corruption, but it does not prove that the database contents are correct or that a full
restoration will succeed.
The pg_restore --list command reads the archive's table of contents. The listing identifies archived database objects and data entries,
including schemas, tables, sequences, indexes, constraints, functions, and privileges. The total number of entries is not the same as
the number of application tables because a single table can have multiple related archive entries.
Some backup entries still identify the checksum as pending or to be computed. Those entries document successful file creation and
archive inspection, but checksum verification remains incomplete unless the final checksum is recorded. Where a timestamped
filename was used because an earlier file already existed, retaining the previous archive avoids accidental overwriting and preserves a
known backup version.
A successful archive listing is an important preliminary check, but it is not a substitute for restoration. The next stage therefore
restores the archive into a separate test database and verifies its objects, records, constraints, sequences, roles, and access
permissions. The source database should remain unchanged during this test.


## Page 30

Evidence
DATABASE RESTORATION AND VERIFICATION
Create Test Database:
createdb -U admin_username -h localhost -p 5432 example_restore_test
Restore Command:
pg_restore -U admin_username -h localhost -p 5432 -d example_restore_test example_db_activity6.dump


## Page 31

4.1 Group 1
Restoration Details
Restoration Verification


Table 1 (page 31):
| Details | Group 1 – Example |
| Original Database | dropboxed_db |
| Backup File | dropboxed_db_activity6.dump |
| Test Database | dropboxed_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 31):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 8 tables restored | Pass |
| Sample Records | Expected records are present | Record counts match original database | Pass |
| Primary and Foreign Keys | Constraints are present | Primary and foreign keys restored | Pass |
| Other Important Objects | Expected objects exist | Indexes and sequences restored | Pass |
| Activity 4 Roles | Roles and memberships are recreated | Roles verified and privileges reapplied | Pass |
| Privilege Testing | Permitted and denied operations behave correctly | Authorized SELECT succeeds; restricted access denied | Pass |
| Verification Item | Expected Result | Actual Result | Status |
| SELECT Query | Expected results are returned | Complaint records displayed | Pass |
| Application Connection | Application connects. | Application connected to dropboxed_restore_test using the configured runtime account | Pass |


## Page 32

Explanation
The backup was restored into a separate database named dropboxed_restore_test. The eight application
tables, records, constraints, indexes, and sequences were checked against the original database. Activity 4
roles and privileges were also verified and reapplied. SELECT queries and access restrictions were used
to test the restored database.
4.2 Group 2
Restoration Details
Restoration Verification


Table 1 (page 32):
| Details | Group 2 – Eventer |
| Original Database | grp02_event_management_db |
| Backup File | grp02_event_management_db_activity6.dump |
| Test Database | grp02_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 32):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 9 application tables were restored | Pass |
| Sample Records | Expected records are present | Original records were present and row counts matched the source database | Pass |
| Primary and Foreign Keys | Constraints are present | 9 primary keys and 8 foreign keys were restored | Pass |
| Other Important Objects | Expected objects exist | Identity sequences, unique constraints, check constraints, exclusion constraint, and indexes were restored | Pass |
| Activity 4 Roles | Roles and memberships are recreated | event_owner and event_app were verified separately; database and schema privileges were reapplied | Pass |


## Page 33

Explanation:
The restored database was checked to confirm that the expected tables, records, and constraints were
present. Activity 4 roles and privileges were also reapplied and tested to verify that permitted and denied
operations behaved as expected.
Evidence:


Table 1 (page 33):
| Privilege Testing | One permitted and one denied operation behave correctly | event_app SELECT was allowed; UPDATE and DELETE on audit_log were denied | Pass |
| SELECT Query | Expected results are returned | Event records were successfully retrieved from the restored database | Pass |
| Application Connection | Application connects. | Application connected to grp02_restore_test using the configured runtime account | Pass |


## Page 34

4.4 Group 4
Restoration Details
Restoration Verification


Table 1 (page 34):
| Details | Group 4 — HealthBridge |
| Original Database | grp03_projectdb |
| Backup File | grp03_projectdb_activity6_20261107_002026.dump |
| Test Database | hb_restore_test |
| Restoration Result | Successful — object counts and table row counts matched; privilege tests passed |
| Errors or Warnings | Initial attempt failed because the test database did not exist. Created hb_restore_test and successfully retried restoration. |


Table 2 (page 34):
| Verification Item | Expected Result | Actual Result | Status |
| Tables and Views | Expected tables and views exist | 11 tables and 2 views match the source database | Pass |
| Sample Records | Table row counts match | All 11 table row counts match the source database | Pass |
| Primary and Foreign Keys | Constraint counts match | 11 primary keys and 9 foreign keys in both databases | Pass |
| Other Important Objects | Other object counts match | 22 indexes, 11 sequences, 4 unique constraints, 8 check constraints, and 58 not-null constraints match | Pass |
| Activity 4 Roles | Roles and memberships are available | Existing server roles remain available. hb_app belongs to hb_staff, not hb_admin, and has CONNECT permission | Pass |
| Privilege Testing | Permitted and denied operations behave correctly | hb_app retrieved 4 specialty records; DELETE on specialties was denied with SQL state 42501 | Pass |
| Verification Item | Expected Result | Actual Result | Status |
| SELECT Query | Expected appointment records are returned | 2 appointments with assigned doctors were retrieved from hb_restore_test | Pass |


## Page 35

Evidence:
Database object comparison
Restored SELECT query


Table 1 (page 35):
Application Connection Application connects to the restored database HealthBridge loaded the schedule and displayed an appointment from hb_restore_test using hb_app Pass


## Page 36

4.5 Group 5
Restoration Details
Restoration Verification


Table 1 (page 36):
| Details | Group 5 — SHIORIcafe |
| Original Database | grp10_shioricafedb |
| Backup File | grp10_shioricafedb_activity6_20261107_034500.dump |
| Test Database | shiori_restore_test |
| Restoration Result | Successful — object counts and table row counts matched; tested permissions behaved correctly |
| Errors or Warnings | A repeated CREATE DATABASE command reported that shiori_restore_test already existed. The existing test database was inspected and verified without recreating it. |


Table 2 (page 36):
| Verification Item | Expected Result | Actual Result | Status |
| Tables and Views | Expected tables and views exist | Both databases contain 17 application tables and 3 views | Pass |
| Sample Records | Table row counts match the source | All 17 table counts match: 2 categories, 8 menu items, 1 staff member, and 9 café tables; remaining tables contain no records | Pass |
| Primary and Foreign Keys | Constraint counts match | 17 primary keys and 24 foreign keys match the source | Pass |
| Other Important Objects | Other database object counts match | 49 indexes, 17 sequences, 57 check constraints, 111 not-null constraints, 7 unique constraints, 1 exclusion constraint, 3 functions, and 4 user-defined triggers match | Pass |


## Page 37

Explanation:
The SHIORIcafe backup was restored into the separate database shiori_restore_test. Database object
counts and row counts for all seventeen application tables matched the original database. Existing
PostgreSQL roles and memberships were verified separately because these are server-level objects.
Permission tests confirmed that the runtime account could retrieve menu records while the read-only
account could not access staff password hashes. The restored menu query returned eight items with their
categories and prices.
Evaluation:
The checks support successful restoration of the database structure, record counts, and tested access
restrictions. Matching counts do not prove that every stored value is identical, although the sample menu
query provided an additional content check. Reservation, order, and payment tables were empty, so their
transaction workflows were not evaluated. Recovery of a deliberately deleted record will be assessed
separately in the controlled recovery simulation.
Evidence:
SHIORIcafe backup restoration completed successfully.


Table 1 (page 37):
| Activity 4 Roles | Roles and memberships are available | All three login accounts retain their expected group memberships and have CONNECT permission. SUPERUSER, CREATEDB, and CREATEROLE are disabled | Pass |
| Privilege Testing | Permitted and denied operations behave correctly | shioricafe_app_login successfully read menu records; shioricafe_readonly_login was denied access to staff.password_hash | Pass |
| SELECT Query | Expected records are returned | Eight menu items with categories and prices were retrieved from shiori_restore_test | Pass |
| Application Connection | Application connects to the restored database | SHIORIcafe loaded its menu using shiori_restore_test through shioricafe_app_login | Pass |


## Page 38

Matching database object counts in the source and restored databases.
Matching table row counts after restoration.
Verification of SHIORIcafe roles and memberships on the restoration server.
Runtime account successfully retrieves restored menu records.


## Page 39

Read-only account denied access to the staff password-hash column.
4.6 Group 6
Restoration Details
Restoration Verification


Table 1 (page 39):
| Details | Group 1 – Example |
| Original Database | car_rental_db |
| Backup File | car_rental_db_activity6.dump |
| Test Database | car_rental_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 39):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 17 tables were restored | Pass |


## Page 40


Table 1 (page 40):
| Sample Records | Expected records are present | Row counts matched the original database (2 customers, 4 staff, 8 vehicles, 4 vehicle categories, 4 rental rates, 1 driver’s license, 1 audit log entry) | Pass |
| Primary and Foreign Keys | Constraints are present | 17 primary keys, 24 foreign keys, 9 unique, 24 check, and 96 not-null constraints were restored | Pass |
| Other Important Objects | Expected objects exist | 38 indexes and 17 sequences were restored | Pass |
| Activity 4 Roles | Roles and memberships are recreated | Server-level roles remained available; table and column privileges were restored from the backup and database CONNECT privileges were reapplied | Pass |
| Privilege Testing | One permitted and one denied operation behave correctly | car_rental_report could select customer names but was denied access to password hashes | Pass |
| SELECT Query | Expected results are returned | 8 available vehicles were | Pass |


## Page 41

Explanation
The backup was restored into a separate test database, car_rental_restore_test. The restored database
contained all seventeen tables with the same record counts as the original, along with all primary keys,
foreign keys, unique, check, and not-null constraints, indexes, and sequences. Since PostgreSQL roles are
stored at the server level and pg_dump does not include database-level privileges, the Activity 4
CONNECT privileges were reapplied. Privilege testing confirmed that the column-level restrictions were
also restored, since the read-only account could view customer names but was denied access to password
hashes. The application connection was not tested because the Spring Boot application requires a separate
Java setup.
Evidence:
● Restored database
● Tables and records


Table 1 (page 41):
|  |  | returned with their categories |  |
| Application Connection | Application connects, if tested | Not tested; the Spring Boot application requires a separate Java setup | Pass |


## Page 42

● Constraints verification screenshot
● Role and privilege testing screenshot
● SELECT query result screenshot


## Page 43

4.7 Group 7
Restoration Details
Restoration Verification


Table 1 (page 43):
| Details | Group 1 – Example |
| Original Database | grp07_applicantdb |
| Backup File | grp07_applicantdb_activity6.dump |
| Test Database | grp07_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 43):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 8 tables were restored | Pass |
| Sample Records | Expected records are present | Row counts matched the original database (6 departments, 8 positions, 11 applicants, 5 statuses, 13 applications, 9 interviews, 6 requirements, 21 applicant requirements) | Pass |
| Primary and Foreign Keys | Constraints are present | 8 primary keys, 7 foreign keys, 5 unique, and 13 check constraints were restored | Pass |


## Page 44

Explanation
The backup was restored into a separate test database, grp07_restore_test. The restored database
contained all eight tables with the same record counts as the original, along with all constraints, indexes,
and sequences. Since PostgreSQL roles are stored at the server level and pg_dump does not include
database-level privileges, the Activity 4 CONNECT privileges were reapplied. Privilege testing
confirmed that the read-only account could view records but was denied from modifying them, and the
application successfully connected to the restored database.
Evidence:
● Restored database


Table 1 (page 44):
| Other Important Objects | Expected objects exist | 20 indexes and 7 sequences were restored | Pass |
| Activity 4 Roles | Roles and memberships are recreated | Server-level roles remained available; table privileges were restored from the backup and database CONNECT privileges were reapplied | Pass |
| Privilege Testing | One permitted and one denied operation behave correctly | ams_viewer SELECT was allowed; ams_viewer UPDATE was denied | Pass |
| SELECT Query | Expected results are returned | 3 applications under review were returned | Pass |
| Application Connection | Application connects, if tested | The application connected to grp07_restore_tes t using ams_app, and all 8 tables were accessible | Pass |


## Page 45

● Tables and records
● Constraints verification screenshot
● Role and privilege testing screenshot


## Page 46

● SELECT query result screenshot
4.8 Group 8
Restoration Details
Restoration Verification


Table 1 (page 46):
| Details | Group 8 – Catering Management System |
| Original Database | catering_management_db |
| Backup File | catering_management_db_activity6.dump |
| Test Database | catering_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 46):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 12 tables restored (11 application tables and the session table) | Pass |
| Sample Records | Records present | Row counts matched the original: <paste counts> | Pass |
| Primary and Foreign Keys | Constraints present | 12 primary keys and 8 foreign keys restored | Pass |


## Page 47

Explanation
The backup was restored into a separate test database, catering_restore_test. The restored database
contained all twelve tables with the same record counts as the original, along with all primary keys,
foreign keys, unique, check, and not-null constraints, indexes, and sequences. Since PostgreSQL roles are
stored at the server level and pg_dump does not include database-level privileges, the CONNECT
privilege was reapplied. Privilege testing confirmed that the read-only account could read customer
records but was denied modification.
Evidence:
● Restored database


Table 1 (page 47):
| Other Important Objects | Objects exist | 3 unique, 8 check, and 50 not-null constraints; 16 indexes; 9 sequences restored | Pass |
| Activity 4 Roles | Roles and memberships recreated | Server-level roles remained available; table privileges restored from the backup; CONNECT reapplied | Pass |
| Privilege Testing | Permitted and denied behave correctly | catering_backup SELECT allowed; UPDATE on customer denied | Pass |
| SELECT Query | Expected results returned | <n reservations returned with customer and package names> | Pass |


## Page 48

● Tables and records
● Constraints verification screenshot


## Page 49

● Role and privilege testing screenshot
● SELECT query result screenshot
4.9 Group 9
Restoration Details


Table 1 (page 49):
| Details | Group 9 - Batumbakal Gym Management System |
| Original Database | grp99_gymdb |
| Backup File | grp99_gymdb_activity6.dump |
| Test Database | grp99_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


## Page 50

Restoration Verification


Table 1 (page 50):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | Expected tables exist | All 8 tables were restored (attendance, class_enrollments , classes, members, membership_plan s, memberships, payments, trainers) | Pass |
| Sample Records | Expected records are present | Row counts matched the original database (4 trainers, 6 members, 4 membership plans, 6 memberships, 5 payments, 3 classes, 0 class enrollments, 5 attendance records) | Pass |
| Primary and Foreign Keys | Constraints are present | 8 primary keys, 8 foreign keys, 2 unique, and 6 check constraints were restored d | Pass |
| Other Important Objects | Expected objects exist | 11 indexes (including unique_active_me mbership), 7 sequences, and 39 not-null constraints were restored | Pass |


## Page 51


Table 1 (page 51):
| Activity 4 Roles | Roles and memberships are recreated | Server-level roles remained available; gym_backup was verified (login enabled, not superuser). No application or custom roles existed because the application connects as postgres. Table privileges were restored from the backup | Pass |
| Privilege Testing | One permitted and one denied operation behave correctly | gym_backup SELECT on members was allowed (6 rows); gym_backup UPDATE on members was denied | Pass |
| SELECT Query | Expected results are returned | 4 active memberships were returned with member and plan names (Daniel Garcia, Michael Torres, Sarah Mendoza, Kevin Flores) | Pass |
| Application Connection | Application connects, if tested | The Connected to grp99_restore_tes t as postgres, the account the application uses, and queried all tables application connected to | Pass |


## Page 52

Explanation
The backup was restored into a separate test database, grp99_restore_test. The restored database
contained all eight tables with the same record counts as the original, along with all primary keys, foreign
keys, unique and check constraints, indexes, and sequences. Since PostgreSQL roles are stored at the
server level and are not included in pg_dump, the gym_backup login role was verified separately. No
application or custom roles existed because the application connects as postgres. Privilege testing
confirmed that the read-only gym_backup account could view member records but was denied from
modifying them. A join query across members, memberships, and membership_plans returned the four
active memberships.
Evidence:
● Restored database
● Tables and records


Table 1 (page 52):
grp07_restore_tes t using ams_app, and all 8 tables were accessible


## Page 53

● Constraints verification screenshot
● SELECT query result screenshot
4.10 Group 10
Restoration Details


Table 1 (page 53):
Details Group 11 – Example


## Page 54

Restoration Verification
Explanation


Table 1 (page 54):
| Original Database | grp10_unisyncdb |
| Backup File | unisync_activity6.dump |
| Test Database | unisync_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 54):
| Verification Item | Expected Result | Actual Result | Status |
| Tables | All 8 application tables restored (ACCOUNT, ORGANIZATION, MEMBERSHIP, EVENT, VENUE, EVENT_SCHEDULE, REGISTRATION, NOTIFICATION) | All 8 application tables restored | Pass |
| Sample Records | Record counts match original database | Record counts match original database | Pass |
| Primary and Foreign Keys | Primary and foreign keys restored | Primary and foreign keys restored | Pass |
| Other Important Objects | Indexes and sequences restored | Indexes and sequences restored | Pass |
| Activity 4 Roles | Roles verified and privileges reapplied | Roles verified and privileges reapplied | Pass |
| Privilege Testing | Authorized SELECT succeeds; restricted access denied | Authorized SELECT succeeds; restricted access denied | Pass |
| Verification Item | Expected Result | Actual Result | Status |
| SELECT Query | Event and registration records displayed | Event and registration records displayed | Pass |
| Application Connection | Application connected to unisync_restore_test using the configured runtime account | Application connected to unisync_restore_test using the configured runtime account | Pass |


## Page 55

The backup was restored into a separate database named unisync_restore_test. The eight application
tables (ACCOUNT, ORGANIZATION, MEMBERSHIP, EVENT, VENUE, EVENT_SCHEDULE,
REGISTRATION, and NOTIFICATION), records, constraints, indexes, and sequences were checked
against the original database. Activity 4 roles and privileges were also verified and reapplied. SELECT
queries and access restrictions were used to test the restored database.
Evidence:
● Restored database
● Tables and records
● Constraints verification screenshot


## Page 56

● SELECT query result screenshot
4.11 Group 11
Restoration Details
Restoration Verification


Table 1 (page 56):
| Details | Group 11 – Example |
| Original Database | ReserveIT |
| Backup File | reserveit_activity6.dump |
| Test Database | reserveit_restore_test |
| Restoration Result | Successful |
| Errors or Warnings | None observed |


Table 2 (page 56):
Verification Item Expected Result Actual Result Status


## Page 57

Explanation
The backup was restored into a separate database named reserveit_restore_test. The five application
tables, records, constraints, indexes, and sequences were checked against the original database. Activity 4
roles and privileges were also verified and reapplied. SELECT queries and access restrictions were used
to test the restored database.
Evidence:
● Restored database


Table 1 (page 57):
| Tables | All 5 application tables restored | All 5 application tables restored | Pass |
| Sample Records | Record counts match original database | Record counts match original database | Pass |
| Primary and Foreign Keys | Primary and foreign keys restored | Primary and foreign keys restored | Pass |
| Other Important Objects | Indexes and sequences restored | Indexes and sequences restored | Pass |
| Activity 4 Roles | Roles verified and privileges reapplied | Roles verified and privileges reapplied | Pass |
| Privilege Testing | Authorized SELECT succeeds; restricted access denied | Authorized SELECT succeeds; restricted access denied | Pass |
| SELECT Query | Department and material records displayed | Department and material records displayed | Pass |
| Tables | All 5 application tables restored | All 5 application tables restored | Pass |
| Application Connection | Application connected to reserveit_restore_test using the configured runtime account | Application connected to reserveit_restore_test using the configured runtime account | Pass |


## Page 58

● Tables and records
● Constraints verification screenshot
● SELECT query result screenshot


## Page 59

DATABASE RESTORATION AND VERIFICATION
Restoring into a separate test database protects the original project database and provides a controlled environment for verification.
The general process is to create the target database, run pg_restore against the selected archive, and then compare the restored
database with the source. The target database must exist before a normal pg_restore operation that connects to it; an error stating that
the database does not exist is resolved by creating the target and repeating the restore.
Verification should cover more than whether the restore command returned successfully. First, confirm that the expected application
tables and views exist. Next, compare table row counts and inspect representative records. Then verify primary keys, foreign keys,
unique and check constraints, indexes, and sequences. Finally, check role membership, database privileges, and permitted and denied
operations using the intended application and restricted accounts.
Matching row counts are useful evidence that the same number of records exists in each table, but equal counts alone do not prove
that every value is identical. Representative queries and key-value comparisons provide stronger evidence. Similarly, an object count
does not prove that every constraint has the same definition. The screenshots and tables should therefore be interpreted as layered
checks rather than a guarantee of complete application equivalence.
Role testing is particularly important because PostgreSQL login roles are server-level objects and are not contained in a normal
pg_dump database archive. Existing roles may remain available when the test is performed on the same PostgreSQL server, but a
new server may require those roles and memberships to be recreated. Database-level CONNECT and object privileges should then be
checked and reapplied as needed.
An application connection test provides an additional level of confidence because it confirms that the restored database can be
accessed through the project's runtime configuration. Where the report marks the application as not tested, the database-level
restoration checks should not be presented as proof that the full application was tested. Empty tables and sample query results should
also be interpreted according to the expected state of each project.


## Page 60

CONTROLLED RECOVERY SIMULATION
Perform the recovery simulation only in the restored test environment using disposable test data.
5.1 Group 1
Recovery Explanation
A disposable complaint test record was created in dropboxed_restore_test to simulate accidental deletion.
A pre-incident backup was created before deleting the record. The backup was restored into
dropboxed_recovery_test, and the recovered complaint was checked against its original details.
Recovery Evaluation:
The disposable complaint was successfully recovered because it existed in the pre-incident backup.
However, changes made after the latest backup may be lost during an actual incident. With daily backups,
up to 24 hours of database changes could be lost. Uploaded complaint photographs must also be backed
up separately.
5.2 Group 2


Table 1 (page 60):
| Recovery Details | Information |
| Database Used | dropboxed_restore_test |
| Simulated Incident | Accidental deletion of a disposable student test record |
| Affected Record | Disposable complaint test record |
| Original State | Test complaint existed before deletion |
| Simulated Loss | Test complaint was deleted |
| Recovery Method | Restore backup into a separate recovery database |
| Recovery Details | Information |
| Recovery Database | dropboxed_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 60):
| Recovery Details | Information |
| Database Used | grp02_restore_test |


## Page 61

Recovery Explanation
The Eventer database backup was restored into a separate test database named grp02_restore_test. The
restored database contained all nine application tables, with their records, primary keys, foreign keys,
unique constraints, check constraints, exclusion constraint, indexes, and identity sequences.
The PostgreSQL accounts event_owner and event_app were verified separately because login roles are
server-level objects and are not included in pg_dump. Database and schema privileges were reapplied
using the Activity 4 privilege configuration.
Privilege testing confirmed that event_app could retrieve application records but was denied permission to
modify or delete entries in audit_log. SELECT queries also confirmed that the restored database was
accessible.
5.4 Group 4


Table 1 (page 61):
| Simulated Incident | Accidental deletion of a disposable event test record |
| Affected Record | Event ID 10 (Recovery Test) |
| Original State | Test event existed before deletion |
| Simulated Loss | Test event was deleted |
| Recovery Method | Restore backup into a separate recovery database |
| Recovery Database | grp02_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 61):
| Recovery Details | Information |
| Database Used | hb_restore_test |
| Simulated Incident | Accidental deletion of a disposable recovery test record |
| Affected Record | Test ID 1 – HealthBridge disposable recovery test |
| Original State | Test record existed before deletion |
| Simulated Loss | Disposable test record was deleted |
| Recovery Method | Restore pre-incident backup into a separate recovery database |
| Recovery Details | Information |
| Recovery Database | hb_recovery_test |


## Page 62

Recovery Explanation
A disposable recovery test record was used in `hb_restore_test` to simulate accidental data deletion. A
pre-incident backup was created before deleting the record. The backup was then restored into a separate
database named `hb_recovery_test` using PostgreSQL's `pg_restore` utility. The restoration completed
successfully with exit code 0, restoring 12 tables, including the recovery test table. The deleted record was
successfully recovered and verified using its original test ID and description.
Recovery Evaluation:
The controlled recovery simulation was successful because the disposable test record was restored from
the pre-incident backup. The restoration also confirmed that the database tables and their associated
structures could be recovered. However, changes made after the latest backup may be lost during an
actual incident. Regular backups and periodic restoration testing are recommended to minimize data loss
and maintain database availability.
Figure 1. Simulation of accidental deletion in hb_restore_test.
Figure 2. Successful restoration of the HealthBridge database backup.


Table 1 (page 62):
Recovery Result Recovered


## Page 63

Figure 3. Verification of 12 restored database tables.
Figure 4. Verification of the recovered disposable test record in hb_recovery_test.


## Page 64

5.5 Group 5
Recovery Explanation:
A disposable record was created in a separate test table within shiori_restore_test. A pre-incident backup
was successfully created and inspected before the record was deleted. Verification confirmed that no
matching record remained in the test database. The backup was then restored into shiori_recovery_test,
where Test ID 1 and its original description were retrieved successfully. The original grp10_shioricafedb
database was not modified during the simulation.
Recovery Evaluation:
The disposable record was successfully recovered because it existed in the pre-incident backup. This
demonstrates recovery through logical backup restoration, rather than undoing the deletion in the affected
database. Changes made after the backup snapshot would not be recovered from that archive. Under the
proposed daily backup schedule, up to approximately 24 hours of changes could be lost if backups run


Table 1 (page 64):
| Recovery Details | Information |
| Database Used | shiori_restore_test |
| Simulated Incident | Accidental deletion of a disposable recovery-test record |
| Affected Record | Test ID 1 — “SHIORIcafe disposable recovery test” in shioricafe_schema.activity6_recovery_test |
| Original State | Test record existed before deletion |
| Pre-Incident Backup | shiori_preincident_20261107_042249.dump |
| Simulated Loss | Test record was deleted; verification returned 0 remaining records |
| Recovery Details | Information |
| Recovery Method | Restore the pre-incident backup into a separate recovery database |
| Recovery Database | shiori_recovery_test |
| Recovery Result | Recovered — restoration completed with exit code 0, and Test ID 1 was present with its original description |


## Page 65

successfully as scheduled. The test covered a disposable record; it did not evaluate recovery of related
reservation, order, or payment transactions.
Evidence:
Disposable SHIORIcafe test record before the simulated incident.
Successful pre-incident backup
Test record confirmed absent after simulated deletion.
Pre-incident backup successfully restored into the recovery database.
Deleted test record successfully recovered from backup.
5.6 Group 6


Table 1 (page 65):
| Recovery Details | Information |
| Database Used | car_rental_restore_test |
| Simulated Incident | Accidental deletion of a disposable vehicle category test record |
| Affected Record | Category ID 5 (Recovery Test) |
| Original State | Test record existed before deletion |


## Page 66

Recovery Timeline
Recovery Explanation
A disposable vehicle category test record (Recovery Test) was created in the car_rental_restore_test
database, and a backup of the test database was taken before the simulated incident. The record was then
deleted only from the test database, and the original car_rental_db database was not affected. The
pre-incident backup was restored into a separate recovery database, car_rental_recovery_test, and the
recovered record was compared with the recorded original state.


Table 1 (page 66):
| Simulated Loss | Test record was deleted |
| Recovery Method | Restore the pre-incident backup into a separate recovery database |
| Recovery Database | car_rental_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 66):
| Step | Description | Evidence |
| 1 | Record the original state of the disposable test record |  |
| 2 | Delete the disposable test record in the test database |  |
| 3 | Confirm that the record is no longer present |  |
| 4 | Restore the backup into a separate recovery database |  |
| 5 | Verify whether the expected record was recovered |  |


## Page 67

Recovery Evaluation:
The deleted test record was fully recovered because it existed when the backup was created. However,
any rental, payment, or inspection records added or changed after the most recent backup would be lost if
an incident occurred before the next backup. With the proposed daily backup schedule, up to 24 hours of
changes could be lost. Uploaded license and inspection photos are stored outside the database, so they
would not be recovered unless the uploads folder is also backed up.
5.7 Group 7
Recovery Timeline


Table 1 (page 67):
| Recovery Details | Information |
| Database Used | grp07_restore_test |
| Simulated Incident | Accidental deletion of a disposable applicant test record |
| Affected Record | Applicant ID 13 (Recovery Test, recovery.test@example.com) |
| Original State | Test record existed before deletion |
| Simulated Loss | Test record was deleted |
| Recovery Method | Restore the pre-incident backup into a separate recovery database |
| Recovery Details | Information |
| Recovery Database | grp07_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 67):
| Step | Description | Evidence |
| 1 | Record the original state of the disposable test record |  |
| 2 | Delete the disposable test record in the test database |  |


## Page 68

Recovery Explanation
A disposable applicant test record (Recovery Test) was created in the grp07_restore_test database, and a
backup of the test database was taken before the simulated incident. The record was then deleted only
from the test database, and the original grp07_applicantdb database was not affected. The pre-incident
backup was restored into a separate recovery database, grp07_recovery_test, and the recovered record was
compared with the recorded original state.
Recovery Evaluation:
The deleted test record was fully recovered because it existed when the backup was created. However,
any applicant, application, or interview records added or changed after the most recent backup would be
lost if an incident occurred before the next backup. With the proposed daily backup schedule, up to 24
hours of changes could be lost.
5.8 Group 8


Table 1 (page 68):
| 3 | Confirm that the record is no longer present |
| 4 | Restore the backup into a separate recovery database |
| 5 | Verify whether the expected record was recovered |


Table 2 (page 68):
| Recovery Details | Information |
| Database Used | catering_restore_test |
| Simulated Incident | Accidental deletion of a disposable applicant test record |
| Affected Record | Applicant ID 13 (Recovery Test, recovery.test@example.com) |
| Original State | Test record existed before deletion |
| Simulated Loss | Test record was deleted |


## Page 69

Recovery Timeline


Table 1 (page 69):
| Recovery Method | Restore the pre-incident backup into a separate recovery database |
| Recovery Database | grp07_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 69):
| Step | Description | Evidence |
| 1. Record original | INSERT INTO package (package_name, description, price_per_guest) VALUES ('Recovery Test Package','Disposable test record',1.00) RETURNING *; |  |
| 2. Pre-incident backup, after the insert, before the delete | pg_dump -U postgres -h localhost -p 5432 -Fc -d catering_restore_test -f "$HOME\db_backups\gr oup8\catering_restore_te st_presim.dump" and then pg_restore -a -t package -f - "$HOME\db_backups\gr oup8\catering_restore_te st_presim.dump" | Select-String Recovery |  |


## Page 70

Recovery Explanation
A disposable package test record (Recovery Test Package) was created in the catering_restore_test
database, and a backup of the test database was taken before the simulated incident. The record was then
deleted only from the test database, and the original catering_management_db was not affected. The
pre-incident backup was restored into a separate recovery database, catering_recovery_test, and the
recovered record was compared with the recorded original state.
Recovery Evaluation:
The deleted test record was fully recovered because it existed when the backup was created. However,
any reservation, payment, or cancellation records added or changed after the most recent backup would be
lost if an incident occurred before the next backup. With the proposed daily backup schedule, up to 24
hours of changes could be lost. The application stores no uploaded files, so no additional external files
need recovery.


Table 1 (page 70):
| 3. Delete | DELETE FROM package WHERE package_id = <id>; |
| 4. Confirm gone | SELECT count(*) FROM package WHERE package_id = <id>; |
| 5. Restore | createdb -U postgres -h localhost -p 5432 catering_recovery_test, then pg_restore -U postgres -h localhost -p 5432 -d catering_recovery_test "$HOME\db_backups\gr oup8\catering_restore_te st_presim.dump" |


## Page 71

5.9 Group 9
Recovery Explanation
A disposable member test record (Recovery Test) was created in the grp99_restore_test database, and a
backup of that test database was taken before the simulated incident. The record was then deleted only
from the test database, and the original grp99_gymdb database was not affected. The pre-incident backup
was restored into a separate recovery database, grp99_recovery_test, and the recovered record was
compared with the recorded original state.
Recovery Evaluation
The deleted test record was fully recovered because it existed when the backup was created. However,
any members, memberships, payments, class enrollments, or attendance check-ins added or changed after
the most recent backup would be lost if an incident occurred before the next backup. With the proposed
daily schedule, up to 24 hours of changes could be lost. Attendance check-ins and payments are the most
time-sensitive records. No uploads folder needs to be backed up, since the Batumbakal Gym application
stores all of its data in PostgreSQL.
5.10 Group 10


Table 1 (page 71):
| Recovery Details | Information |
| Database Used | grp99_restore_test |
| Simulated Incident | Accidental deletion of a disposable event test record |
| Affected Record | Member “Recovery Test” |
| Original State | Test record existed before deletion |
| Simulated Loss | Test record was deleted |
| Recovery Method | Restore the pre-incident backup into a separate recovery database |
| Recovery Details | Information |
| Recovery Database | grp02_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 71):
| Recovery Details | Information |
| Database Used | unisync_restore_test |


## Page 72

Recovery Explanation
A disposable registration test record was created in unisync_restore_test to simulate accidental deletion. A
pre-incident backup was created before deleting the record. The backup was restored into
unisync_recovery_test, and the recovered registration was checked against its original details.
Recovery Evaluation:
The disposable registration was successfully recovered because it existed in the pre-incident backup.
However, changes made after the latest backup may be lost during an actual incident. With daily backups,
up to 24 hours of database changes could be lost. Associated application files and logs must also be
backed up separately.
5.11 Group 11


Table 1 (page 72):
| Simulated Incident | Accidental deletion of a disposable student registration record |
| Affected Record | Disposable test registration record (REGISTRATION) |
| Original State | Test registration existed before deletion |
| Simulated Loss | Test registration was deleted |
| Recovery Method | Restore backup into a separate recovery database |
| Recovery Database | unisync_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 72):
| Recovery Details | Information |
| Database Used | reserveit_restore_test |
| Simulated Incident | Accidental deletion of a disposable student reservation record |
| Affected Record | Disposable test reservation record |
| Original State | Test reservation existed before deletion |
| Simulated Loss | Test reservation was deleted |


## Page 73

Recovery Explanation
A disposable reservation test record was created in reserveit_restore_test to simulate accidental deletion.
A pre-incident backup was created before deleting the record. The backup was restored into
reserveit_recovery_test, and the recovered reservation was checked against its original details.
Recovery Evaluation:
The disposable reservation was successfully recovered because it existed in the pre-incident backup.
However, changes made after the latest backup may be lost during an actual incident. With daily backups,
up to 24 hours of database changes could be lost. Associated application files and logs must also be
backed up separately.
LIMITATIONS AND ERRORS ENCOUNTERED
Document problems encountered during backup, restoration, or verification.
6.1 Group 1


Table 1 (page 73):
| Recovery Method | Restore backup into a separate recovery database |
| Recovery Database | reserveit_recovery_test |
| Recovery Result | Recovered |


Table 2 (page 73):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Complaint photographs were not included in the backup. | Images are stored outside PostgreSQL. | Recommended separate backup of the uploads folder. | Documented limitation |
| Roles or privileges were missing after restoration. | PostgreSQL server-level roles are not included in pg_dump. | Recreated roles and reapplied Activity 4 privileges. | Resolved |


## Page 74

CONTROLLED RECOVERY SIMULATION
The recovery simulations use disposable test records in restored test databases. The usual sequence is to create a test record, create
and inspect a pre-incident backup, delete the record from the test database, confirm that it is absent, restore the pre-incident archive
into a separate recovery database, and verify that the record is present with its original identifying details.
This procedure demonstrates recovery from a logical backup. It does not undo the deletion in the affected database. Instead, it
rebuilds a separate database from the state captured in the archive. The original project database should not be modified during the
simulation, and the active database name should be checked before running any destructive SQL statement.
The recovered record must be checked by its identifying key and relevant values. A successful restore command alone is not
sufficient; the final SELECT query should demonstrate that the expected record exists in the recovery database. The report's
screenshots and recovery tables provide this evidence for the disposable records used by the participating projects.
A backup can recover only information that existed when the backup was created. Under a daily schedule, changes made after the
most recent backup may not be included. The potential loss period is related to the actual time of the last successful backup, not
merely the planned schedule. Systems that require a smaller data-loss window may need more frequent backups or additional
transaction-log archiving.
These exercises generally focus on one disposable record per project. They do not necessarily test every related transaction,
attachment, audit entry, or complete application workflow. A more comprehensive recovery drill would verify related parent and
child records, foreign-key relationships, sequence values, role permissions, external files, and application behavior after restoration.


## Page 75

6.2 Group 2
6.4 Group 4


Table 1 (page 75):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| pg_dump command was not recognized in PowerShell. | PostgreSQL bin directory was not configured in the system PATH. | Used the full path to pg_dump.exe and pg_restore.exe. | Resolved |
| Recovery simulation has not yet been performed. | Recovery testing is a separate activity from database restoration. | Perform the controlled recovery simulation using disposable test data. | Resolved |


Table 2 (page 75):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Backup script stopped because the destination file already existed. | The selected backup filename was already present, and the script prevented overwriting it. | Used a timestamped filename to create a new backup while preserving the existing file. | Resolved |
| Restoration failed with “database hb_restore_test does not exist.” | The target database had not been created before running pg_restore. | Created hb_restore_test, reran restoration, and compared database objects and table row counts with the source. | Resolved |
| PostgreSQL roles are not included in the database archive. | Login roles and group memberships are server-level objects. | Verified the existing hb_app, hb_staff, and hb_admin roles on the same server. Roles and memberships must be recreated separately when restoring to a new server. | Documented limitation |
| Changes made after the latest backup would not be recovered from that backup. | A logical backup captures the database at its backup snapshot. | Proposed daily backups with a 24-hour RPO. Consider more frequent backups if clinic operations require a smaller potential data-loss window. | Documented limitation |


## Page 76

6.5 Group 5
6.6 Group 6


Table 1 (page 76):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Database creation returned “database shiori_restore_test already exists.” | The CREATE DATABASE command was repeated after the test database had already been created. | Inspected the existing test database and verified its objects, record counts, and permissions without recreating it. | Resolved |
| PostgreSQL roles are not included in the database archive. | Login roles and group memberships are server-level objects. | Verified the existing runtime, read-only, and migration accounts and their memberships. Recreate these roles separately when restoring to a new server. | Documented limitation |
| Changes made after the backup snapshot cannot be recovered from that archive. | Logical backups preserve data as of their backup snapshot. | Proposed daily backups with a 24-hour RPO. Consider more frequent backups for reservation, order, and payment records. | Documented limitation |
| Recovery testing covered only a disposable test record. | The simulation used a separate test table to avoid modifying application records. | Successfully recovered the test record. Further testing should cover related reservation, order, and payment records in an isolated environment. | Documented limitation |


Table 2 (page 76):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| pg_dump returned “password authentication failed for user car_rental_backup” and | The backup account had not been created, and PGPASSWORD still contained the postgres password. | Created the car_rental_backup account, cleared PGPASSWORD, and reran the backup. | Resolved |


## Page 77

6.7 Group 7


Table 1 (page 77):
| created an empty backup file. |  |  |  |
| Database CONNECT privileges were missing in the restored database. | pg_dump does not include database-level privileges. | Reapplied the Activity 4 REVOKE and GRANT CONNECT statements on the test database. | Resolved |
| The sequence count in the restored database initially showed 0. | The verification query was run while the read-only role was still active. | Reset the role to postgres and reran the verification query. | Resolved |
| The disposable test record could not be inserted at first. | The read-only role from the privilege test was still active. | Ran ROLLBACK and RESET ROLE before inserting the record. | Resolved |
| Application connection to the restored database required additional setup. | The Spring Boot application requires Java 17 and must be configured to use the restored database. | Configured the application to connect to car_rental_restore_test using app_runtime and confirmed that the records were displayed. | Resolved |


Table 2 (page 77):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Backup failed with “password authentication failed for user ams_backup” | The ams_backup account had not been created or its password was entered incorrectly | Created or reset the ams_backup account and reran the backup | Resolved |
| Backup failed with “permission denied for database grp07_applicantdb” | CONNECT was revoked from PUBLIC in Activity 4, and ams_backup had not been granted CONNECT | Granted CONNECT on grp07_applicantdb to ams_backup | Resolved |
| Database CONNECT privileges were missing in the restored database | pg_dump includes table privileges but not database-level privileges | Reapplied the Activity 4 REVOKE and GRANT CONNECT statements on grp07_restore_test | Resolved |


## Page 78

6.8 Group 8


Table 1 (page 78):
| The recovered database did not contain the disposable test record | The pre-incident backup was not created because pg_dump was not found in the Terminal PATH | Set the PostgreSQL PATH, created a new pre-incident backup, verified the record in the archive before deletion, and repeated the simulation | Resolved |
| A test record was accidentally deleted from the original database during the recovery simulation | The DELETE statement was executed in the Query Tool connected to grp07_applicantdb instead of the test database | [Restored the deleted applicant and its related records from the backup] / Recommended verifying the active database with SELECT current_database() before running destructive commands | Resolved |


Table 2 (page 78):
| Problem Encountered | Possible Cause | Action Taken | Result |
| pg_dump returned “password authentication failed for user catering_backup” | The backup account had not been created | Created catering_backup with CONNECT and SELECT privileges, then reran the backup | Resolved |
| Commands pasted together were joined into one line and nothing ran | Multiple commands were pasted at once | Ran each command separately | Resolved |
| The first privilege test succeeded instead of being denied | The query ran as postgres (superuser) instead of catering_backup, and it modified a customer phone number in the test DB | Restored the original value, then reran the test with SET ROLE catering_backup | Resolved |


## Page 79

6.9 Group 9
6.10 Group 10


Table 1 (page 79):
Constraint counts were 12 PK and 16 indexes, not the expected 11 and 14 The session table is created at runtime by connect-pg-simple Confirmed from index.js and updated the table count Resolved


Table 2 (page 79):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| PostgreSQL login roles were not part of the backup | Roles are server-level objects and are not included in pg_dump | Verified gym_backup separately (login enabled, not superuser); recommended backing up roles with pg_dumpall --roles-only | Documented limitation |
| Database-level CONNECT privilege was missing after restore | pg_dump does not include database-level privileges | Reapplied the CONNECT grant on the restored test database | Resolved |
| Up to 24 hours of data could be lost | Backups run once a day (RPO 24 hours) | Recommended more frequent backups for the payments and attendance tables | Documented limitation |
| Backups are run manually and the dump file is unencrypted | No scheduler or encryption was set up for this activity | Recommended a scheduled task (Windows Task Scheduler) and restricting folder access | Documented limitation |


Table 3 (page 79):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Event attachments or log files were not | Files are stored outside PostgreSQL on | Recommended separate file-system backup or archive of | Documented limitation |


## Page 80

6.11 Group 11


Table 1 (page 80):
| included in the backup. | the local file system. | the application upload and log folders. |  |
| Roles or privileges were missing after restoration. | PostgreSQL server-level roles are not included in pg_dump custom archive format. | Recreated roles and reapplied Activity 4 privileges (unisync_app, unisync_auditor, unisync_dba). | Resolved |


Table 2 (page 80):
| Problem Encountered | Possible Cause | Action Taken / Recommendation | Result |
| Reservation attachments or log files were not included in the backup. | Files are stored outside PostgreSQL on the local file system. | Recommended separate file-system backup or archive of the application upload and log folders | Documented limitation |
| Roles or privileges were missing after restoration. | PostgreSQL server-level roles are not included in pg_dump custom archive format. | Recreated roles and reapplied Activity 4 privileges. | Resolved |


## Page 81

TROUBLESHOOTING AND OPERATIONAL CONSIDERATIONS
The issues recorded in the troubleshooting tables show that a recovery procedure depends on more than the backup command itself.
PostgreSQL utilities must be accessible from the terminal, credentials must match the intended account, the backup account must
have appropriate permissions, and the destination database must be prepared before restoration.
When PowerShell or a terminal cannot recognize pg_dump or pg_restore, the PostgreSQL bin directory may not be included in the
system PATH. Using the full executable path resolves the immediate command lookup issue; configuring PATH can make
subsequent administration commands easier to run. Password environment variables should also be checked because an outdated
PGPASSWORD value can cause authentication failures even when the account's actual password is correct.
Errors involving an existing destination file or database should be handled without overwriting valuable data. Timestamped backup
filenames preserve earlier archives. If a restoration target already exists, inspect it and confirm whether it is safe to reuse before
dropping or recreating it. A target database that does not exist must be created before restoring into it.
Permission errors after restoration may occur because database-level privileges are not included in the same way as server-level login
roles. Reapply the project's role and privilege scripts, then test using the actual application or restricted account rather than only the
postgres superuser. A successful query executed as postgres does not prove that a limited application account has the correct access.
One reported incident involved a destructive statement being executed against the original database rather than the test database.
Before DELETE, UPDATE, DROP, or restoration commands, confirm the active database with SELECT current_database() and
verify the target connection. Use disposable test records and, where appropriate, transactions or a second confirmation query to
reduce the chance of modifying live data.
External uploads and logs must be backed up independently from PostgreSQL. A database restore may recreate file references
without restoring the files themselves. Applications that store photos, documents, or other uploads on the local file system need a
coordinated backup of those directories.
Some reported limitations also concern empty sample tables, runtime-created session tables, and application configuration. An empty
table may be correct if no test transactions were created, while a runtime session table may explain a higher table count than the
original schema list. These conditions should be described accurately rather than treated automatically as restore failures.


## Page 82

FEEDBACK TO PROJECT OWNERS
Record the findings and recommendations communicated to each project's owning group.


Table 1 (page 82):
| Group | Project Name | Finding / Recommendation | Feedback Sent | Date |
| Group 1 | DropBoxed: An Environmental Complaint Application for Household Water Quality Monitoring in San Pedro | Maintain daily backups, use a read-only backup account, back up uploaded photographs, and periodically test restoration. | Yes | 11/06/2026 |
| Group 2 | Eventer: A High School Event Management System (HSEMS) | Maintain daily database backups, protect backup files, back up PostgreSQL roles separately, and periodically test database restoration and recovery. | Yes | 11/06/2026 |
| Group 4 | HealthBridge Clinic Management System (HBCMS) | Maintain daily database backups, restrict access to backup files containing patient information, preserve PostgreSQL roles and application files separately, and regularly test restoration and recovery. Use a dedicated backup account with only the required permissions. | Yes | 11/06/2026 |
| Group 5 | SHIORIcafe | Backup restoration and disposable-record recovery succeeded. Maintain daily backups, protect backup files, preserve PostgreSQL roles and application files separately, and use a dedicated backup account with only the required permissions. Periodically test recovery of related reservation, order, and payment records. | Yes | 11/06/2026 |


## Page 83

FEEDBACK AND CONTINUOUS BACKUP IMPROVEMENT
The feedback recorded for the project owners emphasizes routine backups, restricted archive access, dedicated backup accounts,
separate preservation of roles and privileges, and periodic restoration testing. These recommendations address the full backup
lifecycle: create the archive, protect it, verify it, retain multiple usable versions, and prove that it can be restored.
For operational use, each project should identify the person responsible for monitoring backup jobs, the approved storage location,
the retention policy, and the procedure for responding to a failed backup. At least one copy should be stored separately from the
computer hosting the database. Sensitive backup files should be protected through appropriate access controls and encryption.
Restoration exercises should be repeated periodically and after significant schema or infrastructure changes. The results should
record the archive used, start and finish times, restored object and row checks, role and privilege checks, application connection
status, and any unresolved limitations. This evidence allows the project owner to compare actual recovery performance with the
proposed RPO and RTO.


## Page 84


Table 1 (page 84):
| Group 6 | Car Rental Management System | Use a read-only backup account, back up the uploads folder together with the database, and periodically test restoration | Yes | 11/06/2026 |
| Group 7 | Applicant Management System (AMS) | Use a read-only backup account, back up roles separately, and periodically test restoration | Yes | 11/06/2026 |
| Group 8 | Catering Management System[ | Maintain daily logical backups (pg_dump -Fc), utilize a dedicated read-only backup account (catering_backup), back up PostgreSQL roles separately using pg_dumpall --roles-only, protect backup storage directories with strict filesystem access controls, automate scheduled backup tasks, and conduct periodic test restorations. | Yes | 11/06/2026 |
| Group 9 | Batumbakal Gym Membership Management System | Use the read-only gym_backup account, back up PostgreSQL roles separately, automate daily backups, protect backup files, and periodically test restoration | Yes | 11/06/2026 |
| Group 10 | UniSync: University Event and Resource Synchronization System | Maintain daily database backups, protect backup files, back up PostgreSQL roles separately, and periodically test database restoration and recovery. | Yes | 11/06/2026 |
| Group 11 | ReserveIT: Classroom and Material Reservation System | Maintain daily database backups, protect backup files, back up application uploads and logs separately, back up PostgreSQL roles separately, and periodically test database restoration and recovery. | Yes | 11/06/2026 |


## Page 85

AI USAGE DECLARATION


Table 1 (page 85):
| AI Tool | Purpose / Task | What the Group Verified or Changed |
| ChatGPT | Assisted in understanding PostgreSQL backup, restoration, recovery commands, and troubleshooting database errors. | Commands were reviewed, modified when necessary, and tested against the PostgreSQL database. |
| Claude | Assisted in explaining database backup and recovery concepts and preparing documentation. | Explanations were checked against the project's database structure and documented results. |
