# A2_Blueprint


## Page 1

ACTIVITY 2
Database Setup & Application
Database Blueprint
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

Activity 2 - DATABASE SETUP & APPLICATION DATABASE
BLUEPRINT
This activity serves as the planning and setup stage of your group's database project. You will establish
and verify a PostgreSQL environment, propose an application, analyze its requirements, define business
rules, develop its database design, and document the planned system architecture. The goal is not to rush
into coding. The goal is to produce a design that is clear enough to guide implementation and future
database administration.
Your group database will become a working database environment that can be used in subsequent
Database Administration activities.
Learning Objectives
Set up and verify a PostgreSQL database environment.
Apply the database design process to a proposed application.
Analyze requirements and translate them into data requirements and business rules.
Develop a conceptual database model using an ERD.
Translate the conceptual model into a relational schema.
Apply normalization and integrity constraints to the proposed design.
Plan the PostgreSQL database structure and initial SQL/DDL implementation.
Design and justify an appropriate application architecture.
Document the database so that another person can understand and manage it.
Project Principle
PLAN FIRST. BUILD SECOND. Your database design and architecture must be documented
and approved before substantial application development.
Important: AI-Assisted Development
AI tools may be used in this project. However, AI may assist with implementation; it does not replace
your responsibility for the system design.
You may use AI to generate source code, SQL, boilerplate, debugging suggestions, documentation
drafts, or test data.
The group must decide and document the requirements, business rules, ERD, relational schema,
normalization, constraints, architecture, and technology choices.
All AI-generated code must be reviewed, tested, and understood by the group.
The group must disclose how AI was used in the project.
During consultation or checking, members may be asked to explain their database design or
implementation.


Table 1 (page 2):



## Page 3

PART 1 — POSTGRESQL SETUP & VERIFICATION
Complete the following checklist for the group's development environment. Students may use Windows,
Linux, macOS, or an available laboratory computer. If PostgreSQL is already installed, verify the existing
installation instead of reinstalling it unnecessarily.
A. Before Installation / Environment Planning


Table 1 (page 3):
| Task / Requirement | Status | Evidence / Notes |
| Operating system identified | Completed | Figure 1. Windows About page showing the processor, installed RAM, system type, and Windows edition and version. Windows 11 Home Single Language, version 25H2, OS build 26200.9457, 64-bit operating system on an x64-based processor. |
| CPU and RAM considered | Completed | Processor: 13th Gen Intel® Core™ i5-13420H (2.10 GHz). Installed RAM: 16.0 GB (15.7 GB usable). Graphics: Intel® UHD Graphics (128 MB). Windows 11 64-bit, Intel Core i5-13420H, 16 GB RAM. These resources comfortably exceed what a single-node PostgreSQL development server requires. Evidence: see Figure 1 above. |
| PostgreSQL version selected / documented | Completed | Figure 2. Table of PostgreSQL versions (13–18) against the 64-bit Windows platforms they support. PostgreSQL 18 was selected for the project as the latest major version. The table lists each PostgreSQL version (18 down to 13) with the 64-bit Windows releases it supports. The installed build is PostgreSQL 18.6. |


## Page 4

Written Summary — Environment Planning
The group's database server runs on a personal laptop (device name withheld) with Windows 11 Home
25H2 (64-bit), a 13th-generation Intel Core i5-13420H processor, and 16 GB of RAM (15.7 GB usable).
PostgreSQL 18 was chosen as the latest major release and was installed to C:\Program
Files\PostgreSQL\18 on the C: drive, which has 61.6 GB free. The server listens on the standard
port 5432 on localhost, and the default administrative role is postgres. This is a single-node
development environment, which is appropriate for the scale of the Pawpaw project.


Table 1 (page 4):
| Task / Requirement | Status | Evidence / Notes |
| Storage location considered | Completed | Figure 3. Windows (C:) drive showing 61.6 GB free of 199 GB. PostgreSQL will be installed on the computer's C: drive, which has 61.6 GB free of 199 GB, sufficient available storage for the project. (The whole device shows 138 GB of 477 GB used.) |
| PostgreSQL port identified | Completed | Figure 4. SQL Shell (psql) start-up prompts showing the default connection values. Port: 5432 (the PostgreSQL default). The SQL Shell prompts show Server [localhost], Database [postgres], Port [5432], and Username [postgres]. The password prompt appears without any value shown. |
| Installation / data location documented | Completed | C:\Program Files\PostgreSQL\18 |
| Intended environment identified (personal computer, laboratory computer, VM, etc.) | Completed | Personal laptop |


## Page 5

B. Installation and Verification


Table 1 (page 5):
| Task / Requirement | Status | Evidence / Notes |
| PostgreSQL installed or existing installation verified | Completed | Figure 5. SQL Shell (psql) connected successfully to the local server. The SQL Shell (psql) connected to the local server and reports psql (18.6) with the prompt postgres=#. The console warns that code page 437 differs from Windows code page 1252; this only affects 8-bit characters in the shell. |
| PostgreSQL service is running | Completed | Figure 6. Windows Services list showing the postgresql-x64-18 service with status Running. The Windows service postgresql-x64-18 (description “Provides relational database storage”) has the status Running. |
| psql command-line client is accessible | Completed | Figure 7. psql command-line client opened and connected as the postgres role. The psql client opens, connects to localhost:5432 as postgres and shows version 18.6, so the command-line client is accessible. |
| PostgreSQL version checked using psql --version | Completed | Figure 8. PowerShell output of the psql --version command (user name blurred). Running psql --version in PowerShell returns psql (PostgreSQL) 18.6, confirming the client is on the system PATH. |


## Page 6

The Lesson 2 installation workflow specifically emphasizes considering the operating system,
PostgreSQL version, resources, storage, port, installation/data location, and intended environment before


Table 1 (page 6):
| Task / Requirement | Status | Evidence / Notes |
| Connection to PostgreSQL server established | Completed | Figure 9. pgAdmin query tool running SELECT version(); with the result in the Data Output tab. In pgAdmin, SELECT version(); returns one row: PostgreSQL 18.6 on x86_64-windows, compiled by msvc- 19.44.35228, 64-bit. This confirms a working graphical connection to the server. |
| PostgreSQL server version verified using SELECT version(); | Completed | Figure 10. psql session executing SELECT version(); and returning one row. The same query run in psql returns PostgreSQL 18.6 on x86_64-windows, compiled by msvc- 19.44.35228, 64-bit (1 row). |
| Database creation capability verified | Completed | Figure 11. pgAdmin query tool executing CREATE DATABASE vet_db; with the success message. The statement CREATE DATABASE vet_db; was executed. The Messages tab shows CREATE DATABASE and “Query returned successfully in 1 secs 249 msec.”, proving that the role can create databases. |
| Connection to the project database verified | Completed | Figure 12. pgAdmin connection label for the vet_db database. pgAdmin shows an active connection labelled vet_db/postgres@PostgreSQL 18: database vet_db, role postgres, server PostgreSQL 18. vet_db is the test database used during setup verification; the application's own database name is documented in Parts 11 and 12. |


## Page 7

installation; after installation, students verify psql, the service, a connection, and SELECT version().
C. Evidence Required
Screenshot of PostgreSQL version verification.
Screenshot showing the PostgreSQL service running.
Screenshot of a successful psql connection.
Screenshot showing SELECT version(); executing successfully.
Screenshot showing the project database exists and can be accessed.
Do not include passwords or other sensitive credentials in screenshots.
Evidence Checklist — Where Each Item Is Shown
No password appears in any screenshot; the password prompt in the SQL Shell is shown empty, and the Windows user
name in the psql --version screenshot is blurred.


Table 1 (page 7):
| Required evidence | Where it appears | What it proves |
| PostgreSQL version verification | Version-check screenshot (psql --version) | The installed client is PostgreSQL 18.6. |
| PostgreSQL service running | Windows Services screenshot | Service postgresql-x64-18 has the status Running. |
| Successful psql connection | SQL Shell (psql) screenshots | Connected to localhost:5432 as postgres; prompt postgres=# appears. |
| SELECT version(); executed | pgAdmin and psql screenshots | The server reports PostgreSQL 18.6 on x86_64-windows, 64-bit. |
| Project database exists and is accessible | CREATE DATABASE and connection screenshots | A database can be created and opened (vet_db during verification). |


## Page 8

PART 2 — APPLICATION PROPOSAL
Choose an application that requires a relational database. The group may propose its own idea. Original
ideas are encouraged as long as the scope is realistic for the group and suitable for PostgreSQL.
Minimum Application Requirements
The application solves a recognizable problem or supports a real process.
The application has identifiable users.
The application stores persistent data.
The application contains multiple related entities.
The application supports meaningful CRUD operations.
The application has identifiable business rules.
The database can be implemented using PostgreSQL.
The scope is realistic for the available time and group size.
A. Project Proposal
Application Name
Pawpaw (Pawpaw Clinic — Veterinary Appointment and Pet Management System)
Problem Statement
Veterinary clinics may experience long waiting lines, inconsistent appointment scheduling, difficulty
managing pet records, and errors when recording information. These problems can make it difficult for
clinic staff to properly organize appointments and keep track of each pet's medical history. They can also
cause delays and inconvenience for pet owners, especially when appointments are not properly recorded
or managed.
The proposed Veterinary Appointment and Pet Management System, Pawpaw, is developed to provide a
centralized and organized way to manage appointments, pet information, medical records, services, and
other clinic records. It can help reduce scheduling conflicts, minimize errors, and make important
information easier to access. For veterinary clinics, the system can make daily tasks more organized,
while pet owners can conveniently book appointments, check their appointment history, and keep track of
their pets' records.
General Objective
The general objective of Pawpaw is to develop an organized and easy-to-use system that helps veterinary
clinics manage appointments, pet information, medical records, and clinic services. It aims to reduce
scheduling problems and errors while making clinic services more convenient for both the staff and pet
owners.
Provide a registration and login feature for pet owners.
Allow pet owners to add, update, and manage their pets' information.
Manage veterinarian information, including their specialization and details.
Allow pet owners to book, reschedule, and cancel appointments.
Help clinic staff manage and update appointment schedules and statuses.
Store and manage pet medical records, including diagnosis, treatment, and vaccination.
Manage veterinary services and their corresponding prices.


