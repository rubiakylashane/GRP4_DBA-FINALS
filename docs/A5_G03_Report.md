# A5_G03_Report


## Page 1

ACTIVITY 5
Database Maintenance
and Monitoring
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

PROJECTS MONITORED
Project Monitoring Summary


Table 1 (page 2):
| Group | Project Name | Database Name | PostgreSQL Version | Account and Application Role Used |
| Group 1 | DropBoxed: An Environmental Complaint Application for Household Water Quality Monitoring in San Pedro | dropboxed_db | PostgreSQL 18 | dropboxed_viewer – Proposed Read-Only |
| Group 2 | Eventer: A High School Event Management System (HSEMS) | grp02_event_mana gement_db | PostgreSQL 18 | event_owner – Database Owner; event_app – Application Account |
| Group 4 | HealthBridge Clinic Management System (HBCMS) | grp03_projectdb | PostgreSQL 18 | hb_app – Application Runtime (inherits hb_staff); postgres – Monitoring Account |
| Group 5 | SHIORICafe | grp10_shioricafedb | PostgreSQL 18 | shioricafe_app_login |
| Group 6 | Car Rental Management System | car_rental_db | PostgreSQL | car_rental_report – Read-Only |
| Group 7 | Applicant Management System (AMS) | grp07_applicantdb | PostgreSQL 18 | ams_viewer – Read-Only |
| Group | Project Name | Database Name | PostgreSQL Version | Account and Application Role Used |
| Group 8 | Catering Management System | catering_manageme nt_db | PostgreSQL 18 | catering_app – Application Runtime Account (app_runtime_grp); catering_viewer – Read-Only (app_readonly_grp); catering_dba – Administrative (app_admin_grp); postgres – Monitoring Account |


## Page 3

DATABASE HEALTH AND ACTIVITY INSPECTION
This section presents the database condition, active connections, running queries, and account verification
for each project.
2.1 Group 1
Database Information


Table 1 (page 3):
| Group 9 | Batumbakal Gym Membership Management System | grp99_gymdb | PostgreSQL 18 | postgres – Single Superuser Account (No Role-Based Access Control) |
| Group 10 | UniSync: A University Event Scheduling and Registration System | grp10_unisyncdb | PostgreSQL 18 | unisync_dba — Database Owner; unisync_app — Application Runtime Account; unisync_auditor — Read-Only Reporting Account |
| Group 11 | ReserveIT-Classroom-and-M aterial-Reservation-System | ReserveIT | PostgreSQL 18 | reserveit_owner – Database Owner; reserveit_app – Application Runtime Account; reserveit_reporter – Read-Only Reporting Account; reserveit_dba – Database Maintenance Account |


Table 2 (page 3):
| Item | Result |
| Database Name | dropboxed_db |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 8 |


## Page 4

EXPANDED WRITTEN EXPLANATIONS
ACTIVITY 5: DATABASE MAINTENANCE AND MONITORING
This expanded section explains the purpose and meaning of the monitoring, log review, maintenance, and
query-performance evidence already presented in the original report. The original tables, screenshots, figures, and page
layout are retained. The explanations clarify what each observation demonstrates, why the maintenance commands were
selected, and what conclusions can reasonably be drawn from the small test databases.
1. Scope and approach
Activity 5 evaluates the operational condition of the project databases after the setup and access-control work
documented in earlier activities. The inspection covers database availability, PostgreSQL version, table count, active and
idle sessions, running queries, and the existence and attributes of the accounts established under Activity 4. The log
review then examines authentication failures, SQL errors, connection interruptions, constraint violations, and permission
denials. Routine maintenance is performed to refresh planner statistics and make storage occupied by obsolete row
versions reusable. Finally, a representative SELECT statement from each project is examined through EXPLAIN or
EXPLAIN ANALYZE to understand the plan selected by PostgreSQL.
The evidence is a point-in-time inspection. Connection counts and query durations can change from one moment to
another, so the screenshots should not be treated as permanent workload measurements. Likewise, a query completing in
less than one millisecond on a small test database does not guarantee the same response time when the application
contains production-scale records or many concurrent users.
1.1 Understanding the monitoring measurements
Database availability confirms that the selected database could be reached and inspected at the time of testing.
Connection count is the number of sessions connected to the PostgreSQL server or database, depending on the query
used. Active sessions are executing a command or otherwise active, while idle sessions are connected but waiting for a
client command. An idle-in-transaction session is more concerning because it has an open transaction while doing no
work; it can retain locks and prevent vacuum from cleaning row versions that are still potentially visible to that
transaction.
Running-query duration describes the elapsed time of the statement visible in the captured snapshot. A short duration
indicates that the sampled statement was not taking unusually long at that moment. It does not rule out intermittent slow
queries, lock waits, resource pressure, or problems that occur outside the capture window. Role verification checks
whether the database accounts and role attributes align with the Activity 4 access-control plan. This check is distinct
from proving that every application route enforces the intended user permissions.
1.2 Reading account and role evidence
PostgreSQL monitoring permissions are not identical to application permissions. A read-only account may be able to
query approved business tables while being unable to see full query text or activity details for other users. The Car
Rental inspection explicitly encountered this limitation and used the postgres monitoring account to review session
details. Using a privileged monitoring account can be appropriate for administration, but routine application traffic
should still use a least-privilege login.
A NOLOGIN group role collects privileges for member login accounts. A LOGIN role can authenticate to PostgreSQL.
The SUPERUSER, CREATEDB, and CREATEROLE attributes are powerful server-level capabilities and should
generally be disabled for ordinary application and reporting accounts. A role inventory showing these attributes disabled
is positive evidence, but object ownership, inherited membership, PUBLIC privileges, and direct grants still need to be
considered when assessing effective access.
1


## Page 5

Health and Activity Results
Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.


Table 1 (page 5):
| Account Used | postgres |
| Activity 4 Role | Read-Only User (proposed dropboxed_readonly_role) |


Table 2 (page 5):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 3 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 1 idle session | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 6

Remarks:
The DropBoxed application database was accessible during inspection. The database connections and
sessions were reviewed, and the available account information was compared with the Activity 4
access-control plan.
2.2 Group 2
Database Information
Health and Activity Results


Table 1 (page 6):
| Item | Result |
| Database Name | grp02_event_management_db |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 9 |
| Account Used | postgres |
| Activity 4 Role | event_owner – Database Owner; event_app – Application Account |


Table 2 (page 6):
Inspection Observation Result


## Page 7

Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
2.4 Group 4


Table 1 (page 7):
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 14 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 13 idle sessions | Observed |
| Running Queries | One active SELECT query; no unusually long-running query evident | No issue observed |
| Database Roles | event_owner and event_app accounts exist; both have login privileges and no superuser privileges | Verified |


## Page 8

Database Information
Health and Activity Results
Health Inspection Evidence
Figure 1. HealthBridge database size, application table count, and current connections.


Table 1 (page 8):
| Item | Result |
| Database Name | grp03_projectdb |
| PostgreSQL Version | 18.6 |
| Number of Tables | 11 |
| Account Used | postgres — Monitoring Account |
| Activity 4 Role | hb_app — Application Runtime; inherits hb_staff |


Table 2 (page 8):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 2 connections observed | Observed |
| Active Sessions | 1 active session executing the monitoring query | Observed |
| Idle Sessions | 1 idle session waiting for client input | Observed |
| Idle-in-Transactio n Sessions | 0 sessions | None observed |
| Running Queries | One active SELECT query; elapsed duration approximately 0.713 ms | No long-running query observed in the snapshot |
| Inspection | Observation | Result |
| Database Roles | hb_app has login privileges and inherits hb_staff. hb_staff and hb_admin are NOLOGIN roles. All three have SUPERUSER, CREATEDB, and CREATEROLE disabled. | Verified |


## Page 9

Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
Remarks:
At the time of monitoring, the HealthBridge database had two local pgAdmin connections: one active
monitoring query and one idle session. No idle-in-transaction sessions or long-running active queries
were observed in this snapshot. The application account hb_app inherits permissions from hb_staff, and
all three HealthBridge roles have no superuser, database-creation, or role-creation privileges. Monitoring
was performed using postgres; no active hb_app connection was shown.
2.5 Group 5
Database Information


Table 1 (page 9):
| Item | Result |
| Database Name | grp10_shioricafedb |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 17 |
| Account Used | postgres |
| Activity 4 Role | app_runtime_grp, app_readonly_grp, app_migration_grp |


## Page 10

Health and Activity Results
Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.


Table 1 (page 10):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 4 connections observed | Observed |
| Active Sessions | 1 active inspection query | Observed |
| Idle Sessions | 3 idle pgAdmin sessions | Observed |
| Idle in Transaction | 0 sessions | None observed |
| Running Queries | Active query duration was approximately 0.935 milliseconds | No long-running query observed in this snapshot |
| Inspection | Observation | Result |
| Database Roles | Three NOLOGIN groups and three LOGIN accounts exist; all lack SUPERUSER, CREATEDB, and CREATEROLE | Role attributes verified |


## Page 11

Remarks:
The SHIORI Café database was accessible during inspection and contained 17 application tables. Four
connections were observed, consisting of one active inspection query and three idle pgAdmin sessions.
No idle-in-transaction sessions or long-running queries were observed in the captured snapshot. The three
group roles and three login accounts were present, and none had superuser, database creation, or role
creation privileges.
2.6 Group 6
Database Information
Health and Activity Results


Table 1 (page 11):
| Item | Result |
| Database Name | car_rental_db |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 17 |
| Account Used | car_rental_report |
| Activity 4 Role | Read-Only User (app_readonly_grp) |


Table 2 (page 11):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 3 connections observed | Normal observation |


## Page 12

Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
Remarks:
The Car Rental Management System database was accessible during inspection. Three connections were
observed, consisting of one active session and two idle pgAdmin sessions, and no long-running queries
were found. When the session query was run as car_rental_report, the state and query details of other
sessions were hidden, which confirmed that the read-only account cannot view other users’ activity, so the


