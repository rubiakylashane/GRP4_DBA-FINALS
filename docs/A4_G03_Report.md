# A4_G03_Report


## Page 1

ACTIVITY 4
Database Users, Roles,
Privileges, and Access Control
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

DATABASE SETUP AND ASSESSMENT
This section documents the setup of the Activity 3 applications from the other ten groups. Each
application was cloned from its respective repository and configured using a separate PostgreSQL
database.
1.1 Project Setup Summary
1.2 Database Objects


Table 1 (page 2):
| Group | Project Name | Database Name | Setup Status |
| Group 1 | DropBoxed: An Environmental Complaint Application for Household Water Quality Monitoring in San Pedro | dropboxed_db | Success |
| Group 2 | Eventer: A High School Event Management System (HSEMS) | grp02_event_managem ent_db | Success |
| Group 4 | HealthBridge Clinic Management System (HBCMS) | grp03_projectdb | Success |
| Group 5 | SHIORIcafe | grp10_shioricafedb | Success |
| Group 6 | Car Rental Management System | car_rental_db | Success |
| Group 7 | Applicant Management System (AMS) | grp07_applicantdb | Success |
| Group | Project Name | Database Name | Setup Status |
| Group 8 | Catering Management System | catering_management_ db | Success |
| Group 9 | Batumbakal Gym Membership Management System | grp99_gymdb | Success |
| Group 10 | UniSync: A University Event Scheduling and Registration System | grp10_unisyncdb | Success |
| Group 11 | ReserveIT-Classroom-and-Material-Res ervation-System | ReserveIT | Success |


Table 2 (page 2):
Group Schema Tables Sequences Views / Other Objects


## Page 3


Table 1 (page 3):
| Group 1 | dropboxed | users, staff, complaint_categ ories, locations, complaints, complaint_assign ments, status_logs, attachments | users_user_id_seq staff_staff_id_seq complaint_categories_category_ id_seq locations_location_id_seq complaints_complaint_id_seq complaint_assignments_assign ment_id_seq status_logs_status_log_id_seq attachments_attachment_id_seq | 10 indexes, 8 primary keys, 8 foreign keys, 4 unique constraints, 9 check constraints, schema and table comments. No views, functions or triggers. |
| Group 2 | school_ev ent_mana gement_d b | role, user_account, venue, participant, event, event_schedule, event_assignmen t, attendance, audit_log | Role_role_id_seq user_account_user_id_seq venue_venue_id_seq participant_participant_id_seq event_event_id_seq event_schedule_schedule_id_se q event_assignment_assignment_i d_seq attendance_attendance_id_seq audit_log_log_id_seq | 25 indexes, 9 primary keys, 8 foreign keys, 4 unique constraints, 2 case-insensitive unique indexes, 8 check constraints, 1 exclusion constraint.. No views, functions or triggers. |
| Group 4 | public | specialties, doctors, patients, appointments, medical_notes, prescriptions, staff_users, staff_password_r esets, patient_password _resets, deleted_records, billing | specialties_specialty_id_seq, doctors_doctor_id_seq, patients_patient_id_seq, appointments_appointment_id_s eq, medical_notes_note_id_seq, prescriptions_prescription_id_se q, staff_users_user_id_seq, staff_password_resets_reset_id_ seq, patient_password_resets_reset_i d_seq, deleted_records_record_id_seq, billing_bill_id_seq | 22 indexes (including primary key and unique-constraint indexes), 11 primary keys, 9 foreign keys, 4 unique constraints, 5 separately created unique indexes, 8 check constraints, and 2 views. Uses the pgcrypto extension. No application-defined functions or triggers in the reviewed SQL files. |
| Group 5 | shioricafe _schema | customer, staff, table, category, menu_item, | customer_customer_id_seq, staff_staff_id_seq, table_table_id_seq, category_category_id_seq, menu_item_menu_item_id_seq, | 49 indexes in total, including indexes supporting constraints; 17 primary keys, 24 foreign keys, 7 unique |


## Page 4


Table 1 (page 4):
|  |  | reservation, order, order_item, order_discount, order_discount_a llocation, store_credit_ledg er, payment_attempt , payment_transact ion, payment_refund, payment_refund_ item_allocation, payment_reversa l, provider_event | reservation_reservation_id_seq, order_order_id_seq, order_item_order_item_id_seq, order_discount_order_discount_ id_seq, order_discount_allocation_order _discount_allocation_id_seq, store_credit_ledger_store_credit _ledger_id_seq, payment_attempt_payment_atte mpt_id_seq, payment_transaction_payment_t ransaction_id_seq, payment_refund_payment_refu nd_id_seq, payment_refund_item_allocatio _payment_refund_item_allocati o_seq, payment_reversal_payment_rev ersal_id_seq, provider_event_provider_event _id_seq | constraints, 57 check constraints, and 1 exclusion constraint. Includes 4 separately created unique indexes, 3 views, 3 trigger functions, and 4 application triggers. Uses the btree_gist extension. |
| Group 6 | public | audit_log, cancellation, customer, damage_fee, damage_incident, driver_license, inspection_item, inspection_photo , payment, rental, rental_rate, rental_terms, staff, vehicle, vehicle_category, vehicle_inspectio n, vehicle_maintena nce | audit_log_audit_id_seq, cancellation_cancellation_id_se q, customer_customer_id_seq, damage_fee_damage_fee_id_se q, damage_incident_damage_id_se q, driver_license_license_id_seq, inspection_item_item_id_seq, inspection_photo_photo_id_seq, payment_payment_id_seq, rental_rate_rate_id_seq, rental_rental_id_seq, rental_terms_terms_id_seq, staff_staff_id_seq, vehicle_category_category_id_s eq, vehicle_inspection_inspection_i d_seq, vehicle_maintenance_maintena | No views; indexes: idx_audit_datetime, idx_audit_staff, idx_damage_fee_statu s, idx_license_customer, idx_license_status, idx_maintenance_vehi cle, idx_payment_status, idx_rental_customer, idx_rental_dates, idx_rental_status, idx_rental_vehicle, idx_vehicle_status |


## Page 5


Table 1 (page 5):
|  |  |  | nce_id_seq, vehicle_vehicle_id_seq |  |
| Group 7 | public | department, position, applicant, application_statu s, application, interview, requirement, applicant_require ment | department_department_id_seq, position_position_id_seq, applicant_applicant_id_seq, application_status_status_id_se q, application_application_id_seq, interview_interview_id_seq, requirement_requirement_id_se q | No views; indexes: idx_position_departme nt, idx_application_positi on, idx_application_status, idx_interview_applicat ion, idx_interview_date, idx_appreq_requireme nt, idx_applicant_last_na me |
| Group 8 | public | customer, package, menu_item, employee, inventory, reservation, payment, reservation_men u, event_assignmen t, cancellation, admin | customer_customer_id_seq, package_package_id_seq, menu_item_menu_item_id_seq, employee_employee_id_seq, inventory_inventory_id_seq, reservation_reservation_id_seq, payment_payment_id_seq, cancellation_cancellation_id_se q, admin_admin_id_seq | 14 indexes, 11 primary keys, 8 foreign keys, 3 unique constraints, 8 check constraints. No views, functions, or triggers. |
| Group 9 | public | trainers, members, membership_pla ns, memberships, payments, classes, class_enrollment s, attendance | trainers_trainer_id_seq, members_member_id_seq, membership_plans_plan_id_seq , memberships_membership_id_s eq, payments_payment_id_seq, classes_class_id_seq, attendance_attendance_id_seq | 11 indexes, 8 primary keys, 8 foreign keys, 2 unique constraints, 6 check constraints. No views, functions or triggers. |
| Group 10 | public | ACCOUNT, ORGANIZATIO N, MEMBERSHIP, EVENT, | account_account_id_seq, organization_organization_id_se q, membership_membership_id_se q, event_event_id_seq, | 8 primary keys, foreign keys, unique constraints, indexes, sequences, check constraints. No custom |


## Page 6

1.3 Database Setup Evidence
Group 1 – DropBoxed
Figure 1. PostgreSQL database creation and initialization.
Figure 2. Database tables and objects displayed in pgAdmin.
Group 2 – Eventer: A High School Event Management System (HSEMS)


Table 1 (page 6):
|  |  | VENUE, EVENT_SCHED ULE, REGISTRATIO N, NOTIFICATION | venue_venue_id_seq, event_schedule_event_schedule _id_seq, registration_registration_id_seq, notification_notification_id_seq | views, functions, or triggers. |
| Group 11 | public | app_user, department, material, penalty, reservation, reservation_mate rial, room, staff | app_user_user_id_seq, department_department_id_seq, material_material_id_seq, penalty_penalty_id_seq, reservation_reservation_id_seq, room_room_id_seq, staff_staff_id_seq | 11 indexes, 8 primary keys, 7 foreign keys, 6 unique constraints, 20 check constraints. No views, functions or triggers. |


## Page 7

EXPANDED WRITTEN EXPLANATIONS
1. DATABASE SETUP AND ASSESSMENT
This part of the activity establishes a separate PostgreSQL environment for each of the ten projects assigned to the
group. Keeping the databases separate prevents one application’s tables, sequences, and permissions from being
mixed with another project’s data. The setup summary on page 2 records the database name and reports a successful
setup for each project. The screenshots on pages 6–14 provide visual evidence that the databases were registered in
pgAdmin and that their schemas and table collections were visible after initialization.
1.1 Meaning of the database inventory
The database-object inventory on pages 2–6 is more than a list of names. It identifies the structures that later
access-control rules must protect. A schema is a namespace that groups related database objects. A table stores
application records, while a sequence supplies generated numeric identifiers, commonly used by serial or identity
columns. Indexes support data retrieval and enforce certain uniqueness rules. Primary keys identify rows, foreign keys
maintain relationships between tables, and CHECK or UNIQUE constraints help prevent invalid or duplicate data.
Views provide predefined query results, while triggers execute database-side actions in response to selected table
events.
The inventory is important when granting privileges because permissions on a table do not automatically cover every
related object. For example, an account may have permission to INSERT a row but still receive a
sequence-permission error when PostgreSQL attempts to generate the row’s identifier. The Catering Management
System encountered this exact distinction, which is discussed in the issues section. Therefore, table, schema,
sequence, view, and other object permissions must be assessed separately.
1.2 Project-by-project interpretation of the objects
Group 1 – DropBoxed. The dropboxed schema contains eight tables covering users, staff, complaint categories,
locations, complaints, assignments, status logs, and attachments. These tables represent the main complaint lifecycle:
account information and reference data support complaint submission; complaint and assignment records track
handling; status logs preserve progress history; and attachments store supporting evidence. The listed keys and check
constraints help preserve relationships and validate records. No views, functions, or triggers were identified in the
reviewed SQL files.
Group 2 – Eventer. The school_event_management_db schema contains role and user-account tables, venues,
participants, events, schedules, assignments, attendance, and audit logs. The object structure supports event planning
from account authorization through scheduling and attendance recording. Its exclusion constraint and unique indexes
are relevant to preventing conflicting or duplicate data. The report identifies no views, functions, or triggers in the
reviewed database objects.
Group 4 – HealthBridge. The public schema includes specialties, doctors, patients, appointments, medical notes,
prescriptions, staff users, password-reset tables, deleted-record backups, and billing. The structure contains patient
and clinical records as well as authentication-related data. This distinction matters for security: not every account that
can read general appointment data should automatically be allowed to inspect password-reset information or backup
records. The inventory also records two views and the pgcrypto extension.
Group 5 – SHIORIcafe. The shioricafe_schema contains customer, staff, table, category, menu, reservation, order,
discount, store-credit, payment, refund, reversal, and provider-event tables. The three views and trigger functions
support derived reporting and database-side processing. Because the schema includes payment-related and
authentication data, access should be restricted by purpose and sensitive columns should not be exposed to read-only
users without a business need.
Group 6 – Car Rental Management System. Its 17 tables cover customers, staff, vehicles, vehicle categories, rental
rates and terms, rentals, payments, inspections, maintenance, damage incidents, licenses, and audit logs. This structure
supports the rental lifecycle and related fleet operations. The listed indexes support common lookups such as rental
dates, customer, vehicle, payment status, and license status. The report identifies no views.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 1