## Page 9

Record and track the appointment history of each pet.
Record prescriptions given during veterinary consultations.
Record vaccination given to registered pets.
Provide search and filter functions for easier access to clinic records.
Generate basic dashboards about appointments, services, and veterinarians.
Target Users
The proposed Veterinary Appointment and Pet Management System is intended for the following users:
Pet Owners - Register their pets, book and manage appointments, view medical records,
vaccination records, and appointment history.
Veterinarians - View their appointments, access pet information, and record diagnoses,
treatments, prescriptions, and other medical details.
Veterinary Clinic Staff or Receptionists - Manage appointments, pet owner records, services,
and other daily clinic information.
Veterinary Clinic Administrators - Manage users, veterinarians, services, records, and
dashboard information.
These four target users correspond exactly to the four application roles stored in USER_ACCOUNT.role
and enforced by the server: Pet Owner, Veterinarian, Staff, and Admin. The table below summarizes
what each role can do in the implemented system.
Scope / Boundaries
Pawpaw will provide a centralized platform for managing common veterinary clinic activities and pet
records. The system will cover owner registration and login, pet registration, veterinarian management,
appointment booking and management, pet medical records, veterinary services and pricing, appointment
history, vaccination records, prescription records, search and filtering, and basic dashboard. Pet owners
can use the system to manage their pets and appointments, while veterinarians and clinic staff can manage
appointments and update relevant pet and clinic records.
The system will be limited to appointment and record management and will not replace the professional
judgment or physical services of veterinarians. It will not provide automated diagnosis, emergency
veterinary care, online veterinary consultation, laboratory testing, or medicine delivery. The system will
also not include online payment processing or integration with external veterinary clinics, pharmacies, or
insurance providers. Medical information and treatment records will be entered and managed by
authorized clinic staff or veterinarians rather than being automatically generated by the system.


Table 1 (page 9):
| Application role | What the role can do in the implemented system |
| Pet Owner | Registers an account, manages own profile and pets, requests appointments (created with status Pending), cancels or requests a reschedule of upcoming appointments, and views own medical records, prescriptions, vaccination history, and notifications. |
| Veterinarian | Views assigned appointments and patients, starts and completes visits, saves medical records with prescriptions, and records vaccinations. |
| Staff | Registers walk-in owners and pets, books and manages appointments (approve, check in, reschedule, cancel), records visits and vaccinations, and sends vaccination reminders. |
| Admin | Creates and manages user accounts, veterinarians, owners, and services; oversees appointments; views reports and the audit log, including CSV export. |


## Page 10

Within this scope the implemented system additionally sends in-app notifications, password-reset codes
by email, and vaccination reminders by SMS. These are communication features for the clinic's own
users; they are not integrations with outside clinics, pharmacies, or insurers.
B. Proposed Features
List at least 8 major functional requirements/features.


Table 1 (page 10):
| # | Functional Requirement / Feature | Priority | How the feature is realized in the system |
| 1 | Owner Registration and Login | High | Owners self-register and sign in; accounts are stored in USER_ACCOUNT and OWNER. Passwords are hashed with bcrypt and a password reset by emailed code is available. |
| 2 | Pet Registration | High | Owners, staff, and admins add and edit pets in the PET table, each linked to exactly one owner. |
| 3 | Veterinarian Management | High | Admins add, edit, and activate or deactivate veterinarians (VETERINARIAN with a linked USER_ACCOUNT). |
| 4 | Appointment Booking | High | Owners, staff, and admins book appointments for a pet, optionally selecting a veterinarian and services. |
| 5 | Appointment Management | High | Staff and admins approve, check in, reschedule, cancel, or mark appointments; owners may cancel or request a reschedule. |
| 6 | Pet Medical Records | High | Veterinarians record diagnosis, treatment, and notes in MEDICAL_RECORD (one per appointment). |
| # | Functional Requirement / Feature | Priority | How the feature is realized in the system |
| 7 | Veterinary Services Management | Medium | Admins maintain the SERVICE catalogue and prices; services are attached to appointments through APPOINTMENT_SERVICE. |
| 8 | Appointment History | High | Each pet's appointments are kept and can be viewed by the owner, staff, and veterinarians. |
| 9 | Vaccination Records | Medium | Vaccines, dates administered, and next due dates are stored in VACCINATION; reminders can be sent. |
| 10 | Prescription Records | Medium | Medications, dosage, instructions, and quantity are stored in PRESCRIPTION under a medical record. |
| 11 | Search and Filter | Low | Lists of owners, pets, appointments, and records can be searched and filtered by status or keyword. |
| 12 | Dashboard | Low | Role-specific dashboards, plus admin reports built from appointment data. |


## Page 11

PART 3 — REQUIREMENTS ANALYSIS
Requirements analysis determines what the database needs to represent and what operations it needs to
support. Do not rely entirely on assumptions. Consider how information would actually be collected,
stored, updated, and used.
A. Requirements Sources
Identify the sources your group actually used:
Diego, V. J., Bacol, J. C., Ratunil, J. Van, ao, G. S., Santo, D. K., & Romero, M. (2026). Veterinary clinic
management system. International Journal of Innovative Science and Research Technology, 10(12),
2308. https://doi.org/10.38124/ijisrt/25dec1332
Kogan, L., Schoenfeld, R., & Santi, S. (2019). Medical updates and appointment confirmations: Pet
owners” perceptions of current practices and preferences. Frontiers in Veterinary Science, 6.
https://doi.org/10.3389/fvets.2019.00080
How the Sources Shaped the Requirements
Owner interviews and the review of existing clinic systems identified the core functions the
group adopted: appointment scheduling, pet profiles, medical-history access, and communication


Table 1 (page 11):
| Task / Requirement | Status | Evidence / Notes |
| Interviews or consultation with intended users | Conducted | Conducted interviews with pet owners to identify their experiences, needs, and difficulties related to veterinary appointments and pet record management. |
| Existing documents | Not conducted | No existing veterinary clinic documents were used. |
| Business forms | Not conducted | No existing veterinary business forms were provided. |
| Spreadsheets | Not conducted | No existing veterinary clinic spreadsheets were provided. |
| Reports | Not conducted | No existing veterinary clinic reports were provided. |
| Existing applications | Conducted | Reviewed related veterinary clinic management systems and studies to identify common system functions such as appointment scheduling, pet medical records, and client communication. |
| Task / Requirement | Status | Evidence / Notes |
| Observation | Not conducted | No direct observation of veterinary clinic operations was conducted. |
| Subject-matter expert discussion | Not conducted | No veterinary subject-matter expert was consulted. |
| Related Literature and Studies | Conducted | Used related studies on veterinary clinic management and pet-owner communication to support the identification of system requirements. |


## Page 12

between the clinic and pet owners.
Diego et al. (2026), on veterinary clinic management systems, supported the choice of centralized
records for appointments, pets, services, and medical information.
Kogan et al. (2019), on pet owners' preferences for medical updates and appointment
confirmations, supports the system's notification features: owners receive in-app notifications
when appointments are requested, approved, or changed, and when vaccinations are recorded or
due.
Sources marked Not conducted (existing forms, spreadsheets, reports, observation, and expert
discussion) were not used; the data categories below therefore rest on the interviews, the reviewed
systems, and the two studies.
B. Data Requirements
Identify the major categories of information the system must store. Explain why each major data category
is necessary to support the application's requirements.


Table 1 (page 12):
| # | Data category | Why it is necessary | Stored in table(s) |
| 1 | Pet Owner Information | Includes the owner's basic details and account information for the clinic to identify and manage each pet owner. | OWNER |
| 2 | Pet Information | Details about each pet, such as name, species, breed, age, and gender, in order for the clinic to properly identify and manage them. | PET |
| 3 | Veterinarian Information | Record the veterinarians' details and specializations so they can be assigned to the appropriate appointments. | VETERINARIAN |
| 4 | Appointment Information | Store the appointment date, time, reason, and status to help the clinic organize and manage schedules. | APPOINTMENT |
| 5 | Medical Record Information | Store the pet's diagnosis, treatment, and notes for veterinarians to keep track of the pet's medical history. | MEDICAL_RECORD |
| 6 | Veterinary Service Information | Note available services and their prices so the clinic can manage and display the services it offers. | SERVICE, APPOINTMENT_SERVICE |
| # | Data category | Why it is necessary | Stored in table(s) |
| 7 | Vaccination Information | Record each vaccine given to each pet and their dates to keep track of their vaccination history. | VACCINATION |
| 8 | Prescription Information | Stores the medicines prescribed to pets in order to track treatment and medication history. | PRESCRIPTION |
| 9 | User Account Information | Login details and user roles so the system can control access for pet owners, veterinarians, and clinic staff. | USER_ACCOUNT |
| 10 | Audit Log Information | Information needed to record user activities and system actions, such as logins, updates, deletions, and changes to important records for monitoring and accountability. | AUDIT_LOG |


## Page 13

During implementation, three supporting data categories were added to run the application securely. They
do not change the ten business categories above:


Table 1 (page 13):
| # | Supporting data category | Why it is necessary | Table |
| 11 | Notification Information | Delivers in-app messages to users (appointment requests, approvals, vaccination reminders) and records whether each was read. | NOTIFICATION |
| 12 | Authentication Session Information | Reserved for server-side session records (token hash, role, expiry). The current API signs short- lived tokens instead, so this table is defined but not yet used by the code. | AUTH_SESSION |
| 13 | Password Reset Information | Stores hashed one-time codes with expiry and attempt counts so a forgotten password can be reset safely. | PASSWORD_RESET_CODE |


## Page 14

PART 4 — BUSINESS RULES
Write at least 8 business rules. Each rule should describe how data should behave in the real-world
process. Your rules should help determine relationships, cardinality, keys, foreign keys, and constraints.
Additional Business Rules Enforced by the Implemented System
The following rules were found in the application code during implementation. They extend the eight
design rules above. Rules 9 and 15 are enforced by the database; the others are enforced by the Express
server inside database transactions.