Table 1 (page 12):
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 2 idle session | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 13

session states were reviewed using the postgres account. The app_runtime, car_rental_report, and
car_rental_dba accounts matched the Activity 4 access-control plan and had no superuser privileges.
2.7 Group 7
Database Information
Health and Activity Results
Health Inspection Evidence
Figure 1. Database size and connection information.


Table 1 (page 13):
| Item | Result |
| Database Name | grp07_applicantdb |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 8 |
| Account Used | ams_viewer |
| Activity 4 Role | Read-Only User (ams_readonly_grp) |


Table 2 (page 13):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 10 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 9 idle session | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 14

Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
Remarks:
The Applicant Management System database was accessible during inspection. The database connections
and sessions were reviewed, and no long-running queries were observed. The ams_app, ams_viewer, and
ams_encoder accounts matched the Activity 4 access-control plan and had no superuser privileges.
2.8 Group 8
Database Information


Table 1 (page 14):
| Item | Result |
| Database Name | catering_management_db |


## Page 15

Health and Activity Results
Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.


Table 1 (page 15):
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 11 |
| Account Used | postgres (Monitoring Account) / catering_app (Application Account) |
| Activity 4 Role | app_runtime_grp (Application Runtime), app_readonly_grp (Read-Only User), app_admin_grp (DB Administrator) |


Table 2 (page 15):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 3 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 2 idle session | Observed |
| Running Queries | One active SELECT query; no long-running or blocked queries observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 16

Remarks:
The Catering Management System database (catering_management_db) was accessible during health
inspection. Three total connections were recorded, consisting of one active monitoring query executed by
postgres and two idle sessions (including an active application runtime connection from catering_app).
No long-running queries or blocked locks were detected. The non-login group roles (app_admin_grp,
app_runtime_grp, app_readonly_grp) and login accounts (catering_app, catering_viewer, catering_dba)
strictly matched the Activity 4 access-control plan, and all non-superuser accounts were correctly
restricted from system-level administrative attributes (SUPERUSER, CREATEDB, CREATEROLE).
2.9 Group 9
Database Information
Health and Activity Results


Table 1 (page 16):
| Item | Result |
| Database Name | grp02_event_management_db |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 8 |
| Account Used | postgres |
| Activity 4 Role | None (single postgres account; no custom roles) |


Table 2 (page 16):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 2 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |


## Page 17

Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
Remarks:
The Batumbakal Gym database was accessible during inspection. The database connections and sessions
were reviewed, and no long-running queries were observed. The application connects through the
postgres account, which has superuser privileges, and no custom roles exist for Group 9, which matches
the Activity 4 access-control plan.


Table 1 (page 17):
| Idle Sessions | 1 idle sessions | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | The postgres account matched the Activity 4 access-control plan; no custom roles exist | Verified |


## Page 18

2.10 Group 10
Database Information
Health and Activity Results
Health Inspection Evidence
Figure 1. Database size and connection information.


Table 1 (page 18):
| Item | Result |
| Database Name | grp10_unisyncdb |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 8 |
| Account Used | postgres |
| Activity 4 Role | unisync_app (Application Runtime Account), unisync_auditor (Read-Only Audit Account), unisync_dba (Database Administration Account) |


Table 2 (page 18):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 2 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 1 idle session | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 19

Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.
Remarks:
The UniSync university event scheduling and registration database was successfully accessed during
inspection. Database connections, sessions, and role attributes were reviewed, confirming that all created
accounts (unisync_app, unisync_auditor, and unisync_dba) match the Activity 4 access-control plan with
no unexpected superuser privileges. No long-running queries or connection issues were observed.
2.11 Group 11
Database Information
Health and Activity Results


Table 1 (page 19):
| Item | Result |
| Database Name | ReserveIT |
| PostgreSQL Version | PostgreSQL 18 |
| Number of Tables | 8 |
| Account Used | postgres |
| Activity 4 Role | reserveit_owner (Database Owner), reserveit_app (Runtime Application Account), reserveit_reporter (Read-Only Reporting Account), reserveit_dba (Database Maintenance Account) |


## Page 20

Health Inspection Evidence
Figure 1. Database size and connection information.
Figure 2. Current database sessions and activity.
Figure 3. Existing database roles and login accounts.


Table 1 (page 20):
| Inspection | Observation | Result |
| Database Status | Database successfully accessed | Accessible |
| Database Connections | 2 connections observed | Normal observation |
| Active Sessions | 1 active session | Observed |
| Idle Sessions | 1 idle session | Observed |
| Running Queries | No unusually long-running query observed | No issue observed |
| Database Roles | Accounts matched the Activity 4 access-control plan | Verified |


## Page 21

2. DATABASE HEALTH AND ACTIVITY: PROJECT-BY-PROJECT
INTERPRETATION
The original health-inspection pages show that the monitored databases were accessible during the captured sessions.
The following explanations interpret the reported connection and role observations and identify the limits of each result.
Group 1 – DropBoxed
The DropBoxed database, dropboxed_db, was accessible on PostgreSQL 18 and contained eight tables. Three
connections were observed, with one active and one idle session reported in the summary. No unusually long-running
query was identified in the captured activity. The role comparison was marked verified. However, the monitoring
connection used postgres, while the Activity 4 read-only account was described as proposed. This distinction matters:
the health check confirms database availability and records the planned read-only role, but it does not establish that the
application itself was connected through that restricted account.
Group 2 – Eventer
The Eventer database, grp02_event_management_db, was accessible and contained nine tables. Fourteen connections
were observed, consisting of one active session and thirteen idle sessions. The active statement was a SELECT query
and no unusually long-running query was visible. The event_owner and event_app accounts were present and were
reported to have LOGIN privileges without superuser attributes. A high proportion of idle sessions is not automatically a
fault, especially when a connection pool is used. It should nevertheless be compared with the pool size, application
traffic, and connection limits if the count grows.
Group 4 – HealthBridge
The HealthBridge database, grp03_projectdb, was accessible on PostgreSQL 18.6 and contained eleven tables. Two
connections were observed: one active monitoring query and one idle pgAdmin session. No idle-in-transaction session
was reported, and the active query duration was approximately 0.713 milliseconds. The role inventory reported hb_app
as a LOGIN account inheriting hb_staff, while hb_staff and hb_admin were NOLOGIN group roles. The report states
that SUPERUSER, CREATEDB, and CREATEROLE were disabled. Because monitoring used postgres and no hb_app
connection was visible, this inspection verifies the role definitions but does not prove that the application runtime
credentials were working; the separate authentication failures in the log section require follow-up.
Group 5 – SHIORICafe
The SHIORICafe database, grp10_shioricafedb, was accessible and contained seventeen tables. Four connections were
observed, comprising one active inspection query and three idle pgAdmin sessions. No idle-in-transaction or
long-running query was reported. The three group roles and three login accounts were present, and the report states that
none had SUPERUSER, CREATEDB, or CREATEROLE privileges. These results support the separation between login
identities and privilege groups established in Activity 4. The log section nevertheless records failed authentication
entries that could not be confidently attributed to this database because the shared log did not identify the database for
those entries.
Group 6 – Car Rental Management System
The car_rental_db database was accessible and contained seventeen tables. Three connections were observed, with one
active and two idle sessions. No unusually long-running query was reported. The read-only account car_rental_report
could not see full activity details for other users, so the report used postgres to inspect session states. This is an expected
monitoring-privilege limitation rather than proof of a database failure. The app_runtime, car_rental_report, and
car_rental_dba accounts were reported to match the Activity 4 plan and to lack superuser privileges.
Group 7 – Applicant Management System
The grp07_applicantdb database was accessible and contained eight tables. Ten connections were observed, including
one active and nine idle sessions. No unusually long-running query was found in the snapshot. The ams_app,
ams_viewer, and ams_encoder accounts were reported to match the Activity 4 plan and had no superuser privileges. The
relatively high number of idle sessions should be interpreted in context: it may reflect open pgAdmin tabs or application
connection pooling. The report does not provide enough evidence to conclude that these sessions caused resource
pressure.
2


## Page 22

Group 8 – Catering Management System
The catering_management_db database was accessible and contained eleven tables. Three connections were observed:
one active monitoring query and two idle sessions, including an application runtime connection. No long-running or
blocked query was detected in the snapshot. The non-login groups app_admin_grp, app_runtime_grp, and
app_readonly_grp and the corresponding login accounts were reported to match the Activity 4 access-control plan. The
role attributes were also reported as restricted from server-level administrative capabilities for ordinary accounts.
Group 9 – Batumbakal Gym
The health-inspection table identifies the database as grp99_gymdb, with eight tables and two connections. One session
was active and one idle, and no long-running query was reported. The application uses the postgres account and has no
custom role-based access control, consistent with the limitation documented in Activity 4. Although the database was
reachable, this should not be interpreted as a secure least-privilege configuration: postgres is a superuser, so an
application compromise could expose broad database authority. The report's project summary and health section should
also be checked for database-name consistency before submission.
Group 10 – UniSync
The grp10_unisyncdb database was accessible and contained eight tables. Two connections were observed, one active
and one idle, with no unusually long-running query reported. The unisync_app, unisync_auditor, and unisync_dba
accounts were reported to match the Activity 4 plan and had no unexpected superuser privileges. The report used
postgres for monitoring, which is separate from the application runtime account.
Group 11 – ReserveIT
The ReserveIT database was accessible and contained eight tables. Two connections were observed, with one active and
one idle session. No unusually long-running query was identified. The reserveit_owner, reserveit_app,
reserveit_reporter, and reserveit_dba accounts were reported to match the Activity 4 access-control plan. This separation
allows routine application requests, reporting, schema ownership, and maintenance to be handled by different identities.
2.1 Overall health assessment
Across the projects, the captured inspections generally show that the databases were reachable and that no unusually
long-running statement or idle-in-transaction session was visible at the time of capture. Several projects have distinct
runtime and reporting accounts. Batumbakal Gym remains the clearest least-privilege exception because it uses postgres
for application connectivity. HealthBridge's failed hb_app authentication records also need to be reconciled with the
successful role inventory. The Group 9 database name in the monitoring summary and health section should be
reconciled against the actual connection and screenshots before the report is finalized.
3