## Page 8

Group 7 – Applicant Management System. The tables cover departments, positions, applicants, application
statuses, applications, interviews, requirements, and applicant requirements. These entities represent the recruitment
process from available positions and applicant records through application review and interviews. The indexes
support department-position relationships, application status, interview dates, and applicant-name searches.
Group 8 – Catering Management System. The database includes customers, packages, menu items, employees,
inventory, reservations, payments, reservation menus, event assignments, cancellations, and administrators. Together,
these tables support customer booking, menu selection, event coordination, inventory, payment, and cancellation
records.
Group 9 – Batumbakal Gym. The eight tables cover trainers, members, membership plans, memberships, payments,
classes, class enrollments, and attendance. The relationships support membership administration and class
participation. The existence of primary and foreign keys does not itself establish who is allowed to use the application;
authorization must still be enforced by application logic or PostgreSQL privileges.
Group 10 – UniSync. The uppercase-named tables ACCOUNT, ORGANIZATION, MEMBERSHIP, EVENT,
VENUE, EVENT_SCHEDULE, REGISTRATION, and NOTIFICATION support user accounts, organizations,
membership, event scheduling, registration, and notifications. Because PostgreSQL folds unquoted identifiers to
lowercase but preserves quoted mixed-case identifiers, the actual naming convention should be followed consistently
in SQL statements.
Group 11 – ReserveIT. The tables app_user, department, material, penalty, reservation, reservation_material, room,
and staff support classroom and material reservation workflows. The foreign keys and check constraints help maintain
valid reservation and resource relationships.
1.3 What the setup screenshots demonstrate
The screenshots grouped under Section 1.3 show the named database in pgAdmin and the expanded Tables node for
each project. The database node is evidence that the database is present in the connected PostgreSQL server. The table
list is evidence that initialization produced the expected application tables. These screenshots should be interpreted
together with the inventory table: the screenshot confirms that objects are visible in the graphical client, while the
inventory records the names and additional object counts obtained during inspection. A visible database alone does
not prove that every application feature works or that access privileges are correctly restricted; those matters are
examined in later sections.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 2


## Page 9

Figure 1. PostgreSQL database creation and initialization.
Figure 2. Database tables and objects displayed in pgAdmin.
Group 4 – HealthBridge Clinic Management System (HBCMS)
Figure 1. PostgreSQL database creation and initialization.


## Page 10

Figure 2. Database tables and objects displayed in pgAdmin.
Group 5 – SHIORIcafe
Figure 1. PostgreSQL database creation and initialization.


## Page 11

Figure 2. Database tables and objects displayed in pgAdmin.
Group 6 – Car Rental Management System
Figure 1. PostgreSQL database creation and initialization.


## Page 12

Figure 2. Database tables and objects displayed in pgAdmin.
Group 7 – Applicant Management System (AMS)
Figure 1. PostgreSQL database creation and initialization.


## Page 13

Figure 2. Database tables and objects displayed in pgAdmin.
Group 8 – Catering Management System
Figure 1. PostgreSQL database creation and initialization.
Figure 2. Database tables and objects displayed in pgAdmin.


## Page 14

Group 9 – Batumbakal Gym Membership Management System
Figure 1. PostgreSQL database creation and initialization.
Figure 2. Database tables and objects displayed in pgAdmin.


## Page 15

Group 10 – UniSync
Figure 1. PostgreSQL database creation and initialization.
Figure 2. Database tables and objects displayed in pgAdmin.
Group 11 – ReserveIT
Figure 1. PostgreSQL database creation and initialization.


## Page 16

Figure 2. Database tables and objects displayed in pgAdmin.
DATABASE ACCESS-CONTROL PLAN
This section presents the database accounts, group roles, responsibilities, and required privileges for each
application.
2.1 Group 1 – DropBoxed


Table 1 (page 16):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| dropboxed_app | dropboxed_app_role | Application Runtime | Used by the backend application to access database records | SELECT, INSERT, UPDATE, and only the required DELETE permissions on application tables; sequence access as needed |
| dropboxed_view er | dropboxed_readonly_r ole | Read-Only User | Used for authorized database inspection and reporting | SELECT on approved tables |
| dropboxed_admi n | dropboxed_admin_rol e | Database Administratio n | Used by the authorized database administrator to manage database objects | Object ownership and administrative privileges as authorized |


## Page 17

Access-Control Explanation:
The DropBoxed application has two main application account categories: residents and staff. Residents
can submit complaints, view their own complaint records, and track complaint progress. Staff members
can review complaints, assign personnel, update complaint statuses, manage resident and staff accounts,
and generate reports.
These application-level accounts are stored in the users and staff tables. They are different from
PostgreSQL login roles used to connect to the database.
The project's .env.example file currently specifies postgres as the example PostgreSQL connection
username. The repository does not contain separate PostgreSQL login-role creation scripts or
implemented role assignments for dropboxed_app, dropboxed_viewer, or dropboxed_admin.
2.2 Group 2 – Eventer: A High School Event Management System (HSEMS)


Table 1 (page 17):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| event_app | None (privileges granted directly to the login account) | Application Runtime | Used by the Spring Boot backend to connect to PostgreSQL and perform normal application operations. | CONNECT on grp02_event_management_db; USAGE on schema school_event_management_db; SELECT, INSERT, UPDATE, and DELETE on authorized application tables; SELECT on role; SELECT and INSERT on audit_log; USAGE on required sequences. |
| event_owner | None (database owner account) | Database Administratio n / Migration | Used by Flyway to create, update, and maintain database structures and execute migration scripts. | Database and schema ownership; privileges required to create, alter, and manage application database objects. |


Table 2 (page 17):
| Application Role | Responsibility | Access Permissions |
| Super Admin | Manages user accounts and oversees the overall system. | Accesses administrative functions, manages user accounts, views system records, monitors activities, and accesses reports and audit logs. |


## Page 18

Access-Control Explanation:
The Eventer system implements two application-level roles: Super Admin and Event Organizer. These
roles are stored in the role table and assigned to individual user accounts through the role_id field in the
user_account table.
The Super Admin is responsible for managing user accounts, monitoring system activities, accessing
dashboards, and viewing reports and audit logs. The Event Organizer manages school events, schedules,
venues, participants, staff assignments, and attendance.
These application-level roles are different from PostgreSQL login accounts. At the database level, the
system uses event_app for normal application operations and event_owner for database administration
and Flyway migrations.
The event_app account has limited privileges required by the application, while event_owner manages
database structures and migration processes. The runtime account is not granted SUPERUSER,
CREATEDB, or CREATEROLE privileges.
2.4 Group 4 – HealthBridge Clinic Management System (HBCMS)


Table 1 (page 18):
Event Organizer Handles school event planning and management. Manages events, schedules, venues, participants, event assignments, and attendance.


Table 2 (page 18):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| hb_app | hb_staff | Application Runtime | Used by the PHP backend to access the database and perform application operations. | SELECT on reference tables; SELECT, INSERT, UPDATE, and DELETE on designated clinical and backup tables; limited access to authentication tables; USAGE and SELECT on required sequences. |
| None assigned | hb_admin | Database Administration | Group role intended to provide elevated access to application database objects. No member login was shown in the verified setup. | Table and sequence privileges granted by the setup scripts. These grants do not provide superuser privileges or object ownership. |


## Page 19

Access-Control Explanation
HealthBridge uses the PostgreSQL login hb_app, which inherits permissions from the hb_staff group role.
Application users—including patients, staff, doctors, and administrators—connect through this shared
backend account, while their different responsibilities are enforced by the PHP application. The hb_admin
group role exists, but no separate administrator login or membership was shown in the verified setup.
Therefore, the current configuration does not provide separate runtime and administrator database
connections. The runtime account’s DELETE permission on backup records should be reviewed because
permanent deletion is described as an admin-only application function.
2.5 Group 5 – SHIORIcafe
Access-Control Explanation
SHIORI Café documents four application roles: Guest, Customer, Cashier, and Manager. Guests browse
public information, Customers make reservations and place orders, Cashiers handle check-ins and
payments, and Managers oversee café operations. These describe the intended responsibilities; each
function still requires testing to confirm that access restrictions work correctly.


Table 1 (page 19):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| shioricafe_ap p_login | app_runtime_grp | Application Runtime | Used by the PHP backend to access and manage café records | CONNECT on the database; USAGE on the schema; SELECT, INSERT, and UPDATE on required tables; sequence access as needed |
| shioricafe_re adonly_login | app_readonly_gr p | Read-Only User | Used for authorized database inspection and reporting | CONNECT on the database; USAGE on the schema; SELECT on approved tables and views |
| shioricafe_mi gration_login | app_migration_g rp | Database Maintenance | Used by authorized maintainers to run migrations and manage database structures | Required schema privileges and object ownership for creating and modifying tables, indexes, constraints, functions, and views |


## Page 20

Customer accounts are stored in the customer table, while Cashier and Manager accounts are stored in the
staff table. These application accounts are separate from PostgreSQL login accounts. Creating a Manager
through the setup script creates an application account, not a PostgreSQL administrator.
The project proposes separate database accounts for application runtime, read-only access, and
migrations. However, the local setup currently connects using postgres, as configured in .env. The
proposed roles, memberships, and privileges must still be implemented and tested before documenting
them as completed.
2.6 Group 6 – Car Rental Management System
Access-Control Explanation:
The Car Rental Management System has five application-level roles: Customer, Staff, Finance, Admin,
and System Admin. Customers can register, browse vehicles, submit rental requests, and view their
bookings and payments. Staff members verify driver’s licenses, review rental requests, record vehicle
inspections, and process returns, while Finance, Admin, and System Admin users handle payments,
vehicle records, and account management.


Table 1 (page 20):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| app_runtime | app_runtime_grp | Application Runtime | Used by the Spring Boot backend to access database records | SELECT, INSERT, UPDATE on application tables; DELETE on vehicle only; INSERT-only on audit_log; sequence access as needed |
| car_rental_report | app_readonly_grp | Read-Only User | Used for authorized database inspection and reporting | SELECT on approved tables; only non-sensitive columns of staff and customer |
| car_rental_dba | app_admin_grp | Database Administratio n | Used by the authorized database administrator to maintain application data | ALL privileges on application tables and sequences; no SUPERUSER, CREATEDB, or CREATEROLE |


## Page 21

These application-level accounts are stored in the customer and staff tables and are enforced by the Spring
Boot backend. They are different from the PostgreSQL login roles used to connect to the database.
The repository includes db_roles_and_grants.sql, which defines the app_runtime_grp, app_readonly_grp,
and app_admin_grp group roles, and application.properties specifies app_runtime as the database
username. However, the script does not create login accounts for the read-only and administrator roles,
and it does not revoke CONNECT on the database from PUBLIC. The car_rental_report and
car_rental_dba login accounts were therefore created, and the database-level restriction was added, based
on the group’s documented role design.
2.7 Group 7 – Application Management System
Access-Control Explanation:
The Applicant Management System does not implement user authentication and is operated through a
single shared database connection, so access control was implemented at the PostgreSQL level using
separate accounts based on the responsibilities of its application components. The runtime account
handles normal database operations but can only read the application_status lookup table. The read-only
account is restricted to viewing approved records. The data entry account is limited to adding and viewing
applicant, application, and requirement records and has no access to interview records.