Table 1 (page 14):
| # | Business Rule | Design Impact |
| 1 | Each pet owner may have an email address, and if provided, the email address must be unique. | OWNER.email column with UNIQUE constraint (USER_ACCOUNT.email is also UNIQUE). |
| 2 | A pet must be registered to exactly one owner; a pet cannot exist without a valid owner reference. | PET.owner_id FK → OWNER, NOT NULL, ON DELETE RESTRICT. |
| 3 | Each appointment must involve exactly one pet; the pet owner is identified indirectly through the pet. A veterinarian may be assigned at booking or left “to be assigned” until clinic staff assign one. | APPOINTMENT.pet_id FK NOT NULL; APPOINTMENT.veterinarian_id FK, nullable (implemented so that owner requests can be saved before assignment). |
| 4 | A single appointment can include multiple services, and a service can be included in multiple appointments. | M:N relationship between APPOINTMENT and SERVICE, resolved through the APPOINTMENT_SERVICE junction table (composite primary key; unit_price keeps the price at booking time). |
| 5 | Each veterinarian may have a license number, and if provided, the license number must be unique. | VETERINARIAN.license_number column with UNIQUE constraint. |
| 6 | Each medical record must be associated with exactly one appointment, and an appointment can have at most one medical record. | MEDICAL_RECORD.appointment_id is NOT NULL, is a foreign key referencing APPOINTMENT(appointment_id), and has a UNIQUE constraint. |
| # | Business Rule | Design Impact |
| 7 | Each appointment must have a status, and the status must be one of: Pending, Scheduled, Approved, Checked-in, In Progress, Completed, Cancelled, or No- show. | APPOINTMENT.status is NOT NULL, has a default value of Scheduled, and uses the CHECK constraint chk_appointment_status to restrict the allowed values. |
| 8 | Each vaccination record must identify the pet, vaccine type, and date administered. The administering veterinarian and the next due date are optional and, when a due date is provided, it cannot be earlier than the administration date. | VACCINATION.pet_id, vaccine_type, and date_administered are NOT NULL. veterinarian_id and next_due_date are nullable; next_due_date is protected by the CHECK constraint chk_vaccination_dates. |


Table 2 (page 14):
| # | Business rule | Where it is enforced |
| 9 | An account is either Active or Inactive and has one of four roles: Pet Owner, Veterinarian, Staff, Admin. | CHECK constraints chk_account_status and chk_user_role on USER_ACCOUNT. |


## Page 15


Table 1 (page 15):
| # | Business rule | Where it is enforced |
| 10 | Appointments requested by a Pet Owner start as Pending and wait for staff approval; appointments created by Staff or Admin start as Scheduled. | clinic.js, appointment booking route. |
| 11 | New appointments booked by owners or admins, and rescheduled appointments, must be at least 24 hours ahead (Asia/Manila time). An existing appointment within 24 hours can no longer be rescheduled. | clinic.js, 24-hour lead-time rule. |
| 12 | A pet cannot have two active appointments at the same date and time, and a veterinarian cannot have two active appointments at the same date and time. Completed, Cancelled, and No-show appointments do not count. | clinic.js, using advisory locks and row locks inside a transaction. |
| 13 | Only active pets whose owner account is active can be booked; an owner may book only their own pets. | clinic.js, booking route. |
| 14 | Owners may only cancel an upcoming appointment (Pending, Scheduled, or Approved) or request a reschedule, which returns it to Pending. They cannot reassign the veterinarian. | clinic.js, appointment update route. |
| 15 | A pet's date of birth cannot be in the future, and its gender (if given) is Male, Female, or Unknown. | CHECK constraints chk_pet_birth_date and chk_pet_gender on PET. |
| # | Business rule | Where it is enforced |
| 16 | A veterinarian can complete a visit only for an appointment assigned to them that is Checked-in or In Progress. A diagnosis is required for consultation, laboratory, and dental appointments. | integrations.js and clinic.js, visit completion and record routes. |
| 17 | Passwords must have at least 8 characters with an uppercase letter, a lowercase letter, a number, and a symbol, and no spaces. They are stored only as bcrypt hashes. Walk-in owners receive a temporary password (at least 6 characters, containing letters). | utils/password.js; bcrypt in routes. |
| 18 | The last active administrator cannot be deactivated or demoted, and an administrator cannot deactivate their own account. | clinic.js, user management route. |
| 19 | A password-reset code expires after 15 minutes and allows at most 5 attempts. | password-reset.js; PASSWORD_RESET_CODE table. |
| 20 | Important actions (sign-in, create, update) are written to the audit log with the acting user, table, record, and description. | AUDIT_LOG table; audit helper in the routes. |


## Page 16

PART 5 — CONCEPTUAL DATABASE DESIGN
Create an ERD for your proposed application. The ERD should represent the entities, attributes,
relationships, and cardinalities identified from your requirements and business rules.
Minimum ERD Requirements
At least 5 meaningful entities.
At least 1 one-to-many (1:N) relationship.
At least 1 many-to-many (M:N) relationship.
Primary keys identified.
Foreign-key relationships identified where applicable.
Cardinality clearly shown.
Associative entity/table used where needed to resolve an M:N relationship.
The ERD must be consistent with the requirements and business rules.
ERD
Insert your ERD below. Use a separate page if necessary.


## Page 17

Figure 13. Entity-relationship diagram of the Pawpaw database (generated in pgAdmin) showing the 11 core entities, their primary
and foreign keys, and relationship cardinalities.
Reading the ERD in Words
The ERD contains 11 core entities. In the diagram, a key symbol marks a primary key, a grey key marks a
foreign key, and a circled “1” marks a column with a UNIQUE constraint. A single bar on a relationship
line means “one” and a crow's foot means “many”.


Table 1 (page 17):
| Entity | Primary key | Main attributes shown in the ERD |
| USER_ACCOUNT | user_id | username (unique), password_hash, role, email (unique), account_status, created_date |
| OWNER | owner_id | user_id (FK, unique), name, email (unique), phone, address, registration_date |


## Page 18

Relationships and Cardinalities


Table 1 (page 18):
| Entity | Primary key | Main attributes shown in the ERD |
| VETERINARIAN | veterinarian_id | user_id (FK, unique), name, specialization, phone, email, license_number (unique) |
| SERVICE | service_id | service_name (unique), price, description |
| PET | pet_id | owner_id (FK), name, species, breed, date_of_birth, gender |
| APPOINTMENT | appointment_id | pet_id (FK), veterinarian_id (FK), appointment_date, appointment_time, reason, status, created_date, updated_date |
| APPOINTMENT_SERVICE | (appointment_id, service_id) | quantity — associative entity resolving the M:N between APPOINTMENT and SERVICE |
| MEDICAL_RECORD | record_id | appointment_id (FK, unique), diagnosis, treatment, notes, record_date |
| Entity | Primary key | Main attributes shown in the ERD |
| PRESCRIPTION | prescription_id | record_id (FK), medication_name, dosage, instructions, quantity, date_prescribed |
| VACCINATION | vaccination_id | pet_id (FK), veterinarian_id (FK), vaccine_type, date_administered, next_due_date, notes |
| AUDIT_LOG | audit_id | user_id (FK), action_type, table_name, record_id, action_description, action_date |


Table 2 (page 18):
| Relationship | Cardinality | Meaning |
| USER_ACCOUNT – OWNER | 1 : 0..1 | An account belongs to at most one owner; walk-in owners may have no account. |
| USER_ACCOUNT – VETERINARIAN | 1 : 0..1 | An account belongs to at most one veterinarian. |
| OWNER – PET | 1 : N | One owner registers many pets; every pet has exactly one owner. |
| PET – APPOINTMENT | 1 : N | A pet can have many appointments; each appointment is for exactly one pet. |
| VETERINARIAN – APPOINTMENT | 1 : N | A veterinarian can be assigned many appointments; an appointment has at most one veterinarian (may be unassigned at first). |
| APPOINTMENT – SERVICE | M : N | An appointment can include many services and a service can appear in many appointments, resolved by APPOINTMENT_SERVICE (two 1:N links). |
| Relationship | Cardinality | Meaning |
| APPOINTMENT – MEDICAL_RECORD | 1 : 0..1 | An appointment has at most one medical record; a record belongs to exactly one appointment. |
| MEDICAL_RECORD – PRESCRIPTION | 1 : N | A medical record can contain many prescriptions. |


## Page 19

ERD Design Notes
Explain three important design decisions made in your ERD.
1. Decision: Used appointment_id as the FK in MEDICAL_RECORD instead of adding separate pet_id
or veterinarian_id columns there.
Reason: Both the pet and the veterinarian can already be retrieved indirectly through
MEDICAL_RECORD.appointment_id → APPOINTMENT.pet_id and APPOINTMENT.veterinarian_id.
Adding them as separate columns in MEDICAL_RECORD would create redundant data and risk
inconsistency if the values ever differed from the appointment's actual pet or vet. Removing them keeps
the design normalized and avoids duplicate sources of truth.
2. Decision: Created APPOINTMENT_SERVICE as an associative entity to resolve the many-to-many
relationship between APPOINTMENT and SERVICE, using a composite primary key (appointment_id +
service_id) plus a quantity attribute.
Reason: A single appointment can include multiple services (e.g., consultation + vaccination), and a
service can be offered across multiple appointments. This many-to-many relationship cannot be
represented directly, so a junction table was required. The quantity attribute was added to support cases
where the same service might be billed more than once within one appointment. During implementation a
unit_price column was also added so that each line keeps the price that applied when the service was
added, even if the service price changes later.
3. Decision: Used date_of_birth in PET instead of storing age as a static value.
Reason: Age changes over time and would require constant updates to stay accurate, making it an
unreliable stored value. Storing date_of_birth instead allows age to be calculated whenever needed
(application-level or query-level), keeping the stored data accurate and consistent regardless of when it's
accessed.