## Page 23

Remarks:
The ReserveIT classroom and material reservation database was successfully accessed during inspection.
Database connections, sessions, and role attributes were reviewed, confirming that all created accounts
(reserveit_owner, reserveit_app, reserveit_reporter, and reserveit_dba) match the Activity 4 access-control
plan with no unexpected superuser privileges. No long-running queries or connection issues were
observed.
LOG REVIEW AND ISSUE IDENTIFICATION
This section documents available PostgreSQL logs, identified errors, warnings, failed connections, and
other relevant database activity.
3.1 Group 1
Log Review Remarks:
The available PostgreSQL logs were reviewed for failed login attempts, SQL errors, and
permission-related issues. No major database errors or failed login attempts were identified in the sample
review. Routine log monitoring is recommended to detect possible connection and access-related
problems.
3.2 Group 2


Table 1 (page 23):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | No failed login attempts observed in the reviewed logs | None identified | No observed impact | Continue monitoring |
| SQL Errors | No relevant SQL errors observed | None identified | No observed impact | No action required |
| Permission Errors | No permission errors observed during the reviewed period | None identified | No observed impact | Continue monitoring |


Table 2 (page 23):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | No failed login attempts observed in the reviewed logs | None identified | No observed impact | Continue monitoring |


## Page 24

Log Review Remarks:
The PostgreSQL logs were reviewed for failed login attempts, SQL errors, connection errors, and
permission-related issues. Several SQL errors occurred during database setup and Activity 4 testing,
including incorrect command execution and an invalid value supplied to an identity column. Connection
errors were observed when client connections were unexpectedly closed. Database recreation attempts


Table 1 (page 24):
| SQL Errors | Syntax errors involving WHERE, \gexec, and psql commands | PostgreSQL client commands were entered into the SQL execution environment | Setup commands did not execute correctly | Use the appropriate PostgreSQL command-line interface for client commands |
| Connection Errors | Multiple occurrences of connections being forcibly closed by the remote host | Client application or connection was closed unexpectedly | Temporary disconnection | Monitor connection stability and application shutdown |
| Database Errors | Database was accessed by another session during a DROP DATABASE operation | Database recreation was attempted while connections were still open | Database recreation was unsuccessful | Close active connections before dropping or recreating the database |
| Permission Errors | Permission denied for schema school_event_management_db | An account attempted an unauthorized CREATE TABLE operation | Table creation was prevented | Maintain appropriate schema privileges and continue access-control monitoring |
| Identity Column Error | Cannot insert a non-DEFAULT value into column venue_id | Explicit value was supplied to a GENERATED ALWAYS identity column | Test INSERT operation failed | Omit the identity column from INSERT statements or use OVERRIDING SYSTEM VALUE when appropriate |


## Page 25

also failed because active sessions were still connected. A permission error confirmed that unauthorized
table creation within the application schema was restricted. No failed login attempts were observed in the
reviewed entries.
Log Evidence
Figure 4. PostgreSQL log review.
3.5 Group 5


Table 1 (page 25):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Application Login | Six authentication failures were recorded for HealthBridge’s database account, hb_app. | The supplied password did not match the PostgreSQL account credentials. | The affected connections could not access HealthBridge’s database. | Check the credentials in backend/config.php and verify a direct connection using hb_app. |
| Repeated Database Creation | PostgreSQL reported that grp03_projectdb already exists. | The database creation command was repeated during setup. | Creation was rejected without removing the existing database. | Use the existing grp03_projectdb database and continue with the remaining setup steps. |


## Page 26

Log Review Remarks:
HealthBridge’s available log showed failed connections through hb_app and a repeated attempt to create
its existing database. The application credentials should be checked before confirming that the connection
issue is resolved. Separately, Activity 4 tests demonstrated restrictions on specialty deletion,
reporting-view access, and database creation. These expected permission errors should be distinguished
from unexpected application failures when reviewing updated logs.
Log Evidence:
Figure 1. HealthBridge authentication and database-creation errors recorded in the PostgreSQL log.
3.5 Group 5


Table 1 (page 26):
Access-Cont rol Test Errors Activity 4 testing reported denied DELETE access to specialties, SELECT access to appointment_details, and database creation. These later tests are not covered by the uploaded log. The tested operations were not permitted by the current hb_app privileges. Specialty records and database creation were protected; the reporting view remained inaccessible to the runtime account. Document these as expected test outcomes and obtain updated log evidence. Review whether the application requires access to the reporting view.


Table 2 (page 26):
Log Finding Evidence / Observation Possible Cause Impact Recommended Action


## Page 27


Table 1 (page 27):
| Failed Login Attempts | Failed logins for postgres appear in the shared server log, but the entries do not identify the database. | Incorrect credentials or connection settings | Login attempts were rejected; their connection to SHIORI cannot be confirmed. | Verify connection settings and include database and username information in future log entries. |
| SQL Syntax Errors | An unterminated dollar-quoted block at 19:21:31 and a syntax error near ) at 19:28:42 on November 6 | Incomplete portions of the setup and verification scripts were executed. | The affected commands failed. | Execute complete SQL blocks, including their opening and closing statements. |
| Duplicate Primary Key | Two table_pkey violations for existing table IDs 1 and 2 | The identity sequence generated IDs already present in the café table. | Test table insertion failed. | Synchronize the sequence with the highest existing table ID and repeat the test. |
| Aborted Transaction | “Current transaction is aborted” at 19:44:53 | Another command was attempted after an earlier statement failed inside the transaction. | Further commands were blocked until rollback. | Run ROLLBACK;, correct the original issue, and restart the test. |
| Reservation Overlap | ex_reservation_no_overlap rejected a conflicting reservation at 19:50:44 | An intentionally overlapping reservation was submitted during testing. | Double-booki ng was prevented, confirming that the constraint worked for this test. | Retain the constraint and show a clear booking-conflict message in the application. |


## Page 28

Log Review Remarks:
The PostgreSQL log recorded SHIORI-related setup and testing errors, including incomplete SQL
statements, duplicate table IDs, and an aborted transaction. It also confirmed that the reservation overlap
constraint and the three tested access restrictions blocked the intended operations. Failed login entries
were present in the shared server log, but they could not be reliably assigned to SHIORI because the
database name was not recorded. Routine log review and clearer database identification in log entries are
recommended.
3.6 Group 6


Table 1 (page 28):
Permission Errors Reservation UPDATE denied at 19:57:52, password-hash SELECT denied at 19:59:06, and database creation denied at 20:01:10 Intentional restricted operations during Activity 4 testing The tested operations were successfully blocked. Maintain the restrictions and investigate permission errors outside planned testing.


Table 2 (page 28):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | FATAL: password authentication failed for user “postgres” (3) | An incorrect postgres password was entered in the Terminal during database setup | No unauthorized access; the connection was refused until the correct password was entered | Continue monitoring; repeated failures from unknown sources should be investigated |
| SQL Errors | There is no unique constraint matching given keys for referenced table “staff” (1); no schema has been selected to create in (1) | The payment_rec eived_by_fk ey foreign key is defined before the staff primary key, and inspection_it em is created after search_path | The payment_rece ived_by_fkey foreign key was not created; inspection_ite m was created later by the migration script | Move the foreign key after the staff primary key and qualify the inspection_item table with the public schema in schema.sql |


## Page 29

Log Review Remarks:
The PostgreSQL logs were reviewed for failed login attempts, SQL errors, and permission-related issues.
Three failed login attempts for the postgres account were caused by an incorrect password entered during
setup and did not result in unauthorized access. The schema errors came from the order of statements in
schema.sql, and the permission errors came from the Activity 4 access-control tests. Minor syntax errors
from incorrect commands entered during testing were also observed.
Log Evidence
Figure 4. PostgreSQL log review.


Table 1 (page 29):
|  |  | was cleared in schema.sql |  |  |
| Permission Errors | permission denied for table vehicle (3); permission denied to create database (2) | Intentional unauthorize d operations during Activity 4 access-contr ol testing | No negative impact; confirms that privilege restrictions are enforced | Continue monitoring for unexpected permission errors |


## Page 30

3.7 Group 7


Table 1 (page 30):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | No failed login attempts observed in the reviewed logs | None identified | No observed impact | Continue monitoring |
| SQL Errors | column “result” does not exist (2); relation “interview” does not exist (3); current transaction is aborted (9) | Column name mismatch in the CHECK constraint of the interview table in 01_schema.s ql | Interview table was not created and the seed script was rolled back | Corrected the column name and reran the schema and seed scripts |
| SQL Errors (Application) | column “results” does not exist (13) | PHP files referenced the old results column after the schema was corrected | Dashboard and interview pages returned a 500 error | Updated the column references in the PHP files; the group should use one consistent column name |
| Connection Errors | FATAL: terminating connection due to administrator command (2); FATAL: database “grp07_applicantdb” does not exist (2) | Database was dropped with FORCE and recreated while | Temporary disconnection during setup only | No action required; avoid dropping databases with open connections |


## Page 31

Log Review Remarks:
The PostgreSQL logs were reviewed for failed login attempts, SQL errors, connection errors, and
permission-related issues. Most errors were caused by the result/results column mismatch in the interview
table, which affected both the schema setup and the PHP application until the files were corrected. The
connection errors occurred when the database was dropped and recreated, and the permission errors came
from the Activity 4 access-control tests. Minor errors from incorrect commands entered during setup were
also observed. No failed login attempts were found.
Log Evidence
Figure 4. PostgreSQL log review.