Table 1 (page 21):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| ams_app | ams_runtime_grp | Application Runtime | Performs normal system operations | SELECT, INSERT, UPDATE, DELETE on application tables; SELECT on application_status; sequence access as needed |
| ams_viewer | ams_readonly_grp | Read-Only User | Views applicant, application, and interview records | SELECT on approved tables |
| ams_encoder | ams_entry_grp | Data Entry User | Adds applicant, application, and requirement records | SELECT, INSERT on approved tables |


## Page 22

2.8 Group 8 – Catering Management System
Access-Control Explanation:
The Catering Management System has two application-level roles. Administrators log in through the
admin table (adminAuth.js, requireAdmin.js) and manage customers, packages, menu items, employees,
inventory, reservations, payments, and cancellations. Customers register and log in through the customer
portal using customer.password_hash and can submit reservations, view their own reservations and
payments, and request cancellations. These accounts are stored in tables and enforced by the Express
backend, and they are different from PostgreSQL login roles.
The repository’s .env.example connects as postgres, and roles.sql is an optional script that was not part of
the Activity 3 setup. The roles in roles-and-privileges.md are documented as proposed only. Separate
PostgreSQL accounts were therefore created for this activity based on the group’s documented role design
and the operations found in the backend routes. The catering_* role names were used because app_*_grp
names already exist on the shared server for other projects.


Table 1 (page 22):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| catering_app | catering_runtime_grp | Application Runtime | Used by the Express API for normal operations | SELECT, INSERT, UPDATE, DELETE on the 10 operational tables; SELECT only on admin (login lookup) |
| catering_viewer | catering_readonly_grp | Read-Only User | Authorized inspection and reporting | SELECT on operational tables; SELECT on non-sensitive customer columns only; no access to admin |
| catering_dba | catering_admin_grp | Data Entry User | Maintain application data | SELECT, INSERT, UPDATE, DELETE on all tables; no DDL, SUPERUSER, CREATEDB, or CREATEROLE |


## Page 23

2.9 Group 9 – Batumbakal Gym Membership Management System
Access-Control Explanation:
The Batumbakal Gym Membership Management System does not implement login, authentication, or
application-level role-based access control. The browser interface exposes all eight management modules
(members, trainers, membership plans, memberships, payments, classes, class enrollments, and
attendance) without requiring users to sign in, and every request is handled through a single shared
database connection.
Database access is configured through the DB_URL, DB_USERNAME, and DB_PASSWORD settings,
which default to the PostgreSQL postgres account. No separate application or group roles were created in
the delivered database, and the account in use has full privileges, so no database-level restrictions are
applied. Administrator, Staff, and a least-privilege gym_app account are proposed in the project’s roles
documentation as recommendations for a future version and are not implemented. The committed
application.properties also contains fallback defaults for these settings, including a default password, so
the application can start without the environment variables being set.
2.10 Group 10 – UniSync


Table 1 (page 23):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| postgres (default account, set through DB_USERNAM E) | None | Application Runtime (single shared connection, no application users) | Used by the Spring Boot backend to read and manage gym records (members, trainers, plans, memberships, payments, classes, enrollments, attendance) | No custom privileges configured; the default postgres account has full privileges (superuser) |


Table 2 (page 23):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| unisync_app | unisync_runtime_grp | Application Runtime | Used by the PHP backend to execute queries and manage event/organization records | SELECT, INSERT, UPDATE, DELETE on application tables; sequence usage |


## Page 24

Access-Control Explanation:
The UniSync application features multiple user types including Students/Members, Organization
Managers, Organization Admins, and System Administrators. Students can register for events and join
organizations, while managers and admins oversee memberships, events, and venue details.
These application roles operate independently from PostgreSQL database authentication. The application
connects via a centralized runtime account, while separate database roles enforce least-privilege security
at the server level.
The project's .env.example file configures local database connections. Dedicated PostgreSQL roles and
permission assignments for unisync_app, unisync_auditor, and unisync_dba are configured to secure the
database environment.
2.11 Group 11 – ReserveIT: Classroom & Material Reservation System


Table 1 (page 24):
| unisync_auditor | unisync_readonly_grp | Read-Only User | Used for authorized database inspection, auditing, and reporting | SELECT on approved application tables and views |
| unisync_dba | unisync_admin_grp | Database Administratio n | Used by the database administrator to manage tables, schema updates, and backups | Full administrative and object ownership privileges |


Table 2 (page 24):
| Login Account | Group Role | Application Role | Responsibility | Required Privileges |
| reserveit_owner | (None / Table Owner) | Database Setup & Maintenance | Used exclusively during initial setup to create tables, keys, and load sample seed data. | Schema ownership and object maintenance privileges. |


## Page 25

Access-Control Explanation:
The ReserveIT system implements role-based access control across multiple user types (Students, Faculty,
Staff, and Administrators) handled by the Flask application layer. At the PostgreSQL database level,
access control is isolated through four distinct accounts adhering to the principle of least privilege. The
runtime account (reserveit_app) executes standard application transactions, the owner account
(reserveit_owner) manages schema deployment, while reporting (reserveit_reporter) and maintenance
(reserveit_dba) accounts handle inspection and administrative corrections separately without possessing
superuser or DDL modification rights.
SQL SCRIPTS AND PRIVILEGE IMPLEMENTATION
This section documents the PostgreSQL commands used to implement the access-control plans.
SQL Scripts Summary


Table 1 (page 25):
| reserveit_app | app_runtime_grp | Application Runtime | Used by the Flask backend application to handle daily user registrations, room/material reservations, and approvals. | CONNECT on database; USAGE on schema; SELECT, INSERT, UPDATE, DELETE on operational application tables; sequence access. |
| reserveit_reporte r | app_readonly_grp | Read-Only User | Used for authorized database inspection, auditing, and report generation. | SELECT on approved reporting tables/views (strictly restricted from viewing sensitive password hashes or user emails). |
| reserveit_dba | app_admin_grp | Database Administratio n | Used by database administrators to review and correct data records without altering core table structures. | Administrative data modification privileges on application tables without DDL permissions. |


Table 2 (page 25):
| Script Filename | Description |
| create_roles.sql | Creates group roles and login accounts |


## Page 26

2. DATABASE ACCESS-CONTROL PLAN
The access-control plan translates each application’s operational needs into PostgreSQL identities and privileges.
PostgreSQL roles can act as login accounts, group roles, or both. A login role authenticates a connection. A group role
is normally created without LOGIN and is used to collect privileges that can be inherited by one or more login roles.
Membership makes privilege administration easier because permissions can be granted to the group role rather than
repeated for every individual account.
The application roles listed in the report, such as Customer, Manager, Super Admin, or Event Organizer, are not
automatically PostgreSQL roles. They describe what a person may do inside the web application. PostgreSQL login
roles control what a database connection may do. An application can use one shared database connection for many
people and enforce their individual permissions in its own backend. This means that a user who is an application
Manager is not necessarily connected to PostgreSQL as a database administrator.
2.1 Explanation of the planned access for each project
Group 1 – DropBoxed. The proposed runtime account is intended for backend operations on complaint records, with
only the SELECT, INSERT, UPDATE, and narrowly required DELETE permissions. The viewer account is intended
for inspection and reporting and should receive SELECT only on approved tables. The administrator account is
intended for authorized database maintenance. The report also notes an important implementation gap: the reviewed
repository example uses the postgres connection account and does not include role-creation scripts for the proposed
accounts. Therefore, the plan describes the intended separation rather than claiming that those accounts were already
part of the original application.
Group 2 – Eventer. event_app is the runtime connection used by the Spring Boot backend. Its privileges include
database connection, schema usage, the table operations required by the application, reading the role table, writing
audit entries, and using required sequences. event_owner is reserved for Flyway migrations and database-object
maintenance. This separation allows normal application traffic to use a limited account while schema changes are
performed by a distinct owner account. The application’s Super Admin and Event Organizer roles remain
application-level roles stored through the role and user_account tables.
Group 4 – HealthBridge. hb_app inherits permissions from hb_staff and is used by the PHP backend. The plan limits
access according to the application’s clinical, reference, and authentication tables. hb_admin exists as a group role in
the reviewed setup, but the report did not identify a separate member login for it. The report also flags DELETE
access on deleted_records for review because permanent deletion is described as an administrator-only action. This is
a security observation, not a claim that the permission was removed.
Group 5 – SHIORIcafe. The proposed runtime account supports the PHP backend’s café operations; the read-only
account supports authorized reporting; and the migration account is for maintainers who create or alter database
objects. The application’s Guest, Customer, Cashier, and Manager categories are distinct from these PostgreSQL
accounts. The report records that the local environment initially connected using postgres, so the proposed separation
must be distinguished from the configuration used by the original application.
Group 6 – Car Rental. app_runtime is intended for routine rental operations and is deliberately restricted from
deleting customer and audit history; its planned DELETE permission is limited to the vehicle table where required.
car_rental_report is read-only and is limited to approved data, including non-sensitive customer and staff columns.
car_rental_dba is intended for authorized data maintenance and receives table and sequence privileges without
SUPERUSER, CREATEDB, or CREATEROLE. The report notes that the group added missing login accounts and
database-level restrictions to complete the proposed design.
Group 7 – Applicant Management System. ams_app handles routine system operations, ams_viewer reads
approved applicant, application, and interview information, and ams_encoder adds approved applicant, application,
and requirement records. The encoder is not intended to update existing records or inspect interview information. This
separation is useful where data-entry staff need to submit new information but should not alter recruitment decisions
or access unrelated interview data.
Group 8 – Catering. catering_app is the Express API runtime account and handles the operational tables.
catering_viewer is intended for reporting and is restricted from modifying records and from accessing the admin login
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 3


## Page 27

table. catering_dba is documented as an application-data maintenance account, not a PostgreSQL superuser or schema
owner. The report explains that the role design was implemented for this activity because the base environment
connected as postgres and the project documentation described the roles as proposed.
Group 9 – Batumbakal Gym. The delivered application uses the postgres account as its shared database connection
and does not implement application login or role-based authorization. The report therefore records the actual
configuration rather than presenting proposed gym_app or gym_readonly roles as implemented. Since postgres is a
superuser, it has unrestricted database authority. This is a major least-privilege gap and is clearly distinguished from
the future role recommendations.
Group 10 – UniSync. unisync_app is the backend runtime account, unisync_auditor is intended for read-only
inspection, and unisync_dba is intended for database administration and maintenance. Students/Members,
Organization Managers, Organization Admins, and System Administrators are application-level categories. They are
not interchangeable with the PostgreSQL accounts. The report states that dedicated PostgreSQL roles and permission
assignments were configured for this activity.
Group 11 – ReserveIT. reserveit_owner is used for initial schema creation and maintenance; reserveit_app handles
normal Flask application transactions; reserveit_reporter is limited to approved reporting data; and reserveit_dba
supports administrative data corrections without DDL rights. This arrangement separates schema ownership, routine
transactions, reporting, and data maintenance. The reporting role is specifically restricted from sensitive information
such as password hashes and user email addresses.
2.2 Principle of least privilege
Least privilege means granting only the minimum access required for a task. A runtime account should not be a
superuser merely because it needs to read and write application records. A reporting account should not receive
INSERT, UPDATE, or DELETE. A migration or owner account may need schema-changing privileges, but it should
not be used for ordinary web requests. Database creation and role-management privileges should remain limited to
authorized administrators. The access plan is therefore a security design that must be confirmed by inspecting
effective privileges and by testing both successful and rejected operations.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 4