Table 1 (page 19):
| Relationship | Cardinality | Meaning |
| PET – VACCINATION | 1 : N | A pet can have many vaccination records. |
| VETERINARIAN – VACCINATION | 1 : N | A veterinarian can administer many vaccinations (the link is optional). |
| USER_ACCOUNT – AUDIT_LOG | 1 : N | An account can appear in many audit entries. |


## Page 20

PART 6 — RELATIONAL SCHEMA
Translate the conceptual design into relational schemas. Clearly identify primary keys, foreign keys,
important nullable fields, and important uniqueness requirements.
Use the following format as a guide:
CUSTOMER
customer_id PK
name
email UQ
ORDER
order_id PK
customer_id FK
order_date
status
Your relational schemas:
USER_ACCOUNT OWNER VETERINARIAN
user_id PK owner_id PK veterinarian_id PK
username UQ user_id FK, UQ user_id FK, UQ
password_hash name name
role first_name† specialization
email UQ middle_name† phone
account_status email
last_name†
created_date license_number UQ
email UQ
display_name†
phone
phone†
address
profile_photo† photo†
registration_date
SERVICE PET APPOINTMENT
service_id PK pet_id PK appointment_id PK
service_name UQ owner_id FK pet_id FK
price name veterinarian_id FK
description species appointment_date
breed appointment_time
date_of_birth reason
gender status
allergies† created_date
notes† updated_date
photo†
cancellation_reason†
pet_status†
rescheduled_from_date†
rescheduled_from_time†
reschedule_reason†


## Page 21

APPOINTMENT_SERVICE MEDICAL_RECORD PRESCRIPTION
appointment_id PK, FK record_id PK prescription_id PK
service_id PK, FK appointment_id FK, UQ record_id FK
quantity diagnosis medication_name
unit_price† treatment dosage
notes instructions
record_date quantity
services† date_prescribed
VACCINATION AUDIT_LOG NOTIFICATION
vaccination_id PK audit_id PK notification_id† PK
pet_id FK user_id FK user_id† FK
veterinarian_id FK action_type
notification_type†
vaccine_type table_name
date_administered record_id
title†
next_due_date action_description message†
notes action_date created_at†
administered_by† read_at†
appointment_id† FK
last_reminded_at†
AUTH_SESSION PASSWORD_RESET_CODE
token_hash† PK reset_id† PK
user_id† FK user_id† FK
role† code_hash†
created_at† attempts†
expires_at† created_at†
expires_at†
verified_at†
Legend: PK = primary key, FK = foreign key, UQ = unique, † = column or table added during implementation. A column
is required (NOT NULL) unless the data dictionary in Part 7 marks it nullable. Foreign-key targets: OWNER.user_id and
VETERINARIAN.user_id → USER_ACCOUNT; PET.owner_id → OWNER; APPOINTMENT.pet_id → PET;
APPOINTMENT.veterinarian_id → VETERINARIAN; APPOINTMENT_SERVICE.appointment_id → APPOINTMENT
and service_id → SERVICE; MEDICAL_RECORD.appointment_id → APPOINTMENT; PRESCRIPTION.record_id →
MEDICAL_RECORD; VACCINATION.pet_id → PET, veterinarian_id → VETERINARIAN, appointment_id →
APPOINTMENT; AUDIT_LOG, NOTIFICATION, AUTH_SESSION, and PASSWORD_RESET_CODE .user_id →
USER_ACCOUNT.
Important Nullable Fields and Uniqueness Requirements
Optional links: OWNER.user_id and VETERINARIAN.user_id may be NULL (an owner
registered at the front desk need not have a login); APPOINTMENT.veterinarian_id may be
NULL until a veterinarian is assigned; VACCINATION.veterinarian_id and
VACCINATION.appointment_id may be NULL.
Optional details: email, phone, address, breed, date_of_birth, gender, license_number, reason,
treatment, notes, and next_due_date are not required.
Uniqueness: USER_ACCOUNT.username and email; OWNER.user_id and email;
VETERINARIAN.user_id and license_number; SERVICE.service_name;
MEDICAL_RECORD.appointment_id (one record per appointment); and the composite key
(appointment_id, service_id) in APPOINTMENT_SERVICE.


## Page 22

Schema Consistency Check
Every table has an appropriate primary key. All 14 tables have one; AUTH_SESSION uses
token_hash and APPOINTMENT_SERVICE a composite key.
Foreign keys correspond to referenced primary keys. Each FK has the same data type as the key it
references.
M:N relationships have been resolved appropriately. APPOINTMENT–SERVICE is resolved by
APPOINTMENT_SERVICE.
Attributes are assigned to the table/entity they describe.
The relational schema is consistent with the ERD.
The schema supports the stated requirements and business rules.


## Page 23

PART 7 — DATA DICTIONARY
Complete a data dictionary for every table in your proposed database.
The dictionary below covers all 14 tables as defined in server/schema.sql. Columns marked † were
added during implementation. “Nullable: No” means the column is declared NOT NULL (or is a primary
key).


Table 1 (page 23):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| USER_ ACCOUNT | user_id | INT | ✓ | - | No | Unique identifier for each user account (identity column, GENERATED ALWAYS). |
|  | username | VARCHAR(50) | - | - | No | Unique username used to access the system (UNIQUE). |
|  | password_hash | VARCHAR(255) | - | - | No | Hashed password used for authentication (bcrypt via bcryptjs, cost factor 12); the plain-text password is never stored. |
|  | role | VARCHAR(30) | - | - | No | System role of the user. CHECK: Pet Owner, Veterinarian, Staff, or Admin. |
|  | email | VARCHAR(100) | - | - | Yes | Unique email address associated with the user account (UNIQUE when provided). |
|  | account_status | VARCHAR(20) | - | - | No | Indicates whether the account is Active or Inactive (CHECK). DEFAULT 'Active'. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | created_date | TIMESTAMP | - | - | No | Date and time when the user account was created. DEFAULT CURRENT_TIMESTAMP. |
|  | display_name† | VARCHAR(150) | - | - | Yes | Display name shown in the interface for the account. |
|  | phone† | VARCHAR(30) | - | - | Yes | Contact number stored on the account. |
|  | profile_photo† | TEXT | - | - | Yes | Profile photo stored as text (encoded image data). |


## Page 24


Table 1 (page 24):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| OWNER | owner_id | INT | ✓ | - | No | Unique identifier for each pet owner (identity column). |
|  | user_id | INT | - | USER_ACCO UNT(user_id) | Yes | Links the pet owner to their login account. UNIQUE; ON DELETE SET NULL (walk-in owners may have no account). |
|  | name | VARCHAR(100) | - | - | No | Full name of the pet owner. |
|  | first_name† | VARCHAR(100) | - | - | Yes | First name of the owner. |
|  | middle_name† | VARCHAR(100) | - | - | Yes | Middle name of the owner. |
|  | last_name† | VARCHAR(100) | - | - | Yes | Last name of the owner. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | email | VARCHAR(100) | - | - | Yes | Email address of the pet owner (UNIQUE when provided). |
|  | phone | VARCHAR(20) | - | - | Yes | Contact number of the pet owner. |
|  | address | TEXT | - | - | Yes | Residential address of the pet owner. |
|  | photo† | TEXT | - | - | Yes | Owner profile photo stored as text (encoded image data). |
|  | registration_ date | DATE | - | - | No | Date when the owner was registered. DEFAULT CURRENT_DATE. |
| VETERINARIAN | veterinarian_id | INT | ✓ | - | No | Unique identifier for each veterinarian (identity column). |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | user_id | INT | - | USER_ACCO UNT(user_id) | Yes | Links the veterinarian to their login account. UNIQUE; ON DELETE SET NULL. |
|  | name | VARCHAR(100) | - | - | No | Full name of the veterinarian. |
|  | specialization | VARCHAR(100) | - | - | Yes | Area of veterinary specialization. |
|  | phone | VARCHAR(20) | - | - | Yes | Contact number of the veterinarian. |
|  | email | VARCHAR(100) | - | - | Yes | Email address of the veterinarian. |
|  | license_number | VARCHAR(50) | - | - | Yes | Unique professional veterinary license number (UNIQUE when provided). |
| Table | Column | Data Type | PK | FK | Nullable | Description |
| SERVICE | service_id | INT | ✓ | - | No | Unique identifier for each veterinary service (identity column). |
|  | service_name | VARCHAR(100) | - | - | No | Unique name of the veterinary service (UNIQUE). |
|  | price | NUMERIC(10,2) | - | - | No | Current price charged for the service. CHECK price ≥ 0. |
|  | description | TEXT | - | - | Yes | Description of the veterinary service. The application also uses a reserved prefix in this text to mark a service as inactive, because the table has no separate status column. |


## Page 25


Table 1 (page 25):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| PET | pet_id | INT | ✓ | - | No | Unique identifier for each pet (identity column). |
|  | owner_id | INT | - | OWNER (owner_id) | No | Identifies the owner registered to the pet. ON DELETE RESTRICT. |
|  | name | VARCHAR(100) | - | - | No | Name of the pet. |
|  | species | VARCHAR(50) | - | - | No | Species of the pet. |
|  | breed | VARCHAR(50) | - | - | Yes | Breed of the pet. |
|  | date_of_birth | DATE | - | - | Yes | Date of birth of the pet. CHECK: not later than the current date. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | gender | VARCHAR(10) | - | - | Yes | Gender of the pet. CHECK: Male, Female, or Unknown (when provided). |
|  | allergies† | TEXT | - | - | Yes | Known allergies of the pet. |
|  | notes† | TEXT | - | - | Yes | Additional notes about the pet. |
|  | photo† | TEXT | - | - | Yes | Pet photo stored as text (encoded image data). |
|  | pet_status† | VARCHAR(20) | - | - | No | Whether the pet record is Active or Inactive (CHECK). DEFAULT 'Active'. |


## Page 26