Table 1 (page 31):
|  |  | pgAdmin connections were open |  |  |
| Permission Errors | permission denied for table applicant (2); permission denied to create database (2) | Intentional unauthorize d operations during Activity 4 access-contr ol testing | No negative impact; confirms that privilege restrictions are enforced | Continue monitoring for unexpected permission errors |


## Page 32

3.8 Group 8


Table 1 (page 32):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | FATAL: password authentication failed for user "postgres" (84) | Wrong password in a client or in backend/.en v (DB_PASS WORD). The log is shared with other projects, so some entries may come from them. | Connections were refused until the correct password was used. | Verify .env, check timestamps for repeated bursts, and investigate repeated failures. |
| SQL Errors | relation "public.menu_items" does not exist (3) | The Activity 4 test used the wrong table name. The real table is menu_item. | The test statement failed; no data changed. | Use the correct table name. |
| SQL Errors | column "position" of relation "employee" does not exist (3) | The employee table has a role column, not position. | The query failed; no data changed. | Use the role column. |


## Page 33

Log Review Remarks:
The PostgreSQL logs from November 1 to November 7, 2026 were reviewed. The most frequent entry
was failed password authentication for the postgres account (84 occurrences); the log is shared with other
projects, so these were not all attributable to Group 8. Group 8’s own entries were SQL errors from
testing (a wrong table name, a wrong column name, roles.sql psql commands run in pgAdmin, and a
schema re-run), four foreign key rejections when deleting a customer who still had reservations, and
permission errors from the intentional Activity 4 tests. The constraints and privileges rejected invalid
operations and no data was changed.
Log Evidence
Figure 4. PostgreSQL log review.


Table 1 (page 33):
| SQL Errors | syntax error at or near "" (2) and at or near "if" (1), all at character 1678; role "app_runtime_grp" does not exist (1) | database/rol es.sql contains the psql commands \if and \endif (at character 1678), which the pgAdmin Query Tool cannot run. | The role script did not run in pgAdmin. | Run roles.sql with psql, or create the roles manually. |
| SQL Errors | relation "customer" already exists (1) | schema.sql was re-run on a database that already had the tables. | The re-run failed and existing data was protected. | Use a fresh database; setup-db.js already blocks this. |


## Page 34

3.9 Group 9


Table 1 (page 34):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | FATAL: password authentication failed for user “postgres” (68) | The application tried to connect with an incorrect default password | Connections were refused until the correct password was used; no unauthorized | Remove the hardcoded fallback password, require DB_PASSWORD, and investigate repeated failures |


## Page 35


Table 1 (page 35):
|  |  | before the correct one was supplied; the server log is shared with other projects, so some attempts may come from them | access was observed |  |
| Constraint Errors | Delete on membership_plans violates memberships_plan_id_fkey (8); delete on trainers violates members_trainer_id_fkey (4); duplicate key violates unique_active_membership (1); new row for classes violates classes_check (1) | Testing and application operations broke database rules: deleting plans or trainers still in use, creating a second Active membership for a member, and saving a class whose end time is not after its start time | Invalid operations were rejected and data stayed consistent; the plan delete returned an HTTP 500 error in the web interface | Catch these errors in the application and show clear messages; validate input before saving |
| SQL Errors | numeric field overflow (3); could not open file “log/FILENAME” (1) | A value larger than a numeric column allows was submitted (price and amount are NUMERIC( | The statements failed; no data was changed | Validate numeric ranges in the application; use the actual log file name in the query |


## Page 36

Log Review Remarks:
The PostgreSQL logs were reviewed for failed login attempts, SQL errors, constraint errors, and
permission-related issues. The most frequent entry was failed password authentication for the postgres
account (68 occurrences), which is consistent with the application starting with an incorrect default
password before the correct one was supplied, although the server log is shared with other projects.
Several constraint errors came from testing and application operations that violated database rules,
including deleting membership plans and trainers that were still referenced, creating a second active
membership for a member, and saving a class with an invalid time range. The constraints rejected these
operations and kept the data consistent. Numeric overflow errors showed that some submitted values were
larger than the column allows. A permission error confirmed that an unrelated account could not read the
members table. Some of the logged errors were caused by the tester and not by the application, including
the deliberate Activity 4 test statements, the incorrect values entered while testing, and an incorrect file
name entered in the log-review query.
Log Evidence
Figure 9. PostgreSQL log review.


Table 1 (page 36):
|  |  | 10,2)); the second error came from a placeholder file name left in the log-review query |  |  |
| Permission Errors | permission denied for table members (1) | Intentional unauthorize d test with an unrelated account during Activity 4 | No negative impact; confirms an unrelated account cannot read the members table | Continue monitoring |


## Page 37

3.10 Group 10
Log Review Remarks:
The available PostgreSQL logs for the UniSync database were reviewed for failed login attempts, SQL
errors, and permission-related issues. No major database errors or failed login attempts were identified in
the sample review. Routine log monitoring is recommended to detect possible connection and
access-related problems.
Log Evidence
Figure 9. PostgreSQL log review.


Table 1 (page 37):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | No failed login attempts observed in the reviewed logs | None identified | No observed impact | Continue monitoring |
| SQL Errors | No relevant SQL errors observed | None identified | No observed impact | No action required |
| Permission Errors | No unauthorized permission breaches or errors observed during the reviewed period | None identified | No observed impact | Continue monitoring |


## Page 38

3.11 Group 11
Log Review Remarks:
The available PostgreSQL logs for the ReserveIT database were reviewed for failed login attempts, SQL
errors, and permission-related issues. No unauthorized login attempts or critical system errors were
identified. The recorded SQL errors were limited to minor check constraint validations and initial column
mapping corrections during Activity 4 testing, while permission errors strictly confirmed the successful
enforcement of least-privilege boundaries across reserveit_app and reserveit_reporter accounts. Routine
log monitoring is recommended to maintain ongoing database security.
Log Evidence
Figure 9. PostgreSQL log review.


Table 1 (page 38):
| Log Finding | Evidence / Observation | Possible Cause | Impact | Recommended Action |
| Failed Login Attempts | No failed login attempts observed in the reviewed logs | None identified | No observed impact | Continue monitoring |
| SQL Errors | Minor constraint or column mismatch errors encountered and corrected during initial test insertions | Strict table check constraints and column naming during test data input | Test queries temporarily rejected until syntax/constr aints were adjusted | Continue monitoring and ensure correct schema alignment |
| Permission Errors | Expected permission denied errors during role access control testing | Intentional unauthorize d operations (UPDATE as reporter, CREATE DATABASE as app role) | No negative impact; confirms security boundaries function properly | Continue monitoring privilege enforcement |


## Page 39

3. LOG REVIEW AND ISSUE IDENTIFICATION
PostgreSQL logs provide a record of server-side events that may not be obvious from the application interface.
Authentication failures can indicate incorrect credentials or unauthorized attempts. SQL errors can indicate invalid
statements, schema mismatches, or application defects. Connection errors may result from a client closing unexpectedly
or a server-side interruption. Permission-denied messages may be expected when testing least-privilege boundaries. The
meaning of an entry therefore depends on the test context, account, timestamp, and database involved.
Group 1 – DropBoxed
The reviewed sample contained no failed login attempts, relevant SQL errors, or permission errors. This means no issue
of those types was identified in the available log sample, not that the database can never experience them. Continued
review is appropriate, especially as the number of complaint submissions and application users increases.
Group 2 – Eventer
The Eventer log review identified several setup and testing issues. PostgreSQL client commands such as
WHERE-related commands, backslash commands, and \gexec were entered in an SQL execution context where they
were not interpreted as intended. This is a tooling distinction: psql meta-commands belong in the psql terminal, not
pgAdmin's ordinary SQL query editor. The logs also recorded connections forcibly closed by the remote host, attempts
to drop or recreate a database while sessions were still connected, and a schema permission denial when an account
attempted CREATE TABLE without the required authority. An identity-column error occurred because an explicit value
was supplied to a GENERATED ALWAYS identity column. The recommended approach is to use the appropriate client
for each command, close sessions before database recreation, preserve restricted schema permissions, and omit
generated identity columns from INSERT statements unless an intentional OVERRIDING SYSTEM VALUE operation
is required.
Group 4 – HealthBridge
The HealthBridge log contained six authentication failures for hb_app and a repeated attempt to create grp03_projectdb
even though it already existed. The authentication failures indicate that the supplied connection credentials did not match
the PostgreSQL account at the time of those attempts. The next step is to verify the backend configuration and test a
direct connection using the intended hb_app credentials. The report also references Activity 4 permission tests involving
denied DELETE on specialties, denied access to appointment_details, and denied database creation. Those denials may
be expected restrictions rather than unexpected runtime errors; the team should verify whether the application actually
requires access to the reporting view and grant only the minimum necessary permission if it does.
Group 5 – SHIORICafe
The SHIORICafe-related log review records failed login attempts for postgres in a shared server log, but the entries do
not identify the database. It is therefore not possible to attribute those attempts to SHIORICafe with certainty. Other
entries include an unterminated dollar-quoted block and a syntax error, both consistent with incomplete SQL blocks;
duplicate primary-key values caused by an identity sequence that was behind existing table IDs; and an aborted
transaction after an earlier statement failed. The sequence should be synchronized with the maximum existing key before
retrying inserts, and a failed transaction should be rolled back before additional statements are issued. Importantly, the
exclusion constraint ex_reservation_no_overlap rejected a conflicting reservation. That is a successful integrity
safeguard. Denied reservation updates, password-hash reads, and database creation attempts also demonstrate the
intended access restrictions.
Group 6 – Car Rental Management System
The Car Rental logs include three failed postgres password attempts during setup, an invalid foreign-key definition
because the referenced staff key was not yet available, and a table-creation attempt after the search_path had been
cleared. The missing inspection_item table was later created by a migration, while the payment_received_by_fkey issue
was identified for the project owners. Permission-denied messages for vehicle access and CREATE DATABASE were
recorded during access-control testing and should be interpreted against the expected role permissions. The foreign-key
declaration should be placed after the referenced primary or unique key exists, and schema-qualified names such as
public.inspection_item should be used where the search path may vary.
Group 7 – Applicant Management System
4