## Page 28

3.1 GROUP 1
Privileges Implemented:


Table 1 (page 28):
| assign_roles.sql | Assigns login accounts to group roles |
| grant_privileges.sql | Grants database and object privileges |
| revoke_privileges.sql | Removes unnecessary permissions |
| verify_privileges.sql | Contains privilege verification queries |


Table 2 (page 28):
| Database Object | Group Role | Assigned Privileges |
| Database: dropboxed_db | All application group roles | CONNECT |
| Schema: dropboxed | All application group roles | USAGE |
| users table | dropboxed_app_role | SELECT, INSERT, UPDATE |
| users table | dropboxed_readonly_role | SELECT |
| staff table | dropboxed_app_role | SELECT, INSERT, UPDATE |
| staff table | dropboxed_readonly_role | SELECT |
| Database Object | Group Role | Assigned Privileges |
| complaint_categories table | dropboxed_app_role | SELECT, INSERT, UPDATE, DELETE as required by category management |
| complaint_categories table | dropboxed_readonly_role | SELECT |
| locations table | dropboxed_app_role | SELECT, INSERT |
| locations table | dropboxed_readonly_role | SELECT |
| complaints table | dropboxed_app_role | SELECT, INSERT, UPDATE |
| complaints table | dropboxed_readonly_role | SELECT |


## Page 29

Security Restrictions:
The read-only account is not granted INSERT, UPDATE, or DELETE privileges. The application runtime
account is restricted from deleting complaint records, resident accounts, staff accounts, and other
protected application records. Ordinary PostgreSQL login accounts are not granted SUPERUSER,
CREATEDB, or CREATEROLE privileges.
The administrator account is authorized to maintain application data through assigned table and sequence
privileges but does not receive database superuser privileges or schema modification permissions.
Security Justification:
Privileges were assigned according to the responsibilities of each account. This prevents unnecessary
database modifications and limits access to the required application resources. Separating runtime access,
read-only inspection, and administrative maintenance helps protect the confidentiality and integrity of the
DropBoxed database.


Table 1 (page 29):
| complaint_assignments table | dropboxed_app_role | SELECT, INSERT, UPDATE |
| complaint_assignments table | dropboxed_readonly_role | SELECT |
| status_logs table | dropboxed_app_role | SELECT, INSERT |
| status_logs table | dropboxed_readonly_role | SELECT |
| attachments table | dropboxed_app_role | SELECT, INSERT, DELETE as required for attachment management |
| attachments table | dropboxed_readonly_role | SELECT |
| All application tables | dropboxed_admin_role | ALL |
| complaint_assignments table | dropboxed_app_role | SELECT, INSERT, UPDATE |
| Required identity sequences | dropboxed_app_role | USAGE, SELECT as required |
| All identity sequences | dropboxed_admin_role | ALL |


## Page 30

Figure 3. Creation of PostgreSQL group roles and login accounts.
Figure 4. Role membership assignments and privilege grants.
Figure 5. Applied privilege restrictions.


## Page 31

3.2 GROUP 2