Table 1 (page 26):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| APPOINTMENT | appointment_id | INT | ✓ | - | No | Unique identifier for each appointment (identity column). |
|  | pet_id | INT | - | PET(pet_id) | No | Identifies the pet scheduled for the appointment. ON DELETE RESTRICT. |
|  | veterinarian_id | INT | - | VETERINARI AN (veterinarian_i d) | Yes | Veterinarian assigned to the appointment. Nullable because a request can be saved as “To be assigned” until clinic staff assign a veterinarian. ON DELETE RESTRICT. |
|  | appointment_ date | DATE | - | - | No | Date of the scheduled appointment. |
|  | appointment_ time | TIME | - | - | No | Time of the scheduled appointment. |
|  | reason | TEXT | - | - | Yes | Reason or purpose of the appointment. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | status | VARCHAR(50) | - | - | No | Current appointment status. CHECK: Pending, Scheduled, Approved, Checked- in, In Progress, Completed, Cancelled, or No-show. DEFAULT 'Scheduled'. |
|  | created_date | TIMESTAMP | - | - | No | Date and time when the appointment was created. DEFAULT CURRENT_TIMESTAMP. |
|  | updated_date | TIMESTAMP | - | - | No | Date and time when the appointment was last updated. DEFAULT CURRENT_TIMESTAMP. |
|  | cancellation_ reason† | TEXT | - | - | Yes | Reason given when an appointment is cancelled or declined. |
|  | rescheduled_ from_date† | DATE | - | - | Yes | Original date kept when an appointment is rescheduled. |
|  | rescheduled_ from_time† | TIME | - | - | Yes | Original time kept when an appointment is rescheduled. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | reschedule_ reason† | TEXT | - | - | Yes | Reason given for rescheduling. |


## Page 27


Table 1 (page 27):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| APPOINTMENT _SERVICE | appointment_id | INT | ✓ | APPOINTME NT (appointment_i d) | No | Appointment that includes the service (part of the composite primary key). ON DELETE CASCADE. |
|  | service_id | INT | ✓ | SERVICE (service_id) | No | Service included in the appointment (part of the composite primary key). ON DELETE RESTRICT. |
|  | quantity | INT | - | - | No | Number of times or units of the service provided. CHECK quantity > 0. DEFAULT 1. |
|  | unit_price† | NUMERIC(10,2) | - | - | No | Price of one unit at the time the service was added to the appointment, so later price changes do not alter past appointments. CHECK unit_price ≥ 0; filled automatically by a trigger when not supplied. |
| MEDICAL_ RECORD | record_id | INT | ✓ | - | No | Unique identifier for each medical record (identity column). |
|  | appointment_id | INT | - | APPOINTME NT (appointment_i d) | No | Appointment associated with the medical record. UNIQUE (at most one record per appointment); ON DELETE RESTRICT. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | diagnosis | TEXT | - | - | Yes | Diagnosis recorded by the veterinarian. The database allows NULL; the application requires it for consultation, laboratory, and dental appointments. |
|  | treatment | TEXT | - | - | Yes | Treatment provided to the pet. |
|  | notes | TEXT | - | - | Yes | Additional medical notes or observations. |
|  | record_date | DATE | - | - | No | Date when the medical record was created. DEFAULT CURRENT_DATE. |
|  | services† | JSONB | - | - | No | JSON list of services linked to the record. DEFAULT '[]' (empty array). |
| PRESCRIPTION | prescription_id | INT | ✓ | - | No | Unique identifier for each prescription (identity column). |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | record_id | INT | - | MEDICAL_R ECORD (record_id) | No | Medical record associated with the prescription. ON DELETE CASCADE. |
|  | medication_ name | VARCHAR(100) | - | - | No | Name of the prescribed medication. |
|  | dosage | VARCHAR(50) | - | - | No | Dosage of the prescribed medication. |
|  | instructions | TEXT | - | - | No | Instructions for administering the medication. |
|  | quantity | INT | - | - | No | Quantity of medication prescribed. CHECK quantity > 0. |
|  | date_prescribed | DATE | - | - | No | Date when the prescription was issued. DEFAULT CURRENT_DATE. |


## Page 28


Table 1 (page 28):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| VACCINATION | vaccination_id | INT | ✓ | - | No | Unique identifier for each vaccination record (identity column). |
|  | pet_id | INT | - | PET(pet_id) | No | Pet that received the vaccination. ON DELETE RESTRICT. |
|  | veterinarian_id | INT | - | VETERINARI AN (veterinarian_i d) | Yes | Veterinarian who administered the vaccination (optional, because staff can also log vaccinations). ON DELETE RESTRICT. |
|  | vaccine_type | VARCHAR(100) | - | - | No | Type or name of the vaccine administered. |
|  | date_ administered | DATE | - | - | No | Date the vaccine was administered. |
|  | next_due_date | DATE | - | - | Yes | Date the pet is due for the next vaccination. CHECK: not earlier than date_administered when provided. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | notes | TEXT | - | - | Yes | Additional notes about the vaccination. |
|  | administered_ by† | VARCHAR(150) | - | - | Yes | Name of the person who administered the vaccine, kept as text. |
|  | appointment_ id† | INT | - | APPOINTME NT (appointment_i d) | Yes | Appointment during which the vaccine was given, if any. ON DELETE SET NULL. |
|  | last_reminded_ at† | TIMESTAMP | - | - | Yes | When the owner was last sent a vaccination reminder. |
| AUDIT_LOG | audit_id | INT | ✓ | - | No | Unique identifier for each audit log entry (identity column). |
|  | user_id | INT | - | USER_ACCO UNT(user_id) | Yes | User who performed the logged action. ON DELETE SET NULL, so history is kept if an account is removed. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | action_type | VARCHAR(50) | - | - | No | Type of action performed. CHECK: INSERT, UPDATE, DELETE, LOGIN, or LOGOUT. |
|  | table_name | VARCHAR(100) | - | - | No | Name of the database table affected by the action. |
|  | record_id | INT | - | - | Yes | Identifier of the record affected by the action. |
|  | action_ description | TEXT | - | - | Yes | Detailed description of the action performed. |
|  | action_date | TIMESTAMP | - | - | No | Date and time when the action occurred. DEFAULT CURRENT_TIMESTAMP. |


## Page 29

Initial Data — SERVICE Catalogue
The schema inserts nine starting services (using ON CONFLICT (service_name) DO NOTHING,
so re-running the script does not duplicate them):


Table 1 (page 29):
| Table | Column | Data Type | PK | FK | Nullable | Description |
| NOTIFICATION | notification_id† | BIGINT | ✓ | - | No | Unique identifier for each notification (identity column, GENERATED BY DEFAULT). |
|  | user_id† | INT | - | USER_ACCO UNT(user_id) | No | User who receives the notification. ON DELETE CASCADE. |
|  | notification_ type† | VARCHAR(100) | - | - | No | Category of the notification (for example appointment or reminder). |
|  | title† | VARCHAR(200) | - | - | No | Short title of the notification. |
|  | message† | TEXT | - | - | No | Full notification message. |
|  | created_at† | TIMESTAMP | - | - | No | When the notification was created. DEFAULT CURRENT_TIMESTAMP. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | read_at† | TIMESTAMP | - | - | Yes | When the user read the notification; NULL while unread. |
| AUTH_SESSION | token_hash† | CHAR(64) | ✓ | - | No | Hash of an authentication token; serves as the primary key. |
|  | user_id† | INT | - | USER_ACCO UNT(user_id) | No | User the session belongs to. ON DELETE CASCADE. |
|  | role† | VARCHAR(30) | - | - | No | Role of the user when the session was created. |
|  | created_at† | TIMESTAMP | - | - | No | When the session was created. DEFAULT CURRENT_TIMESTAMP. |
|  | expires_at† | TIMESTAMP | - | - | No | When the session expires. CHECK expires_at > created_at. |
| Table | Column | Data Type | PK | FK | Nullable | Description |
| PASSWORD_ RESET_CODE | reset_id† | BIGINT | ✓ | - | No | Unique identifier for each reset request (identity column, GENERATED BY DEFAULT). |
|  | user_id† | INT | - | USER_ACCO UNT(user_id) | No | Account the reset code was issued for. ON DELETE CASCADE. |
|  | code_hash† | CHAR(64) | - | - | No | Keyed hash (HMAC-SHA-256) of the one-time code; the code itself is never stored. |
|  | attempts† | INT | - | - | No | Number of failed verification attempts. CHECK attempts ≥ 0. DEFAULT 0. |
|  | created_at† | TIMESTAMP | - | - | No | When the code was issued. DEFAULT CURRENT_TIMESTAMP. |
|  | expires_at† | TIMESTAMP | - | - | No | When the code expires (15 minutes after issue). |
| Table | Column | Data Type | PK | FK | Nullable | Description |
|  | verified_at† | TIMESTAMP | - | - | Yes | When the code was successfully verified; NULL until then. |


## Page 30


Table 1 (page 30):
| Service | Price (₱) |
| General Consultation | 500 |
| Vaccine: Anti Rabies | 350 |
| Vaccine: 5-in-1 DHPPL | 350 |
| Vaccine: Feline 4-in-1 | 350 |
| Vaccine: Kennel Cough | 350 |
| Deworming | 250 |
| Service | Price (₱) |
| Grooming | 600 |
| Dental Cleaning | 1500 |
| Laboratory Test | 900 |


## Page 31