## Page 40

The Applicant Management logs record a column-name mismatch involving result and results, which caused schema or
test statements to fail. The issue is consistent with the earlier Activity 4 finding that a CHECK constraint referred to a
column name different from the one declared in the table. The schema and seed scripts should use one consistent
identifier. The report also records a foreign-key error involving an applicant or application relationship and
permission-denied messages from intentionally restricted operations. Constraint errors should be checked against the
intended test data, while permission denials should be retained as evidence when they confirm that a viewer or encoder
cannot perform unauthorized changes.
Group 8 – Catering Management System
The Catering log review includes constraint violations caused by deleting records still referenced by other rows, attempts
to insert duplicate or invalid values, and identity-sequence or permission-related errors described in the activity
evidence. A foreign-key rejection protects related reservation, payment, or customer records from becoming orphaned.
Such an error is not necessarily a database defect; the application should catch it and present a clear explanation instead
of returning a raw server error. The runtime account also requires the appropriate sequence privileges for generated
identifiers. The application should validate input ranges and handle database constraint exceptions explicitly.
Group 9 – Batumbakal Gym
The Gym logs include repeated failed password authentication for postgres, constraint violations when deleting trainers
or membership plans still referenced by other records, attempts to create a second active membership for a member, and
an invalid class time range. The constraints prevented changes that would violate referential or business rules. Numeric
overflow entries indicate that values exceeded the capacity of NUMERIC(10,2) columns. A placeholder file name in a
log-review query also caused a file-open error and should be replaced with the actual log file name. A permission-denied
entry for an unrelated account confirms that account could not read the members table, but it does not resolve the
broader risk of the application using a superuser connection.
Group 10 – UniSync
No failed login attempts, relevant SQL errors, or permission breaches were identified in the reviewed UniSync log
sample. The appropriate conclusion is that no relevant issue was observed in the available entries. Routine monitoring
should continue because the absence of errors in a sample does not prove that future errors cannot occur.
Group 11 – ReserveIT
The ReserveIT logs did not show failed login attempts or critical system errors in the reviewed sample. Minor constraint
and column-mapping errors occurred during initial test insertions, and permission-denied entries resulted from expected
access-control tests such as attempting UPDATE through a reporting account or CREATE DATABASE through the
runtime account. These denials are positive evidence when they match the intended privilege design. The schema and
test data should still be checked to ensure that ordinary application operations do not trigger the same constraint errors.
3.1 Distinguishing expected and unexpected errors
A log entry should not be labelled a security incident solely because it contains the words ERROR or permission denied.
During Activity 4 and Activity 5, some operations were deliberately attempted to verify that access was blocked. Those
expected denials demonstrate that the database rejected an unauthorized action. By contrast, failed application
authentication, incomplete SQL scripts, unexpected connection loss, or a missing foreign key may indicate a
configuration or implementation issue. Each finding should therefore be assessed by asking which account issued the
command, whether the operation was intentional, whether the application needed it, and whether the resulting behavior
matched the design.
5


## Page 41

ROUTINE DATABASE MAINTENANCE
This section documents the maintenance operations performed on each database, including their purposes
and results.
SQL commands for maintenance:
1. Update database statistics for all tables
ANALYZE;
2. Reclaim reusable storage from dead tuples
VACUUM (VERBOSE);
3. Perform vacuum maintenance and update statistics
VACUUM (VERBOSE, ANALYZE);
4.1 Group 1
Maintenance Operations


Table 1 (page 41):
| Operation | Database Object | Purpose | Result |
| ANALYZE | dropboxed schema tables | Updates database statistics for query planning | Successful |


## Page 42

Remarks:
The ANALYZE and VACUUM operations were performed on the DropBoxed test database using the
PostgreSQL administrator account. The ANALYZE command updated database statistics, while
VACUUM reclaimed reusable storage from the complaints table. VACUUM (ANALYZE) was also
performed on the users table to maintain table health and update query planner statistics. Each command
was executed separately, and the command outputs were reviewed to verify completion.
4.2 Group 2
Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were performed on the Eventer test database to maintain
database statistics and reclaim reusable storage. Each maintenance command was executed separately,
and the command outputs were reviewed to verify successful completion.
4.4 Group 4
Maintenance Operations


Table 1 (page 42):
| VACUUM | dropboxed.complaints | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | dropboxed.users | Performs vacuum maintenance and updates table statistics. | Successful |


Table 2 (page 42):
| Operation | Database Object | Purpose | Result |
| ANALYZE | school_event_management_db schema tables | Updates database statistics for query planning | Successful |
| VACUUM | school_event_management_db.event | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | school_event_management_db.user_ account | Performs vacuum maintenance and updates table statistics | Successful |


## Page 43

Remarks:
The maintenance operations were completed on the HealthBridge database using the postgres account.
ANALYZE updated database statistics, VACUUM performed cleanup on the appointments table, and
VACUUM (ANALYZE) maintained the patients table and refreshed its statistics. Each command was
executed separately and completed without errors.
4.5 Group 5
Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were performed on the SHIORI Café database using the
postgres account. ANALYZE updated database statistics, while VACUUM maintained the reservation
table. VACUUM (ANALYZE) was also performed on the café table records used during reservation
testing. Each command was executed separately, and its output was checked to confirm successful
completion.
4.6 Group 6


Table 1 (page 43):
| Operation | Database Object | Purpose | Result |
| ANALYZE | Tables in grp03_projectdb | Updates database statistics for query planning. | Successful |
| VACUUM | public.appointments | Makes storage occupied by removable dead tuples reusable. | Successful |
| VACUUM (ANALYZE) | public.patients | Performs vacuum maintenance and updates table statistics. | Successful |


Table 2 (page 43):
| Operation | Database Object | Purpose | Result |
| ANALYZE | All tables in grp10_shioricafedb | Updates statistics used by the query planner | Successful |
| VACUUM | shioricafe_schema.reservation | Makes storage occupied by removable dead tuples reusable | Successful |
| VACUUM (ANALYZE) | shioricafe_schema."table" | Performs vacuum maintenance and updates table statistics | Successful |


## Page 44

Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were executed on the test database using the postgres account.
Each command was run separately because VACUUM cannot run inside a transaction block. The vehicle
table was vacuumed because it was updated during the Activity 4 tests, and the audit_log table was
vacuumed and analyzed because new test records were added to it. The command outputs were reviewed
to verify their completion.
4.7 Group 7
Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were executed on the test database using the postgres account.
Each command was run separately because VACUUM cannot run inside a transaction block. The
command outputs were reviewed to verify their completion.
4.8 Group 8
Maintenance Operations


Table 1 (page 44):
| Operation | Database Object | Purpose | Result |
| ANALYZE | car_rental_db public tables | Updates database statistics for query planning | Successful |
| VACUUM | public.vehicle | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.audit_log | Performs vacuum maintenance and updates table statistics | Successful |


Table 2 (page 44):
| Operation | Database Object | Purpose | Result |
| ANALYZE | grp07_applicantdb public tables | Updates database statistics for query planning | Successful |
| VACUUM | public.applicant | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.application | Performs vacuum maintenance and updates table statistics | Successful |


## Page 45

Remarks:
The ANALYZE and VACUUM operations were executed on the test database using the postgres account.
Each command was run separately because VACUUM cannot run inside a transaction block. The
command outputs were reviewed to verify their completion.
4.9 Group 9
Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were executed on the test database using the postgres account.
Each command was run separately because VACUUM cannot run inside a transaction block. The trainers
table was vacuumed because test records were inserted, updated, and deleted during Activity 4. The
command outputs were reviewed to verify completion.
4.10 Group 10
Maintenance Operations


Table 1 (page 45):
| Operation | Database Object | Purpose | Result |
| ANALYZE | catering_management_d b public tables | Updates database statistics for query planning | Successful |
| VACUUM | public.reservation | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.payment | Performs vacuum maintenance and updates table statistics | Successful |


Table 2 (page 45):
| Operation | Database Object | Purpose | Result |
| ANALYZE | grp99_gymdb public tables | Updates database statistics for query planning | Successful |
| VACUUM | public.trainers | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.members | Performs vacuum maintenance and updates table statistics | Successful |


Table 3 (page 45):
Operation Database Object Purpose Result


## Page 46

Remarks:
The ANALYZE and VACUUM operations were executed on the UniSync test database
(grp10_unisyncdb) using the PostgreSQL administrator account. Each maintenance command was run
separately because VACUUM cannot execute inside a transaction block. The venue table was vacuumed
following test data insertions and updates, while VACUUM (ANALYZE) was performed on the
registration table to maintain table health and ensure accurate query planner statistics. Command outputs
were verified to confirm successful completion.
4.11 Group 11
Maintenance Operations
Remarks:
The ANALYZE and VACUUM operations were executed on the ReserveIT test database using the
administrator account. Each maintenance command was run separately because VACUUM cannot
execute inside a transaction block. The room table was vacuumed following test data insertions and
updates during Activity 4, while VACUUM (ANALYZE) was performed on the reservation table to
maintain table health and ensure accurate query planner statistics. Command outputs were verified to
confirm successful completion.


Table 1 (page 46):
| ANALYZE | public schema tables | Updates database statistics for query planning | Successful |
| VACUUM | public.venue | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.registration | Performs vacuum maintenance and updates table statistics. | Successful |


Table 2 (page 46):
| Operation | Database Object | Purpose | Result |
| ANALYZE | public schema tables | Updates database statistics for query planning | Successful |
| VACUUM | public.room | Reclaims reusable storage from dead tuples and maintains table health | Successful |
| VACUUM (ANALYZE) | public.reservation | Performs vacuum maintenance and updates table statistics. | Successful |