Table 1 (page 31):
| Database Object | PostgreSQL Account | Assigned Privileges |
| Database grp02_event_management_db | event_app | CONNECT (available through PostgreSQL's default PUBLIC privilege unless revoked) |
| Schema: school_event_management_db | event_app | USAGE |
| role table | event_app | SELECT |
| user_account table | event_app | SELECT, INSERT, UPDATE |
| venue table | event_app | SELECT, INSERT, UPDATE, DELETE |
| participant table | event_app | SELECT, INSERT, UPDATE, DELETE |
| Database Object | PostgreSQL Account | Assigned Privileges |
| event table | event_app | SELECT, INSERT, UPDATE, DELETE |
| event_schedule table | event_app | SELECT, INSERT, UPDATE, DELETE |
| event_assignment table | event_app | SELECT, INSERT, UPDATE, DELETE |
| attendance table | event_app | SELECT, INSERT, UPDATE, DELETE |
| audit_log table | event_app | SELECT, INSERT |
| All identity sequences in school_event_management_db | event_app | USAGE |


Table 2 (page 31):
| Database Object | PostgreSQL Account |  |  |
| Schema school_event_management_db | event_owner | Sche | m |


## Page 32

Security Restrictions:
The event_app account cannot modify the role
table, update or delete audit logs, or create
databases and tables. It is not granted SUPERUSER, CREATEDB, or CREATEROLE privileges.
Security Justification:
Privileges were assigned according to application requirements. Separating database administration from
application access protects database structures and prevents unauthorized modifications.
Figure 3. Creation of PostgreSQL login accounts (event_owner and event_app).
Figure 4. Schema ownership and Flyway migration privileges assigned to event_owner.
Figure 5. Application privileges granted to event_app, including table.
Figure 6. Verification of PostgreSQL account attributes and assigned privileges.


Table 1 (page 32):
Application tables and database objects event_owner Obje requi c r


Table 2 (page 32):



## Page 33

3.4 GROUP 4


Table 1 (page 33):
| Database Object | Group Role | Assigned Privileges |
| Database (grp03_projectdb) | hb_staff, hb_admin | CONNECT |
| public schema | hb_staff, hb_admin | USAGE |
| specialties, doctors | hb_staff | SELECT |
| patients, appointments | hb_staff | SELECT, INSERT, UPDATE, DELETE |
| medical_notes, prescriptions | hb_staff | SELECT, INSERT, UPDATE, DELETE |
| billing | hb_staff | SELECT, INSERT, UPDATE, DELETE |
| Database Object | Group Role | Assigned Privileges |
| staff_users | hb_staff | SELECT, UPDATE |
| staff_password_resets, patient_password_resets | hb_staff | SELECT, INSERT, UPDATE |
| deleted_records | hb_staff | SELECT, INSERT, UPDATE, DELETE |
| All application tables covered by the setup grants | hb_admin | ALL TABLE PRIVILEGES |
| Required identity/serial sequences | hb_staff | USAGE, SELECT |
| Sequences covered by the setup grants | hb_admin | ALL SEQUENCE PRIVILEGES |
| Database Object | Group Role | Assigned Privileges |
| appointment_details, visit_records | hb_staff | No access through the current grants |


## Page 34

Security Restrictions:
The hb_app login inherits the privileges of hb_staff. It can read reference tables and modify clinical
records according to the grants above. It cannot delete specialty records, access the reporting views, or
create databases. The existing HealthBridge roles have no SUPERUSER, CREATEDB, or
CREATEROLE privileges. The hb_admin role is a NOLOGIN group role, and no separate administrator
login was shown in the role inventory.
Security Justification:
The current grants restrict changes to reference tables while allowing the application to manage clinic
records. However, the shared hb_app account also has DELETE permission on backup records, so the
database does not independently separate this admin-only action from ordinary application operations.
Reviewing this permission and separating privileged operations would improve access control.
Figure 1. Creation of PostgreSQL group roles and login accounts.
Figure 2. Role membership assignments and privilege grants.


## Page 35

3.5 GROUP 5


Table 1 (page 35):
| Database Object | Group Role | Assigned Privileges (Proposed) |
| Database: grp10_shioricafedb | All three group roles | CONNECT |
| Schema: shioricafe_schema | All three group roles | USAGE |
| Application tables required by implemented features | app_runtime_grp | SELECT, INSERT, UPDATE as required by each function |
| Required identity sequences | app_runtime_grp | USAGE |


## Page 36

Security Restrictions:
The read-only account should not receive INSERT, UPDATE, or DELETE privileges and should not
access password hashes, email addresses, or phone numbers. Access to the staff and customer tables
should be limited to the listed columns, without granting SELECT on the entire tables. The runtime
account should not own application objects, create tables, or receive DELETE privileges unless a specific
function requires them. Runtime and read-only accounts should not receive SUPERUSER, CREATEDB,
or CREATEROLE attributes.
Security Justification:
Separating runtime, reporting, and migration privileges limits each account to its intended responsibilities.
Restricted reporting access protects account information, while limiting deletion helps preserve
reservation, order, and payment records. A separate migration account allows authorized structural
changes without giving those permissions to the application’s everyday connection.
Implementation Status:
The application currently connects using postgres in the local configuration. These restrictions will only
take effect after the group roles and login accounts are created, privileges are applied, and .env is updated
to use shioricafe_app_login. Successful and denied operations must then be tested and documented.
Figure 1. Creation of PostgreSQL group roles and login accounts.


Table 1 (page 36):
| v_order_summary, v_order_item_summary, v_payment_summary | app_readonly_grp | SELECT |
| staff table | app_readonly_grp | SELECT on staff_id, full_name, role, created_at |
| customer table | app_readonly_grp | SELECT on customer_id, full_name, created_at |
| Schema: shioricafe_schema | app_migration_grp | CREATE for approved migration activities |
| Application tables and sequences | app_migration_grp | Required object ownership and privileges for authorized maintenance |
| Application functions and views | app_migration_grp | Required ownership for modifying their definitions |


## Page 37

Figure 2. Role membership assignments and privilege grants.
Figure 3. Applied privilege restrictions.


## Page 38

Figure 3. Applied privilege restrictions.
3.6 GROUP 6


Table 1 (page 38):
| Database Object | Group Role | Assigned Privileges |
| Database | All three group roles | CONNECT |
| public schema | All three group roles | USAGE |
| All application tables | app_runtime_grp | SELECT, INSERT, UPDATE |
| vehicle table | app_runtime_grp | DELETE |
| audit_log table | ams_runtime_grp | SELECT, INSERT |
| All tables except staff and customer | app_readonly_gr p | SELECT |
| Database Object | Group Role | Assigned Privileges |
| staff table | app_readonly_gr p | SELECT on staff_id, first_name, last_name, role, account_status, created_at |
| customer table | app_readonly_gr p | SELECT on customer_id, first_name, last_name, account_status, created_at |
| All application tables | app_admin_grp | ALL |
| Required sequences | app_runtime_grp , app_admin_grp | USAGE, SELECT (ALL for app_admin_grp) |


## Page 39

Security Restrictions:
The read-only account is not granted INSERT, UPDATE, or DELETE privileges and cannot view
password hashes, emails, or phone numbers in the staff and customer tables. The runtime account cannot
update or delete audit log records, cannot delete records other than vehicles, and cannot create tables.
Ordinary application accounts are not granted SUPERUSER, CREATEDB, or CREATEROLE attributes.
Security Justification:
Privileges were assigned according to the responsibilities of each account. Keeping the audit log
append-only protects the history of staff actions, limiting DELETE to the vehicle table prevents accidental
removal of rental and payment records, and column-level privileges keep customer and staff credentials
away from reporting users.
Figure 3. Creation of PostgreSQL group roles and login accounts.
Figure 4. Role membership assignments and privilege grants.
Figure 5. Applied privilege restrictions.


## Page 40

3.7 GROUP 7
Security Restrictions:
The read-only account is not granted INSERT, UPDATE, or DELETE privileges. The data entry account
cannot update or delete records and has no access to the interview table. The runtime account cannot
modify the application_status table. Ordinary application accounts are not granted SUPERUSER,
CREATEDB, or CREATEROLE attributes.
Security Justification:
Privileges were assigned according to the responsibilities of each account. This prevents unnecessary
database modifications, keeps status values consistent, and limits access to interview results to authorized
accounts only.


Table 1 (page 40):
| Database Object | Group Role | Assigned Privileges |
| Database | All three group roles | CONNECT |
| public schema | All three group roles | USAGE |
| department, position, requirement tables | ams_runtime_grp | SELECT, INSERT, UPDATE, DELETE |
| department, position, requirement tables | ams_readonly_gr p, ams_entry_grp | SELECT |
| applicant, application, applicant_requirement tables | ams_runtime_grp | SELECT, INSERT, UPDATE, DELETE |
| applicant, application, applicant_requirement tables | ams_readonly_gr p | SELECT |
| Database Object | Group Role | Assigned Privileges |
| applicant, application, applicant_requirement tables | ams_entry_grp | SELECT, INSERT |
| interview table | ams_runtime_grp | SELECT, INSERT, UPDATE, DELETE |
| interview table | ams_readonly_gr p | SELECT |
| application_status table | All three group roles | SELECT |
| Required sequences | ams_runtime_grp , ams_entry_grp | USAGE, SELECT |


## Page 41

Figure 3. Creation of PostgreSQL group roles and login accounts.
Figure 4. Role membership assignments and privilege grants.
Figure 5. Applied privilege restrictions.


## Page 42

3.8 GROUP 8


Table 1 (page 42):
| Database Object | Group Role | Assigned Privileges |
| Database: catering_db | All application group roles | CONNECT |
| Schema: public | All application group roles | USAGE |
| customer, menu_item, event_order, reservation | app_runtime_grp | SELECT, INSERT, UPDATE |
| payment, audit_log | app_runtime_grp | SELECT, INSERT |
| app_runtime_grp | app_runtime_grp | SELECT (plus UPDATE for self-management) |
| All application tables (except sensitive columns) | app_readonly_gr p | SELECT |
| Database Object | Group Role | Assigned Privileges |
| customer, staff | app_readonly_gr p | SELECT on non-sensitive columns only (e.g., restricted from viewing password_hash) |


## Page 43

Security Restrictions:
The read-only account (catering_viewer) is not granted INSERT, UPDATE, or DELETE privileges and
cannot view password hashes or secure contact info in the staff and customer tables. The runtime account
(catering_app) is restricted from deleting payment or audit_log records to preserve financial and activity
history. It also cannot drop tables or modify schema structures. Ordinary application accounts are not
granted SUPERUSER, CREATEDB, or CREATEROLE privileges.
Security Justification:
Privileges were assigned according to the strict principle of least privilege. Keeping the audit_log and
payment tables append-only protects the integrity of financial transactions and staff action tracking.
Restricting deletion limits the accidental removal of active event reservations. Separating runtime access
from administrative access ensures that structural database changes are strictly handled by authorized
database administrators (catering_dba).
Figure 3. Creation of PostgreSQL group roles and login accounts.
Figure 4. Role membership assignments and privilege grants.
Figure 5. Applied privilege restrictions.


Table 1 (page 43):
| All application tables | app_admin_grp | ALL |
| Required identity sequences | app_runtime_grp , app_admin_grp | USAGE, SELECT (ALL for admin) |


## Page 44

3.9 GROUP 9


Table 1 (page 44):
| Database Object | Group Role | Assigned Privileges |
| Database: grp99_gymdb | None (postgres account) | CONNECT (default) |
| Schema: public | None (postgres account) | USAGE (default) |
| Application tables (members, trainers, membership_plans, memberships, payments, classes, class_enrollments, attendance) | None (postgres account) | SELECT, INSERT, UPDATE, DELETE (full access as owner and superuser) |


## Page 45

Security Restrictions:
The application has no login or user-role system, so no application-level restrictions exist. At the database
level, the application connects through a single PostgreSQL account, which defaults to the postgres
superuser (set through DB_USERNAME). No separate roles, role memberships, or table-level privilege
restrictions were configured in the delivered database, so the application’s database access is not
restricted.
Security Justification:
The application is a course prototype with one shared database connection and no user types, so the group
did not separate access by role. A least-privilege account (gym_app) is described in the project’s roles
documentation as a recommended setup, but it is not created or enforced in the delivered database.
Figure 3. PostgreSQL login accounts present on the server. Group 9’s application connects through the
default postgres account (superuser); the event_app and event_owner accounts are not used by the Group
9 application.
Figure 4. Table privileges of the postgres account on the Group 9 application tables.


Table 1 (page 45):
All sequences in public None (postgres account) USAGE, SELECT, UPDATE (full access as owner and superuser)


## Page 46

Figure 5. Database and schema privileges and attributes of the postgres account (superuser, no restrictions
applied)
3.10 GROUP 10


Table 1 (page 46):
| Database Object | PostgreSQL Account | Assigned Privileges |
| Database grp10_unisyncdb | unisync_app | CONNECT (available through PostgreSQL's default PUBLIC privilege unless revoked) |
| Schema: public | unisync_app | USAGE |
| account table | unisync_app | SELECT, INSERT, UPDATE |
| organization table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| membership table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| event table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| Database Object | PostgreSQL Account | Assigned Privileges |
| venue table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| event_schedule table | unisync_app | SELECT, INSERT, UPDATE, DELETE |


## Page 47

Security Restrictions:
The unisync_app account cannot modify core
schema definitions, drop tables, or alter structural
constraints. It is strictly bound to transactional
application privileges and is not granted
SUPERUSER, CREATEDB, or CREATEROLE
attributes. The auditing account is restricted
exclusively to read operations.
Security Justification:
Privileges are assigned based on the strict principle
of least privilege. Separating table ownership
(unisync_dba) from runtime application execution
(unisync_app) and auditing/reporting
(unisync_auditor) protects database integrity and
prevents unauthorized structural alterations.
Figure 3. Creation of PostgreSQL login accounts (event_owner and event_app).
Figure 4. Schema ownership and Flyway migration privileges assigned to event_owner.


Table 1 (page 47):
| audit_log table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| registration table | unisync_app | SELECT, INSERT, UPDATE, DELETE |
| notification table | unisync_app | SELECT, INSERT, UPDATE |
| Auditor view / audit logs | unisync_auditor | SELECT (Read-Only) |
| All identity sequences in public | unisync_app | USAGE, SELECT |


Table 2 (page 47):
| Database Object | PostgreSQL Account |  |  |
| Schema public | unisync_dba | Sche | m |
| Application tables and database objects | unisync_dba | Obje privil seedi | c n |
| Approved application tables / views | unisync_auditor | SELE restri hashe | c |
| Application tables | unisync_app | SELE (Run witho rights | t |


## Page 48

Figure 5. Application privileges granted to event_app, including table.
Figure 6. Verification of PostgreSQL account attributes and assigned privileges.


## Page 49

3.11 GROUP 11


Table 1 (page 49):
| Database Object | PostgreSQL Account | Assigned Privileges |
| Database ReserveIT | reserveit_app | CONNECT (available through PostgreSQL's default PUBLIC privilege unless revoked) |
| Schema: public | reserveit_app | USAGE |
| app_user table | reserveit_app | SELECT, INSERT, UPDATE |
| department table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| room table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| material table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| Database Object | PostgreSQL Account | Assigned Privileges |
| reservation table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| reservation_material table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| penalty table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| staff table | reserveit_app | SELECT, INSERT, UPDATE, DELETE |
| audit_log table | reserveit_app | SELECT, INSERT |
| All identity sequences in public | reserveit_app | USAGE, SELECT |


Table 2 (page 49):
| Database Object | PostgreSQL Account |  |  |
| Schema public | reserveit_owner | Sche | m |


## Page 50

Security Restrictions:
The reserveit_app account cannot modify core
schema definitions, drop tables, or alter structural
constraints. It is strictly bound to transactional
application privileges and is not granted
SUPERUSER, CREATEDB, or CREATEROLE
attributes. The reporting account is restricted
exclusively to read operations.
Security Justification:
Privileges are assigned based on the strict principle
of least privilege. Separating table ownership
(reserveit_owner) from runtime application
execution (reserveit_app) and auditing/reporting (reserveit_reporter) protects database integrity and
prevents unauthorized structural alterations.
Figure 3. Creation of PostgreSQL login accounts (event_owner and event_app).
Figure 4. Schema ownership and Flyway migration privileges assigned to event_owner.
Figure 5. Application privileges granted to event_app, including table.


Table 1 (page 50):
| Application tables and database objects | reserveit_owner | Obje privil seedi | c n |
| Approved application tables / views | reserveit_reporter | SELE restri hashe | c |
| Application tables | reserveit_dba | SELE (Mai witho rights | n |


## Page 51

Figure 6. Verification of PostgreSQL account attributes and assigned privileges.
ACCESS-CONTROL VERIFICATION AND TESTING
This section presents the results of testing each database account to verify that authorized operations are
permitted and unauthorized operations are restricted.
4.1 Group 1


Table 1 (page 51):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | dropboxed_app | SELECT records from dropboxed.complaints | Allowed | Allowed |
| 2 | dropboxed_app | INSERT a valid test complaint | Allowed | Allowed |
| 3 | dropboxed_viewer | SELECT * FROM students; | Allowed | Allowed |


## Page 52

3. SQL SCRIPTS AND PRIVILEGE IMPLEMENTATION
The SQL implementation section converts the access-control plans into executable PostgreSQL configuration. The
report’s script summary identifies five logical tasks: create roles, assign memberships, grant required permissions,
revoke unnecessary permissions, and verify the resulting privileges. Separating these tasks makes the configuration
easier to review and repeat. It also helps distinguish the account structure from the actual access rights.
3.1 Purpose of the main SQL commands
CREATE ROLE / CREATE USER. PostgreSQL uses roles for both users and groups. A role with LOGIN can
authenticate to the server. A group role is generally created without LOGIN and receives the privileges that member
accounts inherit. Attributes such as SUPERUSER, CREATEDB, and CREATEROLE should be avoided for normal
runtime accounts.
GRANT role TO login_role. This assigns a login account to a group role. The membership determines which group
privileges are inherited, subject to the membership options and configuration in use.
GRANT CONNECT ON DATABASE. This permits a role to establish a connection to a particular database. It does
not, by itself, permit access to tables.
GRANT USAGE ON SCHEMA. This allows a role to resolve and use objects in a schema when it has the required
object privileges. Schema USAGE does not grant SELECT or DML rights on the tables.
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE. These privileges control the principal data
operations. They should be assigned table by table or to a carefully reviewed set of tables. The permissions should
match the account’s function; for example, a reporting role normally receives SELECT but not data modification
rights.
GRANT USAGE / SELECT ON SEQUENCE. These privileges are important when inserts rely on PostgreSQL
sequences for generated identifiers. A table-level INSERT grant does not automatically guarantee permission to use
the associated sequence.
REVOKE. This removes privileges that are unnecessary or too broad. The report’s implementation includes
restrictions on ordinary accounts so that they cannot perform administrative actions such as creating databases or
altering schema structures.
3.2 Interpreting the implementation evidence
The SQL tables in Section 3 list the database objects, group roles, and privileges assigned for each project. The
accompanying screenshots show role creation, role membership, grants, and restrictions in the database client. These
pieces of evidence should be read together. A CREATE ROLE screenshot proves that an identity was created; it does
not prove that it has the correct table permissions. A GRANT statement shows an intended permission; effective
access must still be checked through the account or role that will use it.
Groups 1, 4, 5, 6, 7, and 8. Their implementation pages show role creation and privilege assignment for application
runtime, reporting, or data-entry purposes. Particular care is needed for sensitive tables and restricted operations. For
example, the Car Rental tests distinguish normal runtime permissions from access to customer password hashes, while
the Applicant Management tests restrict the encoder from interview records and updates.
Group 2. The Eventer implementation separates event_app from event_owner. The runtime account is intended for
ordinary application queries and audit-log operations, while event_owner is used for Flyway schema migrations. The
owner account’s schema privileges are not a reason to use it for normal application traffic.
Group 9. The implementation pages document the actual use of the postgres account rather than a fully deployed
least-privilege account. This is important because a superuser can bypass ordinary object-level restrictions. The later
verification confirms this account can perform database-level administrative actions. The report correctly identifies
this as an existing security limitation, not a successful least-privilege implementation.
Groups 10 and 11. UniSync and ReserveIT have separate runtime, read-only/reporting, and administrative or owner
accounts. Their implementation screenshots should be interpreted according to the role table: runtime accounts serve
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 5


## Page 53

application requests, reporting accounts inspect approved data, and owner/administrator accounts are reserved for
maintenance. The exact authority differs between the owner and DBA roles; the ReserveIT DBA, for example, is
described as having data correction privileges without schema DDL permissions.
3.3 Why implementation must be tested
PostgreSQL privileges can be inherited through group-role membership, granted directly to a login account, or
obtained through object ownership and superuser status. PUBLIC privileges can also affect access. For this reason,
checking only the GRANT statements is insufficient. The effective account must be tested, and unexpected success or
failure should be traced to direct grants, inherited roles, ownership, PUBLIC, schema privileges, and sequence
privileges. The verification section provides this operational check.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 6


## Page 54

Testing Remarks
The access-control verification should confirm that the DropBoxed application account can perform its
required database operations while the read-only account can only retrieve approved records.
The tests should also verify that ordinary application accounts cannot perform administrative operations
such as creating databases or modifying records outside their assigned privileges.
The uploaded repository documents the application's database structure and application-level
authorization rules. However, it does not provide evidence that the proposed PostgreSQL login accounts
and privileges have already been created and tested.
Testing Evidence
Figure 6. Successful SELECT operation using student_app.
Figure 7. Successful INSERT operation using student_app.


Table 1 (page 54):
| 4 | dropboxed_viewer | UPDATE a complaint record | Denied | Denied |
| 5 | dropboxed_app | CREATE DATABASE test_db; | Denied | Denied |
| 6 | dropboxed_viewer | INSERT a record into complaints | Denied | Denied |
| 7 | Unauthorized account | Access restricted table | Denied | Denied |


## Page 55

Figure 8. Denied UPDATE operation using student_viewer.
4.2 Group 2


Table 1 (page 55):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | event_app | SELECT records from school_event_management_db.role | Allowed | To be verified |
| 2 | event_app | SELECT records from school_event_management_db.event | Allowed | To be verified |
| 3 | event_app | INSERT a valid test record into venue | Allowed | To be verified |
| 4 | event_app | UPDATE a valid event record | Allowed | To be verified |
| 5 | event_app | DELETE a valid operational test record | Allowed | To be verified |
| 6 | event_app | UPDATE a record in the role table | Denied | To be verified |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | event_app | UPDATE an existing audit_log record | Denied | To be verified |


## Page 56

Testing Remarks
The verification tests confirmed whether event_app could perform authorized operations while restricting
unauthorized modifications to protected tables and database structures. The tests also checked that the
account could not perform administrative operations such as creating databases and tables.
Testing Evidence
Figure 7. Successful SELECT operation using event_app.
Figure 8. Successful INSERT or UPDATE operation using event_app.
Figure 9. UPDATE and DELETE Privilege Verification


Table 1 (page 56):
| 8 | event_app | DELETE an existing audit_log record | Denied | To be verified |
| 9 | event_app | CREATE TABLE in school_event_management_db | Denied | To be verified |
| 10 | event_app | CREATE DATABASE test_db | Denied | To be verified |


## Page 57

Figure 10. Restricted Privilege Verification
4.4 Group 4


Table 1 (page 57):



Table 2 (page 57):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | hb_app | SELECT records from patients | Allowed | Allowed — query executed successfully |
| 2 | hb_app | SELECT records from appointments | Allowed | Allowed — query executed successfully |
| 3 | hb_app | UPDATE an existing appointment record | Allowed | Allowed — update executed successfully; transaction rolled back |
| 4 | hb_app | DELETE from specialties using WHERE FALSE | Denied | Denied — permission error |


## Page 58

Testing Remarks:
The tests showed that hb_app could read patient, appointment, and doctor records and update an existing
appointment. PostgreSQL denied deletion from specialties, access to the appointment_details view, and
database creation, matching the current permissions. Tests used role switching to evaluate database
privileges, and the appointment update was rolled back to preserve the original data. The permission
review also identified DELETE access to deleted_records; this should be reviewed because permanent
deletion is described as an admin-only application function. Access to reporting views should be granted
only if required by the application.
Testing Evidence
Figure 1. Application account reads patient records.
Figure 2. Application account reads appointment records.
Figure 3. Update an appointment record


Table 1 (page 58):
| 5 | hb_app | SELECT records from doctors | Allowed | Allowed — query executed successfully |
| 6 | hb_app | SELECT from appointment_details | Denied under current grants | Denied — permission error |
| 7 | hb_app | CREATE DATABASE | Denied | Denied — permission error |


## Page 59

Figure 4. Permission denied for table specialties.
Figure 5. Application account reads doctor records.
Figure 6. Application account is denied access to the appointment details view under the current grants.
Figure 7. Application account is denied permission to create a database.
4.5 Group 5


Table 1 (page 59):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | shioricafe_app_login | SELECT menu records from menu_item | Allowed | Pending confirmation |


## Page 60

Testing Remarks:
Testing initially encountered a duplicate primary-key error while creating the temporary café table used
for reservation testing. The error indicated that the identity sequence generated an ID already present in
the table. A sequence synchronization query was provided, and the reservation tests require rerunning to
confirm their results. These tests use SET ROLE to check database permissions; they do not verify
password authentication.
Figure 1. Runtime account reads menu records.


Table 1 (page 60):
| 2 | shioricafe_app_login | INSERT a valid walk-in reservation into reservation | Allowed | Pending confirmation |
| 3 | shioricafe_app_login | INSERT an overlapping active reservation for the same table | Rejected by exclusion constraint (23P01) | Pending confirmation |
| 4 | shioricafe_readonly_ login | SELECT records from v_order_summary | Allowed | Pending confirmation |
| 5 | shioricafe_readonly_ login | Attempt to UPDATE the reservation table | Denied (42501) | Pending confirmation |
| 6 | shioricafe_readonly_ login | Attempt to SELECT password_hash from staff | Denied (42501) | Pending confirmation |
| 7 | shioricafe_app_login | Attempt to CREATE another database | Denied (42501) | Pending confirmation |


## Page 61

Figure 2. Insert a valid walk-in reservation.
Figure 3. Insert an overlapping reservation on the same table.
Figure 4. Read-only account reads an approved reporting view.
Figure 5. Read-only account attempt to update reservations.
Figure 6. Shioricafe_readonly_login attempt to read password hashes.
Figure 7. CREATE DATABASE denied for shioricafe_app_login


## Page 62

4.6 Group 6


Table 1 (page 62):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | app_runtime | SELECT * FROM vehicle; | Allowed | Allowed |
| 2 | app_runtime | INSERT INTO audit_log (staff_id, action_type, table_name, action_description) VALUES (1, ‘TEST’, ‘vehicle’, ‘Activity 4 access-control test’); | Allowed | Allowed |
| 3 | app_runtime | UPDATE application SET status_id = 2 WHERE application_id = 1; | Allowed | Allowed |
| 4 | app_runtime | DELETE FROM audit_log; | Denied | Denied |
| 5 | app_runtime | DELETE FROM customer WHERE customer_id = 1; | Denied | Denied |
| 6 | car_rental_report | SELECT * FROM rental_rate; | Allowed | Allowed |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | car_rental_report | SELECT customer_id, password_hash FROM customer; | Denied | Denied |
| 8 | car_rental_report | UPDATE vehicle SET status = ‘Maintenance’ WHERE vehicle_id = 1; | Denied | Denied |
| 9 | car_rental_report | SELECT customer_id, first_name, last_name, account_status FROM customer; | Allowed | Allowed |
| 10 | car_rental_dba | UPDATE audit_log SET action_description = action_description WHERE audit_id = 1; | Allowed | Allowed |


## Page 63

Testing Remarks
The verification results showed that the configured accounts could perform their authorized database
operations. The runtime account successfully retrieved, inserted, and updated records but was prevented
from deleting audit log and customer records. The read-only account retrieved approved records and
non-sensitive customer columns but was denied access to password hashes and could not modify data.
The administrator account could maintain application data, and ordinary accounts were restricted from
creating databases and tables.
Testing Evidence
Figure 6. Successful SELECT operation using app_runtime.
Figure 7. Successful INSERT operation using app_runtime.
Figure 8. Denied UPDATE operation using car_rental_report.
Figure 9. Denied CREATE DATABASE operation using an ordinary account.


Table 1 (page 63):
| 11 | app_runtime | CREATE TABLE public.test_tbl (id INT); | Denied | Denied |
| 12 | car_rental_dba | CREATE DATABASE test_db; | Denied | Denied |


## Page 64

4.7 Group 7


Table 1 (page 64):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | ams_app | SELECT * FROM applicant; | Allowed | Allowed |
| 2 | ams_app | INSERT INTO department (department_name, description) VALUES (‘Legal’, ‘Handles contracts and compliance.’); | Allowed | Allowed |
| 3 | ams_app | UPDATE application SET status_id = 2 WHERE application_id = 1; | Allowed | Allowed |
| 4 | ams_app | UPDATE application_status SET status_name = ‘Hired Now’ WHERE status_id = 1; | Denied | Denied |
| 5 | ams_viewer | SELECT * FROM interview; | Allowed | Allowed |
| 6 | ams_viewer | UPDATE applicant SET phone = ‘09999999999’ WHERE applicant_id = 1; | Denied | Denied |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | ams_viewer | DELETE FROM application WHERE application_id = 1; | Denied | Denied |
| 8 | ams_encoder | INSERT INTO applicant (first_name, last_name, email, phone) VALUES (‘Test’, ‘Encoder’, ‘test.encoder@example.com’, ‘09300000002’); | Allowed | Allowed |
| 9 | ams_encoder | SELECT * FROM interview; | Denied | Denied |


## Page 65

Testing Remarks
The verification results showed that the configured accounts could perform their authorized database
operations. The runtime account successfully retrieved, inserted, and updated records but was prevented
from modifying the application_status lookup table. The read-only account retrieved records but could not
modify data. The data entry account could add applicant records but was denied access to interview
records and could not update existing data. Ordinary application accounts were also restricted from
creating databases and tables.
Testing Evidence
Figure 6. Successful SELECT operation using ams_app.
Figure 7. Successful INSERT operation using ams_app.
Figure 8. Denied UPDATE operation using ams_viewer.


Table 1 (page 65):
| 10 | ams_encoder | UPDATE applicant SET phone = ‘09999999999’ WHERE applicant_id = 1; | Denied | Denied |
| 11 | ams_app | CREATE DATABASE test_db; | Denied | Denied |
| 12 | ams_app | CREATE TABLE public.test_tbl (id INT); | Denied | Denied |


## Page 66

Figure 9. Denied CREATE DATABASE operation using an ordinary account.
4.8 Group 8


Table 1 (page 66):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | catering_app | SELECT * FROM public.menu_items; | Allowed | Allowed |
| 2 | catering_app | INSERT INTO public.customers (full_name, email, phone) VALUES ('Test Customer', 'test@example.com', '09170000000'); | Allowed | Allowed |
| 3 | catering_app | UPDATE public.reservations SET status = 'Confirmed' WHERE id = 1; | Allowed | Allowed |
| 4 | catering_app | DELETE FROM public.cancellations WHERE id = 1; | Allowed | Allowed |
| 5 | app_readonly_grp | SELECT * FROM public.reservations; | Allowed | Allowed |
| 6 | app_readonly_grp | UPDATE public.customers SET phone = '09999999999' WHERE id = 1; | Denied | Denied |


## Page 67

Testing Remarks
Verification in pgAdmin confirmed that catering_app (inheriting app_runtime_grp) successfully executed
standard operational queries across all tables in schema public. Switching to app_readonly_grp confirmed
that read-only accounts could query data but were blocked by PostgreSQL from executing INSERT,
UPDATE, or DELETE operations. Furthermore, ordinary non-superuser accounts were denied
system-level administrative DDL actions such as CREATE DATABASE.
Testing Evidence
Figure 6. Successful SELECT operation using catering_app.
Figure 7. Successful INSERT operation using catering_app.
Figure 8. Denied UPDATE operation using app_readonly_grp.


Table 1 (page 67):
| 7 | app_readonly_grp | INSERT INTO public.payments (reservation_id, amount) VALUES (1, 5000.00); | Denied | Denied |
| 8 | catering_app | CREATE DATABASE malicious_db; | Denied | Denies |


## Page 68

Figure 9. Denied CREATE DATABASE operation using an ordinary account.
4.9 Group 9
Testing Remarks


Table 1 (page 68):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | postgres | SELECT * FROM members; | Allowed | Allowed |
| 2 | postgres | INSERT INTO department (department_name, description) VALUES (‘Legal’, ‘Handles contracts and compliance.’); | Allowed | Allowed |
| 3 | postgres | UPDATE application SET status_id = 2 WHERE application_id = 1; | Allowed | Allowed |
| 4 | postgres | UPDATE application_status SET status_name = ‘Hired Now’ WHERE status_id = 1; | Denied | Denied |
| 5 | postgres | SELECT * FROM interview; | Allowed | Allowed |
| 6 | postgres | UPDATE applicant SET phone = ‘09999999999’ WHERE applicant_id = 1; | Allowed | Allowed |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | Unauthorized account (event_app) | DELETE FROM application WHERE application_id = 1; | Denied | Denied |


## Page 69

The verification used the postgres account, which is the account the Group 9 application connects with by
default. It could read, insert, and update records and could also create tables and databases, because it is a
superuser and no restricted application account exists in the delivered database. Deleting a membership
plan still referenced by memberships was rejected by the foreign key constraint
memberships_plan_id_fkey, which is a data-integrity rule and not a privilege restriction. An unrelated
server account (event_app) was denied access to the Group 9 tables. These tests use SET ROLE and
direct SQL; they do not verify password authentication
Figure 9.1 Successful SELECT operation using the postgres account.
Figure 9.2 Successful INSERT operation using the postgres account
Figure 9.3 Denied DELETE of a membership plan still referenced by memberships (foreign key
constraint).
Figure 9.4 Denied SELECT operation using an unauthorized account (event_app).


## Page 70

Figure 9.5 CREATE DATABASE operation allowed for the postgres account (no restriction).
Testing Remarks


Table 1 (page 70):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | reserveit_app | SELECT * FROM room WHERE is_active = true; | Allowed | Allowed |
| 2 | reserveit_app | INSERT INTO room (room_number, capacity, building) VALUES ('TEST-101', 30, 'IT Building'); | Allowed | Allowed |
| 3 | reserveit_reporter | SELECT * FROM reservation; | Allowed | Allowed |
| 4 | reserveit_reporter | UPDATE room SET capacity = 50 WHERE room_number = 'TEST-101'; | Denied | Denied |
| 5 | reserveit_app | CREATE DATABASE malicious_db; | Denied | Denied |
| 6 | reserveit_reporter | INSERT INTO room (room_number) VALUES ('TEST-102'); | Denied | Denied |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | Unauthorized account | Access restricted administrative schema objects | Denied | Denied |


## Page 71

The access-control verification confirmed that the ReserveIT runtime application account (reserveit_app)
can successfully perform all required operational queries, insertions, and updates, while the reporting
account (reserveit_reporter) is strictly restricted to read-only queries and prevented from modifying
database records. Furthermore, ordinary accounts are blocked from performing administrative
database-level DDL or creation operations.
Testing Evidence
Figure 6. Successful SELECT operation using reserveit_app
Figure 7. Successful INSERT operation using reserveit_app .
Figure 8. Denied UPDATE operation using ams_viewer.
Figure 9. Denied CREATE DATABASE operation using an ordinary account.


## Page 72

4.10 Group 10
Testing Remarks
The access-control verification confirms that the UniSync application runtime account (unisync_app) can
perform its required database operations (SELECT, INSERT, UPDATE) while the read-only audit account
(unisync_auditor) can only retrieve approved records.
The tests also verify that ordinary application accounts cannot perform administrative operations such as
creating databases or modifying records outside their assigned privileges.
Testing Evidence
Figure 6. Successful SELECT operation using reserveit_app


Table 1 (page 72):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | unisync_app | SELECT records from grp10_unisyncdb.account | Allowed | Allowed |
| 2 | unisync_app | INSERT a valid event registration | Allowed | Allowed |
| 3 | unisync_auditor | SELECT * FROM organization; | Allowed | Allowed |
| 4 | unisync_auditor | UPDATE an event schedule record | Denied | Denied |
| 5 | unisync_app | CREATE DATABASE test_db; | Denied | Denied |
| 6 | unisync_auditor | INSERT a record into event | Denied | Denied |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | Unauthorized account | Access restricted table | Denied | Denied |


## Page 73

Figure 7. Successful INSERT operation using reserveit_app .
Figure 8. Denied UPDATE operation using ams_viewer.
Figure 9. Denied CREATE DATABASE operation using an ordinary account.


## Page 74

4.11 Group 11
Testing Remarks
The access-control verification confirms that the ReserveIT application runtime account can perform its
required database operations while the read-only account can only retrieve approved records.
The tests also verify that ordinary application accounts cannot perform administrative operations such as
creating databases or modifying records outside their assigned privileges.
Testing Evidence
Figure 6. Successful SELECT operation using reserveit_app
Figure 7. Successful INSERT operation using reserveit_app .


Table 1 (page 74):
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 1 | reserveit_app | SELECT records from reservation | Allowed | Allowed |
| 2 | reserveit_app | INSERT a valid test reservation | Allowed | Allowed |
| 3 | reserveit_viewer | SELECT * FROM material; | Allowed | Allowed |
| 4 | reserveit_viewer | UPDATE a reservation record | Denied | Denied |
| 5 | reserveit_app | CREATE DATABASE test_db; | Denied | Denied |
| 6 | reserveit_viewer | INSERT a record into reservation | Denied | Denied |
| No. | Account Used | SQL Statement / Operation | Expected Result | Actual Result |
| 7 | Unauthorized account | Access restricted table | Denied | Denied |


## Page 75

Figure 8. Denied UPDATE operation using ams_viewer.
Figure 9. Denied CREATE DATABASE operation using an ordinary account.
ISSUES ENCOUNTERED AND RESOLUTIONS


Table 1 (page 75):
Project Issue Encountered Cause Resolution / Action Taken


## Page 76

4. ACCESS-CONTROL VERIFICATION AND TESTING
The purpose of verification is to establish that the access-control configuration behaves as intended. Each test records
the account used, the operation attempted, the expected result, and the actual result. Successful operations show that
legitimate application work remains possible. Denied operations show that permissions are not broader than
necessary. Both kinds of evidence are required: a configuration that blocks everything is not useful, while a
configuration that allows everything is not secure.
4.1 Interpretation of the project test results
Group 1 – DropBoxed. The test table demonstrates the intended distinction between the runtime account and the
read-only account. Runtime operations such as reading and inserting application records are expected to succeed,
while modification attempts through the viewer account are expected to be rejected. The screenshots provide the
corresponding pgAdmin output. These tests demonstrate database-level restrictions for the tested objects; they do not
independently prove that every resident and staff feature in the web application is correctly authorized.
Group 2 – Eventer. The verification checks that event_app can perform normal application operations and that
restricted or administrative actions are unavailable to the runtime account. This supports the separation between
runtime use and Flyway migration ownership. The account attribute evidence also matters because it shows that the
runtime login is not intended to possess elevated server-wide attributes.
Group 4 – HealthBridge. The tests show both successful reads and updates for selected clinical records and denied
access to an object for which the runtime account lacks permission. The screenshots also show a denied CREATE
DATABASE operation. The reported inability to access the appointment-details view under current grants is an
important finding: it indicates that the view’s access path or underlying object permissions need review before that
feature can be considered fully supported by the runtime account.
Group 5 – SHIORIcafe. The verification table includes menu retrieval, valid reservation insertion, rejection of
overlapping reservations by an exclusion constraint, access to an approved reporting view, and denied attempts to
update reservations or read staff password hashes. Some results are marked Pending confirmation. These entries must
not be interpreted as completed successful tests until they have been rerun and their actual outcomes recorded. The
duplicate identity value encountered during setup required sequence synchronization before repeating the reservation
tests.
Group 6 – Car Rental. The runtime account can read vehicles, insert audit entries, and update an application record,
but it is denied deletion of audit history and customer records. The reporting account can read approved rental-rate
and non-sensitive customer data but cannot read password hashes or update vehicle records. The DBA account can
perform the documented data-maintenance operation. Ordinary accounts are denied CREATE TABLE and CREATE
DATABASE.
Group 7 – Applicant Management. The runtime account can perform routine applicant and application operations
but cannot modify the application_status lookup table. The viewer can read interview information but cannot update
or delete applicant records. The encoder can insert an applicant but cannot inspect interviews or update existing
applicant data. These tests illustrate how distinct database accounts can reflect different work responsibilities.
Group 8 – Catering. The runtime account can retrieve menu items and perform customer, reservation,
payment-related, and cancellation operations according to the tested grants. The read-only group can retrieve
approved records but is denied UPDATE and INSERT. The runtime account is also denied database creation. The
report records a denial for CREATE DATABASE; the spelling variation in the actual-result cell should be
standardized in the final table.
Group 9 – Batumbakal Gym. These tests reveal a security gap rather than successful least-privilege enforcement.
The application uses postgres, which can read and modify records and perform administrative operations because it is
a superuser. A foreign-key rejection when deleting a membership plan is a data-integrity restriction, not an
access-control denial. Similarly, rejection of an unrelated account is evidence of database isolation, but it does not
compensate for the application’s unrestricted superuser connection. The report appropriately distinguishes these
outcomes.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 7


## Page 77

Group 10 – UniSync. The runtime account can read application data and insert a valid event registration. The auditor
can read approved organization information but cannot update schedules or insert event records. The runtime account
is denied database creation, and an unauthorized account is denied access to a restricted table. These results support
the intended runtime/auditor separation for the tested operations.
Group 11 – ReserveIT. The runtime account can retrieve active rooms and insert a test room record. The reporting
account can read reservation data but cannot update room capacity or insert new records. The runtime account is
denied CREATE DATABASE, and an unauthorized account cannot access restricted administrative objects. These
results support the separation of operational and reporting responsibilities.
4.2 Limits of the evidence
A successful SQL query confirms only the tested statement, object, and account. It does not automatically prove that
every application route or every table is correctly protected. Where the report uses SET ROLE, the test checks role
privileges within the current database session but does not verify that the account can authenticate using its password.
Where an account uses a superuser connection, object-level tests cannot establish least privilege because superuser
authority bypasses ordinary permission checks. Any test marked Pending confirmation remains incomplete until it is
rerun and the result is documented.
The report should also ensure that screenshots and captions identify the same project and account as the adjacent test
table. Some evidence captions in the later pages repeat account or group labels from other sections. The original
screenshots have been retained; the captions should be checked against the corresponding test record before final
submission.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 8


## Page 78


Table 1 (page 78):
| Group 1 | Separate PostgreSQL application roles and login accounts are not included in the uploaded repository. | The repository provides database creation, schema initialization, and seed scripts but does not include dedicated PostgreSQL role-management scripts. | Prepare separate PostgreSQL group roles and login accounts based on the application's database access requirements. |
| Group 2 | The database setup script creates the database, login accounts, schema, and required extension, but the application tables are not immediately available after executing the script. | The project uses Flyway database migrations to create and manage application tables. The setup script is not designed to create the application tables directly. | Started the Spring Boot backend using the configured local database credentials. Flyway automatically executed the migration scripts, creating the application tables, inserting the initial application roles, and applying the runtime privileges. |
| Group 4 | The application database account has DELETE permission on backup records, although permanent deletion is described as an admin-only function. | hb_app inherits hb_staff, which has DELETE permission on deleted_records. Admin-only restrictions are handled by the application rather than separate database accounts. | Verified the inherited permissions and documented the concern. Recommended separating privileged database operations from routine application access. No permission changes were applied during testing. |
| Group 5 | The application initially failed to read the .env file and connect to PostgreSQL. | Configuration formatting was incompatible with the file parser, the host still contained the example Neon address, and the SSL setting used disabled instead of disable. | Corrected the configuration formatting, enclosed the password in quotation marks, changed the host to localhost, and set DB_SSLMODE=disable. Connection succeeded, allowing the Manager account to be created. |
| Group 6 | The schema script reported two errors: “there is no unique constraint matching given keys for referenced table staff” and “no schema has | The payment_received_by_fke y foreign key is defined before the staff primary key in schema.sql, and the inspection_item table at the end of the file is | Ran the inspection_checklist.sql migration, which created the inspection_item table. The missing payment_received_by_fkey foreign key was reported to the project owners. |


## Page 79


Table 1 (page 79):
|  | been selected to create in.” | created after the search_path was cleared. |  |
| Group 7 | The schema script failed to create the interview table, and the seed script inserted no records. | The interview column was named results, while the CHECK constraint referenced the result. Because the seed script runs in a single transaction, the error rolled back all inserts. | Renamed the column to result in 01_schema.sql and 02_seed.sql, recreated the database, and reran both scripts successfully. |
| Group 8 | catering_app failed to insert records into identity columns, throwing a sequence permission error. | GRANT DML ON ALL TABLES grants table-level access but omits USAGE on underlying PostgreSQL GENERATED AS IDENTITY sequences. | Added GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO app_runtime_grp, app_admin_grp; to database/roles.sql. |
| Group 9 | Deleting a membership plan in the web interface returned a raw HTTP 500 error with a stack trace. | The plan was still referenced by memberships, so the foreign key rejected the delete, and the application does not handle the exception. | Confirmed the constraint works as designed and recorded the missing error handling for the project owners. |
| Group 9 | Role accounts described in the documentation (gym_app, gym_readonly) do not exist in PostgreSQL | The repository contains schema, seed, and migration scripts but no role-creation scripts; the role commands appear only in docs/ROLES.md. | Documented access control as delivered (single postgres account) and did not run the role commands. |
| Group 10 | Separate PostgreSQL application accounts and role-management scripts were not bundled in the base repository; role commands appear only in documentation files. | The project repository contained the core schema and seed data (init.sql, seed.sql) but lacked dedicated role creation scripts to enforce least-privilege security[cite: 10]. | Configured and executed dedicated PostgreSQL role creation and permission scripts establishing unisync_app, unisync_auditor, and unisync_dba with precise constraints and data access rules. |


## Page 80

AI USAGE DECLARATION


Table 1 (page 80):
Group 11 Separate PostgreSQL application accounts and role-management scripts were not bundled in the base repository. The project repository contained the core schema and seed data but lacked dedicated role creation scripts to enforce least-privilege security. Configured and executed dedicated PostgreSQL role creation and permission scripts establishing reserveit_owner, reserveit_app, reserveit_reporter, and reserveit_dba with precise constraints and data access rules.


Table 2 (page 80):
| AI Tool | Purpose / Task | Validation and Modifications |
| ChatGPT | Assisted in understanding PostgreSQL role management, user creation, privilege assignment, and least-privilege access control. | Reviewed, modified, and tested SQL statements in PostgreSQL |
| Claude | Assisted in reviewing SQL scripts, designing database access-control statements, and troubleshooting permission-related errors. | Reviewed, executed, and validated all SQL queries and testing evidence directly within the pgAdmin environment. |


## Page 81

5. ISSUES ENCOUNTERED, RESOLUTIONS, AND TECHNICAL
FINDINGS
The issues section documents differences between the database setup expected from project documentation and the
behavior observed during installation or testing. Recording these findings is part of database administration because a
setup that works only after undocumented manual changes is difficult to reproduce and maintain.
5.1 Explanation of the recorded issues
Group 1 – Missing PostgreSQL role scripts. The repository supplied database creation, schema initialization, and
seed scripts but did not include separate PostgreSQL login-role creation or membership scripts. The group therefore
documented a least-privilege role design based on the application’s access requirements. The distinction is important:
proposed accounts should not be described as part of the original delivered configuration unless the role scripts were
actually executed and verified.
Group 2 – Flyway migration dependency. The initial setup created the database, login accounts, schema, and
extension, but the application tables appeared only after the Spring Boot backend started and Flyway ran its
migrations. This is expected for a migration-managed project. The database initialization process therefore has two
stages: provisioning the database environment and applying application schema migrations.
Group 4 – Broad DELETE permission on backup records. hb_app inherits hb_staff permissions, including
DELETE on deleted_records. Since the application documentation describes permanent deletion as
administrator-only, this permission is broader than the intended routine runtime responsibility. The group verified and
documented the concern and recommended separating privileged deletion from ordinary runtime access. No
permission change was applied during the test.
Group 5 – Environment configuration prevented connection. The initial failure was related to incompatible .env
formatting, an example remote database host, and an invalid SSL mode value. Correcting the configuration to use
localhost, valid formatting, a quoted password value, and DB_SSLMODE=disable allowed the application to connect.
This demonstrates that connection failures can arise from configuration parsing and connection parameters rather than
from schema or privilege errors.
Group 6 – Schema creation order and search path. The foreign key referencing staff was declared before the
referenced key was available, so PostgreSQL could not create the constraint. A later table creation also occurred after
the search_path had been cleared, leaving no selected schema. The inspection_checklist.sql migration created the
missing inspection_item table. The missing payment_received_by_fkey was reported to the project owners rather than
silently treated as fixed.
Group 7 – Constraint referenced the wrong column name. The interview table declared a column named results
while its CHECK constraint referenced result. Because the seed script executed inside one transaction, the schema
error caused the transaction to roll back and no seed rows were inserted. Renaming the column consistently in the
schema and seed scripts, recreating the database, and rerunning the scripts resolved the recorded issue.
Group 8 – Identity sequence privileges. Table-level DML grants did not provide the required permission on
PostgreSQL identity sequences. The runtime role could be allowed to INSERT into a table but still fail when the
database needed to obtain a generated identifier. Adding USAGE and SELECT privileges on the sequences in the
public schema resolved the recorded permission issue for the runtime and administrator group roles.
Group 9 – Foreign-key rejection and missing exception handling. Deleting a membership plan that is still
referenced by existing memberships violates referential integrity. PostgreSQL correctly rejected the deletion. The
problem was that the application returned a raw HTTP 500 response and stack trace instead of handling the expected
constraint error gracefully. The group recorded this for the project owners; the database constraint itself should remain
in place.
Group 9 – Proposed roles not implemented. The documentation mentioned gym_app and gym_readonly, but the
delivered database did not contain those roles or role-creation scripts. The application continued to use the postgres
account. The group documented the actual configuration and did not claim that the suggested accounts were
implemented.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 9


## Page 82

Groups 10 and 11 – Role management absent from the base repository. The base project repositories contained
schema and seed data but did not bundle the complete PostgreSQL role-management scripts. The group created and
executed separate role and privilege configurations for UniSync and ReserveIT for this activity. The report identifies
the resulting runtime, read-only/reporting, and administrative/owner accounts.
5.2 Overall security assessment
The report shows that the group did more than create databases. It inventoried database objects, distinguished
application roles from PostgreSQL roles, prepared access plans, implemented grants and restrictions, tested allowed
and denied operations, and recorded setup problems. The strongest examples of least-privilege separation appear in
the projects with distinct runtime and reporting accounts, such as Car Rental, Applicant Management, Catering,
UniSync, and ReserveIT. Eventer also separates application runtime from migration ownership.
The most significant unresolved or qualified findings are the use of a superuser connection by Batumbakal Gym, the
broad DELETE permission inherited by HealthBridge’s runtime account, and the SHIORIcafe tests still marked
Pending confirmation. These should remain visible in the report because they are material findings, not details to be
hidden by positive summary language.
5.3 Final conclusion
Activity 4 demonstrates that database security requires more than creating a username and password. A secure
PostgreSQL environment needs a clear separation of login identities, group roles, object privileges, and administrative
responsibilities. It also requires verification through actual database operations. The project comparisons show that
application-level permissions and database-level permissions serve different purposes: application logic governs what
a signed-in person can do through the system, while PostgreSQL privileges govern what a database connection can do
directly.
The findings also show why accurate documentation matters. Migration tools, identity sequences, schema search
paths, foreign-key constraints, inherited role memberships, and superuser accounts can all affect the outcome of a
setup or test. By recording both successful configurations and remaining limitations, the group provides a more
reproducible and technically transparent account of the work.
5.4 Editorial checks before submission
(cid:127) Confirm that every SHIORIcafe test currently marked Pending confirmation has been rerun and its actual result
updated.
(cid:127) Review the repeated or mismatched screenshot captions in the UniSync and ReserveIT testing pages so each caption
names the correct project, account, and operation.
(cid:127) Standardize the actual-result wording in the Catering CREATE DATABASE test.
(cid:127) Keep the Batumbakal Gym superuser finding explicit; do not describe the current setup as least-privilege.
(cid:127) Keep the HealthBridge DELETE permission concern explicit unless a verified SQL change is made.
(cid:127) Ensure the repository contains the SQL scripts and evidence referred to in the PDF, and ensure no real passwords or
secrets appear in screenshots or documentation.
AI USAGE DECLARATION – EXPLANATION
The declaration on the final original page states that ChatGPT and Claude were used to assist with understanding
PostgreSQL role management, privilege assignment, SQL review, and troubleshooting. It also states that generated or
reviewed SQL was checked by execution in PostgreSQL/pgAdmin and that the testing evidence was validated in the
database environment. The declaration should accurately reflect the work actually performed by the group and should
not imply that AI output was accepted without human review.
COMP 018 – Database Administration | Activity 4 | Expanded written explanations 10