PART 8 — NORMALIZATION REVIEW
Review the proposed design for unnecessary redundancy and modification anomalies. Briefly explain how
the design addresses 1NF, 2NF, and 3NF. A formal decomposition algorithm is not required.
1NF — First Normal Form
Are values atomic? Are there repeating groups or multi-valued fields that should be separated?
The design satisfies First Normal Form (1NF) because all attributes contain atomic and single-valued
values. There are no repeating groups or columns that store multiple values in a single field. For example,
each pet is stored as an individual record in the PET table, while services associated with an appointment
are separated into the APPOINTMENT_SERVICE table. This prevents multiple services from being
stored in a single appointment field and allows each service to be recorded as a separate record.
2NF — Second Normal Form
For tables with composite keys, do non-key attributes depend on the whole key?
The design satisfies Second Normal Form (2NF) because every non-key attribute depends on the entire
primary key of its table. This is particularly important for APPOINTMENT_SERVICE, which uses the
composite primary key (appointment_id, service_id). Its quantity attribute (and the unit_price added in
implementation) describes the specific service assigned to a particular appointment, so it depends on the
complete combination of appointment_id and service_id, rather than only on one part of the composite
key. The other tables use single-column primary keys, so partial dependencies do not occur.
3NF — Third Normal Form
Are there non-key attributes that depend on another non-key attribute?
The design satisfies Third Normal Form (3NF) because non-key attributes are stored with the entity they
describe and do not depend on other non-key attributes. For example, veterinarian information such as
name, specialization, phone, email, and license number is stored in the VETERINARIAN table, while
APPOINTMENT references the veterinarian using veterinarian_id. Similarly, owner information is stored
in OWNER, while PET references the owner using owner_id. User account information is also separated
into USER_ACCOUNT rather than being repeatedly stored in OWNER or VETERINARIAN. Service
information is stored in SERVICE and linked to appointments through APPOINTMENT_SERVICE rather
than being repeated in appointment records. This separation reduces unnecessary data duplication and
helps prevent update, insertion, and deletion anomalies.
Potential Redundancy / Anomaly Check
Identify at least two possible redundancy or anomaly risks you considered and how your design addresses
them.
1. Risk: Repeating owner and veterinarian information in multiple pet or appointment records could cause
data duplication and inconsistent information when details are updated.
Solution: Owner and veterinarian details are stored separately in the OWNER and VETERINARIAN
tables. PET references OWNER through owner_id, while APPOINTMENT references VETERINARIAN
through veterinarian_id. This ensures that each owner's and veterinarian's information is maintained in
one place and avoids unnecessary duplication.


## Page 32

2. Risk: An appointment may involve multiple services, which could cause repeated service information
or require multiple appointment records if services were stored directly in the APPOINTMENT table.
Solution: The APPOINTMENT_SERVICE junction table manages the many-to-many relationship
between APPOINTMENT and SERVICE. Its composite primary key (appointment_id, service_id)
uniquely identifies each appointment-service combination and prevents the same service from being
assigned to the same appointment more than once. The quantity attribute records how many units of a
service are associated with the appointment.
3. Risk: Medical records, prescriptions, and vaccinations may occur multiple times throughout a pet's
history. Storing these details directly in the PET table could create repeating groups, unnecessary
duplication, and difficulties when inserting, updating, or deleting records.
Solution: MEDICAL_RECORD, PRESCRIPTION, and VACCINATION are maintained as separate
tables and connected through foreign keys. MEDICAL_RECORD references APPOINTMENT,
PRESCRIPTION references MEDICAL_RECORD, and VACCINATION references both PET and
VETERINARIAN. This allows a pet to have medical records associated with different appointments,
multiple prescriptions associated with a medical record, and multiple vaccination records without
duplicating the pet's core information.
Implementation Notes on Normalization
The implemented schema keeps the normalized structure above. The following deliberate choices were
reviewed and are documented for transparency:
APPOINTMENT_SERVICE.unit_price stores the price at the time of booking. It is a historical
fact, not a copy of SERVICE.price, so later price changes do not rewrite old appointments. A
trigger fills it from SERVICE when no value is supplied.
OWNER.first_name, middle_name, last_name were added next to the full name column. The
parts and the full name overlap, so the application must keep them consistent. The full name is the
required column.
Contact details (email, phone) can appear on USER_ACCOUNT, OWNER, and
VETERINARIAN. The application reads the most specific one first; keeping them synchronized
is an application responsibility.
VACCINATION.administered_by stores the administering person's name as text alongside the
optional veterinarian_id, so a vaccine given by a person without a veterinarian record can still be
documented.
MEDICAL_RECORD.services is a JSONB column (default empty array). It is semi-structured
and does not replace APPOINTMENT_SERVICE, which remains the authoritative, relational
record of services per appointment.


## Page 33

PART 9 — INTEGRITY CONSTRAINTS
Identify the constraints your PostgreSQL implementation should use to protect data integrity.


Table 1 (page 33):
| Constraint Type | Where It Will Be Used | Why It Is Needed |
| PRIMARY KEY | USER_ACCOUNT.user_id, OWNER.owner_id, VETERINARIAN.veterinarian_id, SERVICE.service_id, PET.pet_id, APPOINTMENT.appointment_id, MEDICAL_RECORD.record_id, PRESCRIPTION.prescription_id, VACCINATION.vaccination_id, AUDIT_LOG.audit_id, NOTIFICATION.notification_id, PASSWORD_RESET_CODE.reset_id, AUTH_SESSION.token_hash, and the composite key APPOINTMENT_SERVICE(appointment_id, service_id) | Uniquely identifies each record and prevents duplicate primary identifiers. The composite key prevents the same service from being assigned to the same appointment more than once. |
| FOREIGN KEY | OWNER.user_id, VETERINARIAN.user_id, PET.owner_id, APPOINTMENT.pet_id, APPOINTMENT.veterinarian_id, APPOINTMENT_SERVICE.appointment_id, APPOINTMENT_SERVICE.service_id, MEDICAL_RECORD.appointment_id, PRESCRIPTION.record_id, VACCINATION.pet_id, VACCINATION.veterinarian_id, VACCINATION.appointment_id, AUDIT_LOG.user_id, NOTIFICATION.user_id, AUTH_SESSION.user_id, and PASSWORD_RESET_CODE.user_id (16 in total) | Maintains referential integrity by ensuring that related records reference existing records in the appropriate parent table. |
| NOT NULL | USER_ACCOUNT: username, password_hash, role, account_status, created_date. OWNER: name, registration_date. VETERINARIAN: name. SERVICE: service_name, price. PET: owner_id, name, species, pet_status. APPOINTMENT: pet_id, appointment_date, appointment_time, status, created_date, updated_date. APPOINTMENT_SERVICE: appointment_id, service_id, quantity, unit_price. MEDICAL_RECORD: appointment_id, record_date, services. PRESCRIPTION: record_id, medication_name, dosage, instructions, quantity, date_prescribed. VACCINATION: pet_id, vaccine_type, date_administered. AUDIT_LOG: action_type, table_name, action_date. NOTIFICATION: user_id, notification_type, title, message, created_at. AUTH_SESSION: user_id, role, created_at, expires_at. PASSWORD_RESET_CODE: user_id, code_hash, attempts, created_at, expires_at | Ensures that required information is always provided and prevents incomplete records for essential attributes. |


## Page 34

Foreign Key Delete Rules
Each foreign key also defines what happens to dependent rows when the parent row is deleted. Historical
clinic records are protected with RESTRICT, while purely technical rows follow their account.


Table 1 (page 34):
| Constraint Type | Where It Will Be Used | Why It Is Needed |
| UNIQUE | USER_ACCOUNT.username, USER_ACCOUNT.email, OWNER.user_id, OWNER.email, VETERINARIAN.user_id, VETERINARIAN.license_number, SERVICE.service_name, MEDICAL_RECORD.appointment_id | Prevents duplicate values where the value should uniquely identify an owner email, veterinarian license, or service offered, and limits each appointment to one medical record and each account to one owner/veterinarian profile. |
| CHECK | chk_user_role: role IN ('Pet Owner','Veterinarian','Staff','Admin'); chk_account_status: IN ('Active','Inactive'); SERVICE.price ≥ 0; chk_pet_gender: NULL or IN ('Male','Female','Unknown'); chk_pet_status: IN ('Active','Inactive'); chk_pet_birth_date: NULL or ≤ CURRENT_DATE; chk_appointment_status: IN ('Pending','Scheduled','Approved','Checked-in','In Progress','Completed','Cancelled','No-show'); APPOINTMENT_SERVICE.quantity > 0 and unit_price ≥ 0; PRESCRIPTION.quantity > 0; chk_vaccination_dates: next_due_date is NULL or ≥ date_administered; chk_audit_action_type: IN ('INSERT','UPDATE','DELETE','LOGIN','LOGOUT'); chk_auth_session_expiry: expires_at > created_at; PASSWORD_RESET_CODE.attempts ≥ 0 | Prevents invalid or nonsensical values from being stored, such as negative prices, zero or negative quantities, unsupported appointment statuses, or a vaccination due date earlier than the vaccination date. |
| DEFAULT | USER_ACCOUNT.account_status ('Active') and created_date (CURRENT_TIMESTAMP); OWNER.registration_date (CURRENT_DATE); PET.pet_status ('Active'); APPOINTMENT.status ('Scheduled'), created_date, updated_date (CURRENT_TIMESTAMP); APPOINTMENT_SERVICE.quantity (1); MEDICAL_RECORD.record_date (CURRENT_DATE) and services ('[]'); PRESCRIPTION.date_prescribed (CURRENT_DATE); AUDIT_LOG.action_date, NOTIFICATION.created_at, AUTH_SESSION.created_at, PASSWORD_RESET_CODE.created_at (CURRENT_TIMESTAMP); PASSWORD_RESET_CODE.attempts (0). VACCINATION has no default dates because they must be entered. | Automatically supplies appropriate initial values when the user does not provide them, reducing missing data and ensuring consistent record creation. |


## Page 35