## Page 47

4. ROUTINE DATABASE MAINTENANCE
The maintenance section applies three standard PostgreSQL operations to selected databases and tables. These
operations are complementary: ANALYZE refreshes planner statistics, VACUUM makes dead-tuple space reusable, and
VACUUM (ANALYZE) performs both tasks for the selected table. The report records successful execution for the listed
projects and identifies representative objects that were selected based on the earlier test activity.
4.1 ANALYZE
ANALYZE collects statistics about the distribution of values in table columns. PostgreSQL's query planner uses these
statistics to estimate how many rows a query will return and to compare possible execution strategies, such as a
sequential scan, index scan, or join method. If statistics are stale or missing, the planner may estimate row counts poorly
and choose a less efficient plan. ANALYZE does not change application records or create an index; it updates metadata
used for planning.
4.2 VACUUM
PostgreSQL uses multiversion concurrency control (MVCC), so UPDATE and DELETE operations can leave obsolete
row versions, commonly called dead tuples. VACUUM identifies versions that are no longer visible to any active
transaction and makes their space reusable by future writes. Ordinary VACUUM generally does not return all reclaimed
space to the operating system; it makes that space available for reuse within the relation. It also helps prevent transaction
ID wraparound when run as part of regular database maintenance.
4.3 VACUUM (ANALYZE)
VACUUM (ANALYZE) combines cleanup with a statistics refresh. It is useful after a table has experienced substantial
inserts, updates, or deletes because both physical maintenance and updated planner information may be beneficial. The
report applies it to representative tables such as users, patients, user_account, reservation, audit_log, application,
payment, members, registration, and reservation, depending on the project.
4.4 Why commands were run separately
The report notes that VACUUM was executed separately because PostgreSQL does not permit ordinary VACUUM to
run inside a transaction block. Running the commands individually also makes the result of each operation easier to
verify and document. The command output should be retained as evidence, and the selected table should be connected to
a reason such as recent test inserts, updates, or deletes.
4.5 Maintenance interpretation by project
For DropBoxed, ANALYZE refreshed statistics across the dropboxed schema, VACUUM maintained complaints, and
VACUUM (ANALYZE) maintained users. For Eventer, the same pattern was applied to the event and user_account
tables. HealthBridge refreshed statistics across grp03_projectdb, vacuumed appointments, and vacuumed/analyzed
patients. SHIORICafe refreshed statistics across its database, vacuumed reservation, and vacuumed/analyzed the quoted
table object. Car Rental maintained vehicle and audit_log after test activity. Applicant Management maintained
applicant and application. Catering maintained reservation and payment. Batumbakal Gym maintained trainers and
members after test records were inserted, updated, and deleted. UniSync maintained venue and registration, while
ReserveIT maintained room and reservation.
These operations were reported as successful. However, the report does not include before-and-after measurements of
dead tuples, table size, or planner estimates for every maintenance operation. Therefore, the evidence supports that the
commands completed, but it does not quantify a storage reduction or a performance improvement for every database. A
future maintenance report could capture pg_stat_user_tables values, relation sizes, and the execution plan both before
and after ANALYZE.
4.6 Operational considerations
Routine maintenance should normally be scheduled or handled by PostgreSQL autovacuum and autoanalyze, with
manual operations used when justified by workload or observed statistics. Manual VACUUM should not be treated as a
substitute for a properly configured autovacuum process. Excessively frequent manual maintenance can consume
resources without providing meaningful benefit. The correct practice is to observe dead tuples, analyze activity, check
autovacuum behavior, and choose a proportionate maintenance action.
6


## Page 48

QUERY PERFORMANCE ANALYSIS
This section presents the execution plan of one meaningful SELECT query from each project and
identifies possible performance improvements.
5.1 Group 1
Query Analysis
Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve complaint
records with a Pending status. This approach is appropriate for the current database size because scanning
the tables directly is efficient when only a small number of records are stored.
Recommendation:
No additional index is immediately required because the current tables are relatively small. Running
ANALYZE regularly is recommended to maintain accurate database statistics and monitor query
performance as complaint records increase.
Query Evidence
Figure 5. Selected SQL query.


Table 1 (page 48):
| Item | Observation |
| Selected Table | dropboxed.complaints (joined with dropboxed.complaint_categories and dropboxed.locations) |
| Search Condition | status = 'Pending' |
| Scan Type | Sequential Scan with Hash Joins |
| Estimated Rows | 3 rows |
| Actual Execution Time | 0.092 ms |
| Performance Observation | PostgreSQL performs sequential scans and hash joins to retrieve complaint records. This is reasonable for the current small database size. |


## Page 49

Figure 6. EXPLAIN execution plan.
5.2 Group 2
Query Analysis
Performance Interpretation:


Table 1 (page 49):
| Item | Observation |
| Selected Table | school_event_management_db.event |
| Search Condition | None; retrieves event records |
| Scan Type | Sequential Scan (Seq Scan) |
| Estimated Rows | 220 rows |
| Actual Execution Time | 0.089 ms |
| Performance Observation | PostgreSQL performed a sequential scan of the event table. The query returned 0 actual rows and completed in 0.089 ms, indicating fast execution. |


## Page 50

Both queries used Sequential Scans and executed in less than one millisecond. The event table returned 0
rows, while the user_account table returned 2 rows. The results indicate fast query execution for the
current database size.
Recommendation:
No immediate indexing is required because both queries executed quickly. Continue monitoring query
performance and update database statistics regularly using ANALYZE.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.
5.4 Group 4
Query Analysis


Table 1 (page 50):
| Item | Observation |
| Selected Tables | public.appointments joined with public.doctors |
| Search Condition | No WHERE filter; matches appointments to doctors using doctor_id |
| Scan Type | Sequential Scans with a Hash Join |
| Estimated Rows | 2 rows |


## Page 51

Performance Interpretation:
The query retrieved two appointments with their assigned doctors in 0.105 ms. PostgreSQL used
sequential scans and a hash join, which were efficient for the small tables tested. The execution used two
shared-buffer hits, indicating that the required data pages were already cached. These results show fast
execution for the current dataset.
Recommendation:
No additional index is justified by this test alone. Continue updating statistics through ANALYZE and
monitoring this query as appointment and doctor records increase. Performance should be reassessed with
a larger dataset.
Query Evidence
Figure 1. HealthBridge appointment records with assigned doctors.
Figure 2. Execution plan showing sequential scans and a hash join, with an execution time of 0.105 ms.


Table 1 (page 51):
| Actual Rows Returned | 2 rows |
| Planning Time | 0.190 ms |
| Actual Execution Time | 0.105 ms |
| Performance Observation | PostgreSQL scanned 2 appointment records and 3 doctor records, returning 2 matching appointments. The estimated row count matched the actual result. |


## Page 52

5.5 Group 5
Query Analysis
Performance Interpretation:


Table 1 (page 52):
| Item | Observation |
| Selected Table | shioricafe_schema.menu_item, joined with shioricafe_schema.category |
| Search Condition | is_active = TRUE and stock_status = 'In Stock' |
| Scan Type | Sequential Scans with a Hash Join |
| Estimated Rows | 8 rows |
| Actual Rows | 8 rows |
| Actual Execution Time | 0.041 ms |
| Item | Observation |
| Performance Observation | The estimated and actual row counts matched. The query retrieved eight available menu items quickly, using cached data pages. |


## Page 53

PostgreSQL scanned the menu item and category tables sequentially and combined their records using a
hash join. The query returned eight rows in 0.041 milliseconds, matching the estimated row count. This
approach is reasonable for the current small dataset, where all eight menu items meet the search
conditions.
Recommendation:
No additional index is immediately justified by this result. Continue routine ANALYZE maintenance and
reassess query performance as the menu grows. The measured execution time reflects this small dataset
and should not be treated as a guarantee for larger workloads.
Query Evidence
Figure 1. Available menu items and their categories in SHIORI Café.
Figure 2. Execution plan for retrieving available SHIORI Café menu items.


## Page 54

5.6 Group 6
Query Analysis
Performance Interpretation:


Table 1 (page 54):
| Item | Observation |
| Selected Table | public.vehicle (joined with public.vehicle_category) |
| Search Condition | status = ‘Available’ |
| Scan Type | Sequential Scan with Hash Join |
| Estimated Rows | 8 |
| Actual Execution Time | 0.118 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the planner chose a sequential scan because all 8 vehicles matched the condition |


## Page 55

The execution plan shows that PostgreSQL uses sequential scans on the vehicle and vehicle_category
tables and joins them with a hash join. Before ANALYZE was run, the planner estimated only 1 matching
vehicle and used an Index Scan on idx_vehicle_status. After the statistics were updated, the planner
correctly estimated all 8 vehicles and chose a sequential scan, since reading the whole table is more
efficient when every row matches the condition. Both executions completed in less than 1 millisecond, so
the difference in execution time is not significant.
Recommendation:
No new index is required because idx_vehicle_status already exists and will be used once the vehicle
table grows and fewer vehicles share the same status. Running ANALYZE regularly is recommended so
the query planner works with accurate statistics.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.
5.7 Group 7
Query Analysis


## Page 56

Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve the
applications under review, and the estimated row counts matched the actual results. Before ANALYZE
was run, the planner overestimated the rows and used a Bitmap Index Scan on idx_application_status,
which took 0.204 ms. With accurate statistics, the planner determined that reading the small application
table directly is faster than using the index, reducing the execution time to 0.095 ms.
Recommendation:
No new index is required because idx_application_status already exists on the filtered column and will be
used automatically as the number of applications grows. Running ANALYZE regularly is recommended
so the query planner works with accurate statistics.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.


Table 1 (page 56):
| Item | Observation |
| Selected Table | public.application (joined with public.applicant and public.position) |
| Search Condition | status_id = 2 (Under Review) |
| Scan Type | Sequential Scan with Hash Join |
| Estimated Rows | 3 |
| Actual Execution Time | 0.095 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the planner chose a sequential scan because the tables are small |


## Page 57

5.8 Group 8
Query Analysis
Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve the
applications under review, and the estimated row counts matched the actual results. Before ANALYZE
was run, the planner overestimated the rows and used a Bitmap Index Scan on idx_application_status,
which took 0.204 ms. With accurate statistics, the planner determined that reading the small application
table directly is faster than using the index, reducing the execution time to 0.095 ms.


Table 1 (page 57):
| Item | Observation |
| Selected Table | public.reservation (joined with customer and package) |
| Search Condition | status = ‘Pending’ |
| Scan Type | Sequential Scan on reservation, with Nested Loop joins that use Index Scans on customer_pkey and package_pkey |
| Estimated Rows | 1 |
| Actual Execution Time | 0.063 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the planner chose a sequential scan because the tables are small |


## Page 58

Recommendation:
No new index is required because idx_application_status already exists on the filtered column and will be
used automatically as the number of applications grows. Running ANALYZE regularly is recommended
so the query planner works with accurate statistics.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.
5.9 Group 9
Query Analysis


Table 1 (page 58):
| Item | Observation |
| Selected Table | public.memberships (joined with public.members and public.membership_plans) |
| Search Condition | status = ‘Active’ |
| Scan Type | Sequential Scan with Hash Join |
| Estimated Rows | 4 |


## Page 59

Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve the active
membership records from the three tables. The estimated row count of 4 matched the actual row count of
4, indicating that the query planner provided an accurate estimate. PostgreSQL performed sequential
scans on the memberships, members, and membership_plans tables, filtering out 2 inactive memberships.
The query completed with an execution time of 0.073 ms, showing efficient performance for the current
dataset.
Recommendation:
No new index is required because the existing partial index, unique_active_membership, already covers
active memberships based on the member_id column. Since the tables currently contain a small number
of records, sequential scans are more efficient than using an index. Running ANALYZE regularly is
recommended to maintain accurate table statistics as the database grows. Routine VACUUM maintenance
and performance monitoring should also be continued.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.


Table 1 (page 59):
| Actual Execution Time | 0.073 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the planner chose a sequential scan because the tables are small |


## Page 60

5.10 Group 10
Query Analysis
Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve active event
records across the joined tables. The estimated row count closely matched the actual row count,
confirming that the query planner operated with accurate statistics. The query completed with an
execution time of 0.037 ms, demonstrating efficient performance for the current dataset size.


Table 1 (page 60):
| Item | Observation |
| Selected Table | public.event (joined with public.venue and public.organization) |
| Search Condition | status = 'active' |
| Scan Type | Sequential Scan with Hash Joins |
| Estimated Rows | 51 rows |
| Actual Execution Time | 0.037 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the query planner chose sequential scans because the tables contain a small number of test records. |


## Page 61

Recommendation:
No new index is required immediately because the tables are relatively small and sequential scans execute
sub-millisecond. Running ANALYZE regularly is recommended to keep query planner statistics accurate
as event and registration records increase. Continue routine VACUUM maintenance and performance
monitoring.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.
5.11 Group 11
Query Analysis


Table 1 (page 61):
| Item | Observation |
| Selected Table | public.reservation (joined with public.room and public.app_user) |
| Search Condition | status = 'APPROVED' |


## Page 62

Performance Interpretation:
The execution plan shows that PostgreSQL uses sequential scans and hash joins to retrieve approved
reservation records across the joined tables. The estimated row count closely matched the actual row
count, confirming that the query planner operated with accurate statistics. The query completed with an
execution time of 0.084 ms, demonstrating efficient performance for the current dataset size.
Recommendation:
No new index is required immediately because the tables are relatively small and sequential scans execute
sub-millisecond. Running ANALYZE regularly is recommended to keep query planner statistics accurate
as reservation records increase. Continue routine VACUUM maintenance and performance monitoring.
Query Evidence
Figure 5. Selected SQL query.
Figure 6. EXPLAIN execution plan.


Table 1 (page 62):
| Scan Type | Sequential Scan with Hash Joins |
| Estimated Rows | 4 rows |
| Actual Execution Time | 0.084 ms |
| Performance Observation | Estimated rows matched the actual rows after ANALYZE; the planner chose sequential scans because the tables contain a small number of test records. |


## Page 63

5. QUERY PERFORMANCE ANALYSIS
The query-performance section examines one representative SELECT query from each project. The execution plan
describes how PostgreSQL chose to retrieve and combine rows. A sequential scan reads the table's pages directly; an
index scan uses an index to locate matching rows; a bitmap scan collects matching tuple locations before visiting table
pages; and join methods such as Hash Join or Nested Loop combine rows from related tables. No scan type is
universally best. The planner selects a strategy based on estimated cost, table size, data distribution, available indexes,
and current statistics.
5.1 Understanding the measured values
Estimated rows are the planner's prediction of how many rows a plan node will emit. Actual rows are measured when
EXPLAIN ANALYZE executes the query. A close match suggests that the planner's statistics are useful for that query.
Planning time measures the time spent selecting a plan, while execution time measures the time spent running it.
Shared-buffer hits indicate that requested pages were already in PostgreSQL's shared buffer cache. Very small execution
times on test databases should be treated as baseline observations rather than production guarantees.
Group 1 – DropBoxed
The selected query joins complaints with complaint_categories and locations and filters for status = 'Pending'.
PostgreSQL used sequential scans with hash joins, estimated three rows, and completed in approximately 0.092
milliseconds. With small tables, reading the tables directly and building a small hash table can cost less than using an
index. No additional index is justified by this measurement alone. The team should continue ANALYZE and repeat the
measurement as complaint volume increases.
Group 2 – Eventer
The selected event query used a sequential scan and completed in approximately 0.089 milliseconds. The report states
that the query returned zero actual rows, while a second user_account query returned two rows. The short duration is
consistent with a small test database, but the zero-row result means the event query did not demonstrate retrieval of
populated event records. The team should verify that the intended sample data exists and repeat the query with
representative rows before drawing conclusions about real event retrieval. No immediate index is justified from the
current evidence.
Group 4 – HealthBridge
The query joins appointments to doctors through doctor_id and returned two rows. PostgreSQL used sequential scans
and a hash join, with estimated and actual rows both equal to two. Planning time was approximately 0.190 milliseconds
and execution time was approximately 0.105 milliseconds. Two shared-buffer hits indicate that the relevant pages were
already cached. For the small data set, the plan is reasonable. An index should be considered only if future filtering or
join patterns and larger data volumes demonstrate a measurable benefit.
Group 5 – SHIORICafe
The selected query joins menu_item with category and filters for active menu items whose stock_status is In Stock. The
plan used sequential scans and a hash join, estimated eight rows, and returned eight rows in approximately 0.041
milliseconds. The estimated and actual row counts matched, which indicates that the planner had useful statistics for this
query. Because the tables are small and all matching records were retrieved quickly, no additional index is immediately
required. The query should be reassessed as menu and category data increase.
Group 6 – Car Rental Management System
The selected query joins vehicle with vehicle_category and filters for status = 'Available'. After ANALYZE, the planner
estimated eight rows and chose sequential scans with a hash join. The report explains that before ANALYZE the planner
estimated only one matching vehicle and selected an index scan using idx_vehicle_status. Once statistics were refreshed,
PostgreSQL recognized that all eight vehicles matched and that reading the table directly was cheaper. This illustrates
why an index is not always faster: when most rows match, a sequential scan can be more efficient. The existing index
can remain useful when the table grows and the filter becomes more selective.
Group 7 – Applicant Management System
7


## Page 64

The selected query joins application, applicant, and position and filters status_id = 2, representing Under Review. After
ANALYZE, PostgreSQL estimated three rows and used sequential scans with a hash join. The report compares this with
an earlier plan that overestimated rows and used a Bitmap Index Scan on idx_application_status, taking approximately
0.204 milliseconds. With refreshed statistics, the execution took approximately 0.095 milliseconds. The existing index is
already available and may become more useful as the application table grows. No new index is required solely on the
basis of the current small test set.
Group 8 – Catering Management System
The selected query joins reservation with customer and package and filters status = 'Pending'. The plan summary reports
a sequential scan on reservation and nested-loop joins using primary-key index scans on customer_pkey and
package_pkey. It estimated one row and completed in approximately 0.063 milliseconds. This plan is consistent with a
small reservation table and efficient lookups of the related customer and package rows. Importantly, the original report's
written interpretation and recommendation under Group 8 repeat the Applicant Management discussion about
application status, idx_application_status, and a 0.204-to-0.095 millisecond comparison. That text does not match the
Catering query described in the table. The correct interpretation is the reservation/customer/package plan summarized
here; the Group 8 paragraph should be corrected in the original report before submission.
Group 9 – Batumbakal Gym
The selected query joins memberships with members and membership_plans and filters status = 'Active'. PostgreSQL
used sequential scans and a hash join, estimated four rows, and returned four rows in approximately 0.073 milliseconds.
The report notes that the estimate matched the actual result and that an existing partial unique index,
unique_active_membership, already supports the active-membership rule by member_id. With only a few rows, a
sequential scan is reasonable. As the database grows, the existing index and query plan should be reassessed rather than
creating a duplicate index.
Group 10 – UniSync
The selected query joins event with venue and organization and filters status = 'active'. PostgreSQL used sequential
scans with hash joins, estimated 51 rows, and completed in approximately 0.037 milliseconds. The report states that
estimated and actual rows matched after ANALYZE. This suggests that the planner's estimates were accurate for the
current test data. No additional index is immediately justified, but event and registration growth should be monitored and
statistics refreshed.
Group 11 – ReserveIT
The selected query joins reservation with room and app_user and filters status = 'APPROVED'. PostgreSQL used
sequential scans with hash joins, estimated four rows, and completed in approximately 0.084 milliseconds. The estimate
was reported to match the actual rows. For the small dataset, the plan is efficient. Routine ANALYZE and VACUUM
should continue, and the plan should be reviewed again when reservation volume increases.
5.1 Overall performance conclusion
The tested queries generally completed in less than one millisecond and used sequential scans and hash joins for small
tables. These choices are not evidence of poor indexing. PostgreSQL often prefers a sequential scan when a table is
small or when a large proportion of its rows match the filter. The Car Rental and Applicant Management examples show
that updated statistics can change the planner's decision and improve estimates. The most important follow-up is to
correct the copied Group 8 interpretation, verify the zero-row Eventer result, and repeat tests with representative data as
each system grows.
8