Table 1 (page 35):
| Foreign key | Parent table | ON DELETE | Reason |
| OWNER.user_id | USER_ACCOUNT | SET NULL | The owner record and its pets are kept if a login account is removed. |
| VETERINARIAN.user_id | USER_ACCOUNT | SET NULL | The veterinarian record is kept for past appointments. |
| PET.owner_id | OWNER | RESTRICT | An owner with pets cannot be deleted, avoiding accidental loss of history. |
| APPOINTMENT.pet_id | PET | RESTRICT | A pet with appointments cannot be deleted. |
| APPOINTMENT.veterinarian_id | VETERINARIAN | RESTRICT | A veterinarian with appointments cannot be deleted. |
| APPOINTMENT_SERVICE.appointment_id | APPOINTMENT | CASCADE | Service lines have no meaning without their appointment. |
| Foreign key | Parent table | ON DELETE | Reason |
| APPOINTMENT_SERVICE.service_id | SERVICE | RESTRICT | A service used in appointments cannot be deleted. |
| MEDICAL_RECORD.appointment_id | APPOINTMENT | RESTRICT | An appointment with a medical record cannot be deleted. |
| PRESCRIPTION.record_id | MEDICAL_RECORD | CASCADE | Prescriptions belong to their medical record. |
| VACCINATION.pet_id | PET | RESTRICT | Vaccination history is protected. |
| VACCINATION.veterinarian_id | VETERINARIAN | RESTRICT | Vaccination history is protected. |
| VACCINATION.appointment_id | APPOINTMENT | SET NULL | The vaccination remains if its appointment link is removed. |
| Foreign key | Parent table | ON DELETE | Reason |
| AUDIT_LOG.user_id | USER_ACCOUNT | SET NULL | Audit history survives account removal. |
| NOTIFICATION.user_id | USER_ACCOUNT | CASCADE | Notifications are removed with the account. |
| AUTH_SESSION.user_id | USER_ACCOUNT | CASCADE | Sessions are removed with the account. |


## Page 36

Other Database Objects
Identity columns: primary keys use GENERATED ALWAYS AS IDENTITY (NOTIFICATION
and PASSWORD_RESET_CODE use GENERATED BY DEFAULT with BIGINT).
Trigger: trg_appointment_service_price (BEFORE INSERT on
APPOINTMENT_SERVICE) calls the function set_appointment_service_price(),
which copies the service's current price into unit_price when none is supplied.
Index: idx_password_reset_code_user_created on PASSWORD_RESET_CODE
(user_id, created_at DESC) speeds up looking up a user's latest reset code.
Re-runnable script: tables use CREATE TABLE IF NOT EXISTS and the starter services
use ON CONFLICT DO NOTHING, so npm run migrate can be run repeatedly without
losing data.


Table 1 (page 36):
| Foreign key | Parent table | ON DELETE | Reason |
| PASSWORD_RESET_CODE.user_id | USER_ACCOUNT | CASCADE | Reset codes are removed with the account. |


## Page 37

PART 10 — SYSTEM ARCHITECTURE
Design the overall architecture of the proposed application. Identify how users, the application, and
PostgreSQL interact.
A common reference model is:
Users → Presentation / Client → Application / API → PostgreSQL Database
Your actual architecture may differ if you have a valid reason. The group must justify the architecture.
Architecture Diagram
Figure 14. Original planned architecture diagram: Users → Presentation Layer (React web app and React Native/Expo mobile app)
→ Application Layer (Node.js + Express.js REST API) → Database Layer (PostgreSQL 18).


## Page 38

Reading the Original Architecture Diagram in Words
1. Users — pet owners, veterinarians, clinic staff, and administrators — reach the system over
HTTPS.
2. The Presentation Layer was planned as two clients: a React web app (browser client) and a
React Native (Expo) mobile application.
3. Both clients send REST API calls with JSON to the Application Layer.
4. The Application Layer is a Node.js + Express.js REST API server that handles authentication
and sessions, business logic and validation, and request routing.
5. The server sends SQL queries through the pg driver to the Database Layer, a PostgreSQL 18
database holding the Pawpaw tables.
Architecture as Implemented
The implemented system keeps the same three-tier structure (client → Express API → PostgreSQL) and
the same Node.js + Express.js and PostgreSQL choices. The presentation layer, however, was built with
plain HTML5, CSS3, and JavaScript pages that the Express server itself serves; a React web app and a
React Native mobile app were not built. The diagram below shows the architecture exactly as it exists in
the project files.


## Page 39

Users
Pet owners, Veterinarians,
Clinic staff & Administrators
HTTP(S) in a web browser
Presentation Layer (static files served by Express)
HTML5 / CSS3 / JavaScript pages
Role pages: auth, owner, staff, vet, admin (/pages)
js/core/api.js sends fetch() requests with a Bearer token
Notifications update live through Server-Sent Events
Token kept in sessionStorage / localStorage
REST API calls (JSON) over /api
Application Layer — Node.js + Express.js (server/app.js, port 5000)
Routes Middleware & Logic
/api/auth · /api/forgot-password authenticate (signed token, 8 h) ·
/api/… clinic.js (appointments, owners, authorize(role) · validation ·
pets, services, records) · integrations.js bcrypt hashing · audit logging
Transactions Utilities
BEGIN / COMMIT / ROLLBACK, Nodemailer (email reset codes)
row locks and advisory locks Twilio (SMS reminders)
for booking conflicts Notification hub (SSE push)
SQL queries via node-postgres (pg) pool
Database Layer
PostgreSQL 18 (database group3_Pawpaw, schema public)
14 tables: USER_ACCOUNT, OWNER, VETERINARIAN, SERVICE, PET,
APPOINTMENT, APPOINTMENT_SERVICE, MEDICAL_RECORD,
PRESCRIPTION, VACCINATION, AUDIT_LOG, NOTIFICATION,
AUTH_SESSION, PASSWORD_RESET_CODE
Created from server/schema.sql by npm run migrate
Figure 15. Implemented architecture of Pawpaw, drawn from the project source (server/app.js, server/routes,
js/core/api.js).


## Page 40

Architecture Components
Architecture Justification
Why is this architecture appropriate for your application?
This decoupled three-tier client-server architecture is ideal for a multi-role web application. By separating
the presentation layer from the Node.js/Express.js backend, the application can safely handle business
logic and protect database credentials on the server side rather than exposing them directly to the client.
Furthermore, a single JavaScript language across the browser pages and the Node.js backend lets the team
share data structures and conventions, and the plain HTML/CSS/JavaScript frontend keeps the project
simple to run: one Express server delivers both the pages and the API. The REST/JSON interface also
leaves room to add a mobile client later, as originally planned. PostgreSQL 18 provides robust
transactional safety for critical veterinary records, which the server relies on when it books appointments
inside transactions.


Table 1 (page 40):
| Component / Layer | Technology / Tool | Purpose |
| Presentation/Client Layer | HTML5, CSS3, and JavaScript pages (originally planned: React web and React Native with Expo) | Provides the user interface for pet owners, veterinarians, staff, and administrators in a web browser, with separate page folders for auth, owner, staff, vet, and admin. The pages call the API with fetch(), send the sign-in token in the Authorization header, and receive live notification updates through Server-Sent Events. |
| Application/API Layer | Node.js + Express.js (node- postgres pg, bcryptjs, dotenv, Nodemailer; Twilio REST API for SMS) | Acts as the backend server layer: processes JSON requests from the frontend, authenticates users with signed tokens (8-hour lifetime), authorizes by role, validates input, enforces business rules in database transactions, writes audit entries, and serves the static pages. Runs on port 5000 by default. |
| Database Layer | PostgreSQL 18 (database group3_Pawpaw, schema public) | Serves as the persistent data storage engine, managing 14 relational tables, foreign key referential integrity, and schema constraints. Created from server/schema.sql with npm run migrate. |


## Page 41

PART 11 — POSTGRESQL DATABASE PLAN
Prepare the database structure that will be used by the group for succeeding database administration
activities.
Database Naming Convention
Use consistent, descriptive names. Suggested database format:
grpXX_projectdb
Example:
grp03_librarydb
Avoid generic names such as test, database1, finaldb, or other names that do not identify the project.
The project database is named group3_Pawpaw, as specified in the project README (CREATE
DATABASE group3_Pawpaw;). The name identifies the group (3) and the project (Pawpaw) and is
not generic. It does not follow the suggested grpXX_projectdb pattern literally; the equivalent in that
pattern would be grp03_pawpawdb. The test database vet_db created in Part 1 was used only to verify that
databases can be created. Table and column names follow one convention: uppercase table names in the
SQL script (stored in lowercase by PostgreSQL), lowercase snake_case column names, and the pattern
table_id for primary keys.
Initial SQL / DDL Plan
List the major DDL operations that will be required. You may submit the actual SQL separately or attach
it later.
CREATE DATABASE / database creation step


Table 1 (page 41):
| Item | Details |
| Database Name | group3_Pawpaw (PostgreSQL stores unquoted names in lowercase, so it appears as group3_pawpaw) |
| Schema Name | public |
| PostgreSQL Version | PostgreSQL 18.6 |
| Database Owner | postgres |
| Number of Planned Tables | 14 tables: 11 core tables (USER_ACCOUNT, OWNER, VETERINARIAN, SERVICE, PET, APPOINTMENT, APPOINTMENT_SERVICE, MEDICAL_RECORD, PRESCRIPTION, VACCINATION, AUDIT_LOG) plus 3 supporting tables (NOTIFICATION, AUTH_SESSION, PASSWORD_RESET_CODE) |
| Expected Initial Data Volume | Small-scale testing volume (~15 owners, ~15 pets, 1 veterinarian, and the 9 starter clinic services inserted by the schema). The optional seed script adds four sample accounts (one per role). |
| Item | Details |
| Expected Growth / Future Data | Moderate expansion over time, scaling with daily appointment scheduling, ongoing medical histories, and recurring vaccination logs. AUDIT_LOG and NOTIFICATION will grow with every user action. |
| Current Implementation Status | Schema implemented in server/schema.sql and applied with npm run migrate (server/migrate.js). Normalized up to 3NF with primary, foreign, unique, check, and default constraints, one trigger, and one index. |


## Page 42