## Page 65

FEEDBACK
This section documents the findings and recommendations communicated to the respective project
groups.


Table 1 (page 65):
| Group | Findings or Recommendations Sent |
| Group 1 | Recommended continuing routine database maintenance, updating query planner statistics using ANALYZE, and monitoring complaint records and database activity as the application grows. |
| Group 2 | Both tested queries performed well. Maintain updated database statistics and monitor query performance as the database grows. |
| Group 4 | Recommended verifying the hb_app credentials following the recorded authentication failures and reviewing its DELETE permission on backup records. Continue routine ANALYZE and VACUUM maintenance, and monitor logs and query performance as patient and appointment records increase. |
| Group 5 | The tested menu query performed well. Recommended keeping identity sequences aligned with existing records to prevent duplicate ID errors, updating statistics through ANALYZE, and continuing routine VACUUM maintenance and log monitoring as the database grows. |
| Group 6 | Recommended fixing the statement order in schema.sql that caused SQL errors in the logs, running ANALYZE regularly to keep query planner statistics accurate, and continuing routine VACUUM maintenance and monitoring |


## Page 66

6. FEEDBACK, PRIORITIZED RECOMMENDATIONS, AND FINAL
EVALUATION
The feedback section records recommendations sent to each project owner. These recommendations connect the
observed health, log, maintenance, and query-plan results to practical next steps. The following evaluation explains why
the recommendations matter and separates immediate corrective work from routine follow-up.
Group 1 – DropBoxed
Continue routine ANALYZE and monitor complaint volume, database activity, and query response as the system grows.
Confirm that the proposed read-only account has actually been created and tested if the project intends to use it; the
current health inspection used postgres.
Group 2 – Eventer
Use psql for psql-specific meta-commands, close active connections before dropping or recreating a database, and
correct identity-column INSERT statements. Continue ANALYZE and monitor connection-pool behavior. Verify that
the event query is tested against populated sample events.
Group 4 – HealthBridge
Verify hb_app credentials and reconcile the authentication failures with the role inventory. Review the runtime account's
DELETE permission on backup records and the required access to appointment_details. Keep routine
ANALYZE/VACUUM and log monitoring in place.
Group 5 – SHIORICafe
Synchronize identity sequences after seed data or manual ID insertion, execute complete dollar-quoted SQL blocks, and
roll back failed transactions before continuing. Retain the reservation-overlap constraint and present a clear
booking-conflict message in the application. Improve log context so shared-server authentication entries can be
associated with a database and account.
Group 6 – Car Rental Management System
Correct the schema creation order for foreign keys, qualify objects with their schema where search_path may be
changed, and follow up on the missing payment_received_by_fkey with the project owners. Continue statistics updates,
routine vacuuming, and log review.
Group 7 – Applicant Management System
Resolve the result/results column mismatch consistently across schema and seed scripts. Keep ANALYZE current and
maintain applicant and application tables through routine VACUUM. Review constraint failures to ensure they arise
only from invalid test data rather than ordinary application workflows.
Group 8 – Catering Management System
Continue ANALYZE and routine VACUUM on reservation, customer, and payment tables. Ensure runtime roles have
required sequence privileges. Handle foreign-key deletion errors in the application layer so users receive meaningful
messages rather than raw HTTP 500 responses. Correct the copied Group 8 performance interpretation in the report.
Group 9 – Batumbakal Gym
Replace the application's postgres connection with a dedicated least-privilege runtime account, remove any hardcoded
fallback database password from application.properties, and handle foreign-key violations gracefully. Validate numeric
input ranges and continue routine maintenance. Reconcile the database name shown in the monitoring summary and
health section.
Group 10 – UniSync
Continue ANALYZE and VACUUM, monitor event and registration growth, and ensure that application requests use
unisync_app rather than a database-owner or administrator account.
Group 11 – ReserveIT
9


## Page 67

Continue ANALYZE and VACUUM, monitor reservation growth, and retain the separation between owner, runtime,
reporting, and maintenance accounts. Review minor schema and constraint errors to prevent them from recurring in
normal use.
6.1 Overall assessment
The activity demonstrates a repeatable monitoring workflow: connect to each database, inspect its current state and
roles, review available logs, select proportionate maintenance operations, analyze a representative query, and
communicate recommendations to the owning group. The strongest results are the generally successful database
connections, the completion of the documented maintenance operations, and the low execution times observed for the
selected small-dataset queries.
The report also identifies issues that should not be hidden by a general statement that all databases are healthy.
HealthBridge has hb_app authentication failures to investigate. SHIORICafe has incomplete SQL and
sequence-alignment issues, although its overlap constraint and permission restrictions worked as intended. Car Rental
has a foreign-key creation issue to follow up. Batumbakal Gym still uses a superuser application connection. Catering's
written query interpretation contains copied text from another project. Eventer's selected query returned zero rows.
These findings should remain explicit because they affect the reliability of the conclusions.
6.2 Technical and editorial checks before submission
(cid:127) Correct the Group 9 database name inconsistency: the project summary lists grp99_gymdb, while the health section
contains grp02_event_management_db in one place. Verify the actual database name from the connection and
screenshots.
(cid:127) Correct the Group 8 query-performance interpretation and recommendation, which currently repeat Group 7 Applicant
Management content rather than explaining the Catering reservation query.
(cid:127) Check the repeated section numbering in the log-review pages, where Group 5 is labelled 3.5 more than once and project
numbering skips Group 3 because no Group 3 project is listed.
(cid:127) Verify that the Eventer query's zero-row result is intentional and that sample event records were loaded before
interpreting performance.
(cid:127) Reconcile HealthBridge's six hb_app authentication failures with the successful role inventory and the backend's current
connection settings.
(cid:127) Keep the Batumbakal Gym superuser-connection limitation explicit until a dedicated runtime role is implemented and
tested.
(cid:127) Do not claim that maintenance reduced table size or improved every query unless before-and-after measurements are
added.
(cid:127) Check screenshots and logs for credentials, and ensure feedback dates or evidence of communication are included if
required by the instructor.
6.3 Conclusion
Activity 5 shows that database administration is an ongoing process rather than a one-time setup task. Monitoring
provides a view of availability, sessions, queries, and account configuration. Log review helps distinguish configuration
mistakes, application defects, integrity protections, and expected access denials. ANALYZE and VACUUM maintain
the information and reusable storage that PostgreSQL needs for efficient operation. Execution plans explain how
PostgreSQL retrieves data and whether an index is useful for the current workload.
The evidence indicates that the monitored databases were generally accessible and that the selected queries performed
quickly on the available test data. At the same time, the findings show why database health must be interpreted carefully:
successful connectivity does not prove least privilege, a denied operation may be a successful security test, and a fast
query on a small dataset does not predict production performance. The most valuable outcome is a documented set of
specific follow-up actions that each project owner can use to improve reliability, security, and maintainability.
AI USAGE DECLARATION – EXPLANATION
The original declaration states that ChatGPT assisted with understanding PostgreSQL monitoring, log analysis,
maintenance commands, and query execution plans, while Claude assisted with interpreting health information,
identifying possible SQL errors, and preparing performance recommendations. It also states that the suggestions were
10


## Page 68

reviewed against PostgreSQL logs, execution plans, maintenance outputs, and database results. The group should ensure
that this declaration accurately reflects the tools actually used and that every submitted technical conclusion has been
checked against its own evidence.
11


## Page 69

AI USAGE DECLARATION


Table 1 (page 69):
| Group 7 | Recommended fixing the result/results column mismatch that caused repeated SQL errors in the logs, running ANALYZE regularly to keep query planner statistics accurate, and continuing routine VACUUM maintenance and monitoring |
| Group 8 | Recommended maintaining database statistics using ANALYZE, performing routine VACUUM maintenance on active tables (reservation, customer, payment), ensuring identity sequence permissions are granted to application runtime roles (GRANT USAGE ON ALL SEQUENCES), and handling foreign key deletion constraint errors gracefully in the application layer |
| Group 9 | Recommended handling foreign key errors when deleting records that are still referenced (the interface currently returns a raw HTTP 500), using a dedicated least-privilege application account instead of connecting as postgres, removing the hardcoded fallback database password from application.properties, running ANALYZE regularly, and continuing routine VACUUM maintenance and monitoring. |
| Group 10 | Recommended maintaining updated database statistics using ANALYZE, continuing routine VACUUM maintenance, monitoring query performance as event and registration records increase, and ensuring proper least-privilege role usage. |
| Group 11 | Recommended continuing routine database maintenance, updating query planner statistics regularly using ANALYZE, maintaining table health via VACUUM, and monitoring reservation records and database activity as the system grows. |


Table 2 (page 69):
| AI Tool | Purpose / Task | Validation and Modifications |
| ChatGPT | Assisted in understanding PostgreSQL monitoring, log analysis, routine database maintenance, and query execution plans. | Reviewed suggested commands and validated results using PostgreSQL |
| Claude | Assisted in interpreting database health information, identifying possible SQL errors, and preparing database performance recommendations. | Reviewed the suggested interpretations and compared them with available PostgreSQL logs, execution plans, and maintenance outputs. |