CREATE SCHEMA / schema creation step, if applicable
CREATE TABLE statements
PRIMARY KEY definitions
FOREIGN KEY definitions
NOT NULL / UNIQUE / CHECK / DEFAULT constraints
Other required database objects
The database foundation relies on the following structural DDL components:
Database creation (CREATE DATABASE group3_Pawpaw;). The public schema is used, so
no separate CREATE SCHEMA statement is needed.
Explicit table creation scripts utilizing GENERATED ALWAYS AS IDENTITY for primary keys
(BIGINT identity for NOTIFICATION and PASSWORD_RESET_CODE).
Foreign key enforcement with appropriate rules: ON DELETE RESTRICT for parent records of
clinical history (owners, pets, veterinarians, appointments, services), CASCADE for dependent
child rows, and SET NULL for optional account links.
Comprehensive column constraints including NOT NULL, UNIQUE identifiers (e.g., email and
license numbers), CHECK validation rules (e.g., service prices ≥ 0, appointment statuses), and
DEFAULT values for timestamps and dates.
Other objects: the trigger function set_appointment_service_price() with trigger
trg_appointment_service_price, the index
idx_password_reset_code_user_created, and nine starter rows for SERVICE.
Excerpt of the Implemented DDL
The following excerpt from server/schema.sql shows the junction table that resolves the many-to-
many relationship, with its composite key, constraints, and delete rules:
CREATE TABLE IF NOT EXISTS APPOINTMENT_SERVICE (
appointment_id INT NOT NULL,
service_id INT NOT NULL,
quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0),
PRIMARY KEY (appointment_id, service_id),
FOREIGN KEY (appointment_id)
REFERENCES APPOINTMENT(appointment_id) ON DELETE CASCADE,
FOREIGN KEY (service_id)
REFERENCES SERVICE(service_id) ON DELETE RESTRICT
);


## Page 43

PART 12 — DATABASE HANDOFF SHEET
This sheet is intended for the database administrator who will work with the group's database.


Table 1 (page 43):
| Item | Details |
| Project / Application | Veterinary Appointment and Pet Management System — Pawpaw Clinic |
| Group | Group 3 — Pawpaw (GRP03_PAWPAW) |
| Database Name | group3_Pawpaw |
| Schema Name | public |
| PostgreSQL Version | PostgreSQL 18.6 |
| Database Owner | postgres |
| Item | Details |
| Application Type | Full-stack web relational application (OLTP) built with Node.js/Express and a browser frontend. A mobile client is not part of the current build. |
| Number of Tables | 14 |
| Number of Relationships | 16 foreign-key relationships: 3 optional one-to-one links (USER_ACCOUNT–OWNER, USER_ACCOUNT–VETERINARIAN, APPOINTMENT–MEDICAL_RECORD), 11 one-to-many links, and 1 many-to-many relationship between APPOINTMENT and SERVICE resolved through APPOINTMENT_SERVICE (two of the 16 foreign keys). |
| Important Database Objects | Identity primary keys, foreign keys, composite junction primary key, check constraints (chk_user_role, chk_account_status, chk_pet_gender, chk_pet_status, chk_pet_birth_date, chk_appointment_status, chk_vaccination_dates, chk_audit_action_type, chk_auth_session_expiry), trigger trg_appointment_service_price with function set_appointment_service_price(), index idx_password_reset_code_user_created, and JSONB column MEDICAL_RECORD.services |
| Setup Commands | Create the database, copy server/.env.example to .env and set DATABASE_URL and AUTH_SECRET (at least 32 characters), then run npm install, npm run migrate, npm run create-admin, and npm start inside the server folder; the application is then available at http://localhost:5000. |
| Current Database Status | Architectural planning and normalization review complete; relational schema and DDL script (server/schema.sql) implemented and runnable with the migration script. |


## Page 44


Table 1 (page 44):
| Item | Details |
| Known Issues / Limitations | Configured as a single-node local development database instance; no clustering or high-availability replication implemented yet. The migration script has no version history or rollback. The AUTH_SESSION table is defined but not used by the current API, which signs its own tokens. Planned database roles (app_admin_grp for elevated tasks and app_runtime_grp for routine application access, described in the project documentation) are not created by schema.sql. The README and the project's database documentation use different example database names, so the connection string should be checked before running. |
| Future Administration Concerns | Future database administrators should establish routine backup/recovery drills (testing RPO and RTO), monitor transaction log (WAL) storage capacity, and configure performance indexes on frequently queried foreign key and appointment date columns. They should also create the planned least-privilege database roles, review audit-log growth, and keep the .env file and database passwords out of version control. |


## Page 45

PART 13 — AI USAGE STATEMENT
AI assistance is permitted, but the group must transparently document how it was used.
Sample statement:
“ChatGPT was used to generate an initial CRUD implementation and assist with debugging SQL. The
group reviewed, modified, tested, and integrated the generated code. The database requirements, business
rules, ERD, schema, constraints, and architecture were planned and justified by the group.”


Table 1 (page 45):
| AI Tool | Purpose / Task | What the Group Changed / Verified | Member(s) Responsible |
| Gemini & Claude | Assisted in drafting and structuring the conceptual database model, entity relationships, and cardinalities for the ERD | The group reviewed, adjusted cardinality constraints, verified entity attributes against the business rules, and integrated the final ERD design. | Anajoy |
| ChatGPT | Used to generate an initial CRUD implementation framework and assist with debugging SQL logic | The group reviewed, modified, tested, and integrated the generated code. The database requirements, business rules, ERD, schema, constraints, and architecture were planned and justified by the group. | Shane |
| ChatGPT | Used to assist with brainstorming system features, organizing requirements, formulating documentation and explaining PostgreSQL concepts and errors. | The group reviewed and verified the recommendations provided by ChatGPT. The system features and requirements were evaluated, modified, and finalized based on the project's needs. | Roxanne |
| Claude | Used to generate the diagram for the system architecture. | The group reviewed the generated diagram provided by Claude. The system features and requirements were evaluated, modified, and finalized based on the project's needs. | Jenmarc |
| Gemini | Used for assistance in grammar checking, rephrasing, and refining text across Parts 13 and 14 to ensure consistency, clarity, and professional tone throughout the documentation. | The group reviewed the polished text to ensure technical accuracy and alignment with the rest of the project document. | Sean |


## Page 46

PART 14 — FINAL SUBMISSION CHECKLIST


Table 1 (page 46):
| Task / Requirement | Status | Evidence / Notes |
| Group information completed | Done | Group details filled out. |
| PostgreSQL installation/environment checklist completed | Done | Environment planned (OS: Windows 11, RAM: 16 GB, Storage: C drive, Port: 5432). |
| PostgreSQL verification screenshots included | Done | Evidence for service, psql version, connection, and SELECT version() included. |
| Application proposal completed | Done | Veterinary Appointment and Pet Management System (Pawpaw) proposed. |
| At least 8 functional requirements documented | Done | 12 functional requirements listed (prioritized High, Medium, Low). |
| Requirements sources documented | Done | Interviews and related literature/studies cited (Diego et al., 2026; Kogan et al., 2019). |
| Task / Requirement | Status | Evidence / Notes |
| Data requirements identified | Done | 10 major information categories defined with justifications, plus 3 supporting categories added in implementation. |
| At least 8 business rules documented | Done | 8 design business rules with corresponding design impacts, plus 12 additional rules found in the implemented system. |
| ERD completed and readable | Done | Conceptual ERD created with entities, attributes, and cardinalities, and explained in written form. |
| Relational schema completed | Done | Mapped schemas for all 14 tables (OWNER, PET, VETERINARIAN, APPOINTMENT, SERVICE, etc.). |
| Data dictionary completed | Done | Comprehensive table covering all columns, data types, PKs, FKs, nullability, and descriptions. |
| Normalization review completed | Done | 1NF, 2NF, 3NF; redundancy and anomaly risks addressed. |
| Task / Requirement | Status | Evidence / Notes |
| Integrity constraints documented | Done | PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, and DEFAULT rules defined, with delete rules for each foreign key. |
| System architecture diagram completed | Done | Three-tier model illustrated: the original plan and the implemented architecture (browser pages, Node.js/Express API, PostgreSQL 18). |
| Architecture justified | Done | Decoupled client-server structure rationalized for security of backend credentials and transactional safety. |
| PostgreSQL database plan completed | Done | Database group3_Pawpaw with 14 tables, initial DDL components, and ID generation configuration specified. |
| Database handoff sheet completed | Done | Comprehensive summary for future DBAs, outlining table counts, relationships, important objects, limitations, and maintenance considerations. |


## Page 47

Assessment Criteria
Important Reminders
The application idea may be original; feasibility and database requirements matter more than
complexity.
Do not start by asking AI to “build the whole system.” Start with requirements and design.
Your ERD, relational schema, data dictionary, and PostgreSQL implementation must agree with
one another.
Do not expose passwords, connection secrets, or other sensitive credentials in the submission.
The assigned PostgreSQL database will be used for succeeding database administration activities,
so keep your database organized and documented.
A database is not an “install once and forget forever” system. Future activities will use the project
database to practice administration tasks.


Table 1 (page 47):
| Task / Requirement | Status | Evidence / Notes |
| AI usage statement completed | Done | Disclosure of Gemini, Claude, and ChatGPT usage filled out. |
| Document reviewed for consistency | Done | Verified alignment across functional requirements, business rules, conceptual ERD, relational schema, data dictionary, and DDL database plan, and checked against the implemented system files. |


Table 2 (page 47):
| Criteria | Weight | What Is Expected |
| PostgreSQL setup and verification | 10% | Environment is installed/verified and evidence is complete. |
| Requirements analysis | 10% | Requirements are specific, realistic, and traceable to the proposed system. |
| Business rules | 10% | Rules are meaningful and influence the design. |
| ERD / conceptual design | 15% | Entities, attributes, relationships, cardinality, and M:N resolution are appropriate. |
| Relational schema / normalization | 15% | Schema is consistent, normalized appropriately, and logically justified. |
| Data dictionary / constraints | 10% | Columns and integrity rules are clearly documented. |
| Criteria | Weight | What Is Expected |
| System architecture | 10% | Architecture is clear and appropriately justified. |
| PostgreSQL database planning | 10% | Database structure and implementation plan are realistic and manageable. |
| Documentation quality | 5% | Submission is organized, readable, complete, and consistent. |
| AI transparency / responsible use | 5% | AI use is disclosed and generated work is reviewed and understood. |


## Page 48

Project Flow
PostgreSQL Setup → Requirements → Business Rules → ERD → Relational Schema → Normalization
→ Constraints → Architecture → Database Plan → Implementation → Database Administration
Design carefully. Document everything. Then build.
