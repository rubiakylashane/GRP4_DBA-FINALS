# REF_A2


## Page 1


Table 1 (page 1):
Activity 2 - DATABASE SETUP & APPLICATION DATABASE BLUEPRINT This activity serves as the planning and setup stage of your group's database project. You will establish and verify a PostgreSQL environment, propose an application, analyze its requirements, define business rules, develop its database design, and document the planned system architecture. The goal is not to rush into coding. The goal is to produce a design that is clear enough to guide implementation and future database administration. Your group database will become a working database environment that can be used in subsequent Database Administration activities. Learning Objectives


Table 2 (page 1):
|  | ● Set up and verify a PostgreSQL database environment. |
|  | ● Apply the database design process to a proposed application. |
|  | ● Analyze requirements and translate them into data requirements and business rules. |
|  | ● Develop a conceptual database model using an ERD. |
|  | ● Translate the conceptual model into a relational schema. |
|  | ● Apply normalization and integrity constraints to the proposed design. |
|  | ● Plan the PostgreSQL database structure and initial SQL/DDL implementation. |
|  | ● Set up and verify a PostgreSQL database environment. |
|  | ● Design and justify an appropriate application architecture. |
|  | ● Document the database so that another person can understand and manage it. |
| Project Principle |  |
| PLAN FIRST. BUILD SECOND. Your database design and architecture must be |  |
| documented and approved before substantial application development. |  |
| Important: AI-Assisted Development |  |
|  | ● Set up and verify a PostgreSQL database environment. |
| AI tools may be used in this project. However, AI may assist with implementation; it does not |  |
| replace your responsibility for the system design. |  |
|  | ● You may use AI to generate source code, SQL, boilerplate, debugging suggestions, |
|  | documentation drafts, or test data. |
|  | ● The group must decide and document the requirements, business rules, ERD, relational |
|  | schema, normalization, constraints, architecture, and technology choices. |
|  | ● Set up and verify a PostgreSQL database environment. |
|  | ● All AI-generated code must be reviewed, tested, and understood by the group. |
|  | ● The group must disclose how AI was used in the project. |
|  | ● During consultation or checking, members may be asked to explain their database design or |
|  | implementation. |


## Page 2

B. Installation and Verification


Table 1 (page 2):
PART 1 — POSTGRESQL SETUP & VERIFICATION Complete the following checklist for the group's development environment. Students may use Windows, Linux, macOS, or an available laboratory computer. If PostgreSQL is already installed, verify the existing installation instead of reinstalling it unnecessarily. A. Before Installation / Environment Planning


Table 2 (page 2):
| Task / Requirement | Status | Evidence / Notes |
| Operating system identified |  |  |
| PostgreSQL version selected/documented |  |  |
| CPU and RAM considered |  |  |
| Storage location considered |  |  |
| PostgreSQL port identified |  |  |
| Installation/data location documented |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Intended environment identified (personal computer, laboratory computer, VM, etc.) |  |  |


Table 3 (page 2):
| Task / Requirement | Status | Evidence / Notes |
| PostgreSQL installed or existing installation verified |  |  |
| PostgreSQL service is running |  |  |
| psql command-line client is accessible |  |  |
| PostgreSQL version checked using psql --version |  |  |
| Connection to PostgreSQL server established |  |  |
| PostgreSQL server version verified using SELECT version(); |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Database creation capability verified |  |  |
| Connection to the project database verified |  |  |
| The Lesson 2 installation workflow specifically emphasizes considering the operating system, |  |  |
| PostgreSQL version, resources, storage, port, installation/data location, and intended |  |  |
| environment before installation; after installation, students verify psql, the service, a connection, |  |  |
| and SELECT version(). |  |  |
| Task / Requirement | Status | Evidence / Notes |
| C. Evidence Required |  |  |


Table 4 (page 2):
|  | ● Screenshot of PostgreSQL version verification. |
|  | ● Screenshot showing the PostgreSQL service running. |
|  | ● Screenshot of a successful psql connection. |
|  | ● Screenshot showing SELECT version(); executing successfully. |
|  | ● Screenshot showing the project database exists and can be accessed. |
| Do not include passwords or other sensitive credentials in screenshots. |  |


## Page 3


Table 1 (page 3):
PART 2 — APPLICATION PROPOSAL Choose an application that requires a relational database. The group may propose its own idea. Original ideas are encouraged as long as the scope is realistic for the group and suitable for PostgreSQL. Minimum Application Requirements


Table 2 (page 3):
● The application solves a recognizable problem or supports a real process. ● The application has identifiable users. ● The application stores persistent data. ● The application contains multiple related entities. ● The application supports meaningful CRUD operations. ● The application has identifiable business rules. ● The database can be implemented using PostgreSQL. ● The scope is realistic for the available time and group size.


Table 3 (page 3):
A. Project Proposal Application Name Problem Statement General Objective Target Users Scope / Boundaries


## Page 4


Table 1 (page 4):
| B. Proposed Features |  |  |
| List at least 8 major functional requirements/features. |  |  |
| # | Functional Requirement / Feature | Priority |
| 1 |  | High / Medium / Low |
| 2 |  | High / Medium / Low |
| 3 |  | High / Medium / Low |
| 4 |  | High / Medium / Low |
| B. Proposed Features |  |  |
| 5 |  | High / Medium / Low |
| 6 |  | High / Medium / Low |
| 7 |  | High / Medium / Low |
| 8 |  | High / Medium / Low |


## Page 5


Table 1 (page 5):
PART 3 — REQUIREMENTS ANALYSIS Requirements analysis determines what the database needs to represent and what operations it needs to support. Do not rely entirely on assumptions. Consider how information would actually be collected, stored, updated, and used. A. Requirements Sources


Table 2 (page 5):
| Task / Requirement | Status | Evidence / Notes |
| Interviews or consultation with intended users |  |  |
| Existing documents |  |  |
| Business forms |  |  |
| Spreadsheets |  |  |
| Reports |  |  |
| Existing applications |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Observation |  |  |
| Subject-matter expert discussion |  |  |
| Identify the sources your group actually used: |  |  |
| B. Data Requirements |  |  |
| Identify the major categories of information the system must store. |  |  |
| 1. ______________________________________________ |  |  |
| Task / Requirement | Status | Evidence / Notes |
| 2. ______________________________________________ |  |  |
| 3. ______________________________________________ |  |  |
| 4. ______________________________________________ |  |  |
| 5. ______________________________________________ |  |  |
| 6. ______________________________________________ |  |  |
| 7. ______________________________________________ |  |  |
| Task / Requirement | Status | Evidence / Notes |
| 8. ______________________________________________ |  |  |
| Explain why each major data category is necessary to support the application's requirements. |  |  |


## Page 6


Table 1 (page 6):
| PART 4 — BUSINESS RULES |  |  |
| Write at least 8 business rules. Each rule should describe how data should behave in the |  |  |
| real-world process. Your rules should help determine relationships, cardinality, keys, foreign |  |  |
| keys, and constraints. |  |  |
| # | Business Rule | Design Impact |
| 1 |  |  |
| 2 |  |  |
| PART 4 — BUSINESS RULES |  |  |
| 3 |  |  |
| 4 |  |  |
| 5 |  |  |
| 6 |  |  |
| 7 |  |  |
| 8 |  |  |


Table 2 (page 6):
PART 5 — CONCEPTUAL DATABASE DESIGN Create an ERD for your proposed application. The ERD should represent the entities, attributes, relationships, and cardinalities identified from your requirements and business rules. Minimum ERD Requirements


Table 3 (page 6):
● At least 5 meaningful entities. ● At least 1 one-to-many (1:N) relationship. ● At least 1 many-to-many (M:N) relationship. ● Primary keys identified. ● Foreign-key relationships identified where applicable. ● Cardinality clearly shown. ● Associative entity/table used where needed to resolve an M:N relationship. ● The ERD must be consistent with the requirements and business rules.


Table 4 (page 6):
ERD Insert your ERD below. Use a separate page if necessary.


## Page 7


Table 1 (page 7):
ERD Design Notes Explain three important design decisions made in your ERD. 1. Decision: _________________________________________________________________ Reason: ___________________________________________________________________ 2. Decision: _________________________________________________________________ Reason: ___________________________________________________________________ 3. Decision: _________________________________________________________________ Reason: ___________________________________________________________________ PART 6 — RELATIONAL SCHEMA Translate the conceptual design into relational schemas. Clearly identify primary keys, foreign keys, important nullable fields, and important uniqueness requirements. Use the following format as a guide: CUSTOMER customer_id PK name email UQ ORDER order_id PK customer_id FK order_date status Your relational schemas:


## Page 8

Schema Consistency Check


Table 1 (page 8):
● Every table has an appropriate primary key. ● Foreign keys correspond to referenced primary keys. ● M:N relationships have been resolved appropriately. ● Attributes are assigned to the table/entity they describe. ● The relational schema is consistent with the ERD. ● The schema supports the stated requirements and business rules.


Table 2 (page 8):
| PART 7 — DATA DICTIONARY |  |  |  |  |  |  |
| Complete a data dictionary for every table in your proposed database. |  |  |  |  |  |  |
| Table | Column | Data Type | PK | FK | Nullable | Description |


Table 3 (page 8):
PART 8 — NORMALIZATION REVIEW Review the proposed design for unnecessary redundancy and modification anomalies. Briefly explain how the design addresses 1NF, 2NF, and 3NF. A formal decomposition algorithm is not required. 1NF — First Normal Form Are values atomic? Are there repeating groups or multi-valued fields that should be separated? 2NF — Second Normal Form For tables with composite keys, do non-key attributes depend on the whole key?


## Page 9


Table 1 (page 9):
| 3NF — Third Normal Form |  |  |
| Are there non-key attributes that depend on another non-key attribute? |  |  |
| Potential Redundancy / Anomaly Check |  |  |
| Identify at least two possible redundancy or anomaly risks you considered and how your design |  |  |
| addresses them. |  |  |
| 1. Risk: ______________________________________________________________________ |  |  |
| Solution: __________________________________________________________________ |  |  |
| 3NF — Third Normal Form |  |  |
| 2. Risk: ______________________________________________________________________ |  |  |
| Solution: __________________________________________________________________ |  |  |
| PART 9 — INTEGRITY CONSTRAINTS |  |  |
| Identify the constraints your PostgreSQL implementation should use to protect data integrity. |  |  |
| Constraint Type | Where It Will Be Used | Why It Is Needed |
| PRIMARY KEY |  |  |
| 3NF — Third Normal Form |  |  |
| FOREIGN KEY |  |  |
| NOT NULL |  |  |
| UNIQUE |  |  |
| CHECK |  |  |
| DEFAULT |  |  |


## Page 10


Table 1 (page 10):
PART 10 — SYSTEM ARCHITECTURE Design the overall architecture of the proposed application. Identify how users, the application, and PostgreSQL interact. A common reference model is: Users → Presentation / Client → Application / API → PostgreSQL Database Your actual architecture may differ if you have a valid reason. The group must justify the architecture. Architecture Diagram Architecture Components


Table 2 (page 10):
Component / Layer Technology / Tool Purpose


Table 3 (page 10):
Architecture Justification Why is this architecture appropriate for your application?


## Page 11


Table 1 (page 11):
PART 11 — POSTGRESQL DATABASE PLAN Prepare the database structure that will be used by the group for succeeding database administration activities. Database Name Schema Name PostgreSQL Version Database Owner Number of Planned Tables Expected Initial Data Volume Expected Growth / Future Data Current Implementation Status


Table 2 (page 11):
Database Naming Convention Use consistent, descriptive names. Suggested database format: grpXX_projectdb Example: grp03_librarydb Avoid generic names such as test, database1, finaldb, or other names that do not identify the project. Initial SQL / DDL Plan List the major DDL operations that will be required. You may submit the actual SQL separately or attach it later.


Table 3 (page 11):
● CREATE DATABASE / database creation step ● CREATE SCHEMA / schema creation step, if applicable ● CREATE TABLE statements ● PRIMARY KEY definitions ● FOREIGN KEY definitions ● NOT NULL / UNIQUE / CHECK / DEFAULT constraints ● Other required database objects


## Page 12


Table 1 (page 12):
PART 12 — DATABASE HANDOFF SHEET This sheet is intended for the database administrator who will work with the group's database. Project / Application Group Database Name Schema Name PostgreSQL Version Database Owner Application Type Number of Tables Number of Relationships Important Database Objects Current Database Status Known Issues / Limitations Future Administration Concerns


Table 2 (page 12):
| PART 13 — AI USAGE STATEMENT |  |  |  |
| AI assistance is permitted, but the group must transparently document how it was used. |  |  |  |
| AI Tool | Purpose / Task | What the Group Changed / Verified | Member(s) Responsible |
| Sample statement: |  |  |  |
| “ChatGPT was used to generate an initial CRUD implementation and assist with debugging |  |  |  |
| SQL. The group reviewed, modified, tested, and integrated the generated code. The database |  |  |  |
| requirements, business rules, ERD, schema, constraints, and architecture were planned and |  |  |  |
| PART 13 — AI USAGE STATEMENT |  |  |  |
| justified by the group.” |  |  |  |


## Page 13

PART 14 — FINAL SUBMISSION CHECKLIST
Assessment Criteria


Table 1 (page 13):
| Task / Requirement | Status | Evidence / Notes |
| Group information completed |  |  |
| PostgreSQL installation/environment checklist completed |  |  |
| PostgreSQL verification screenshots included |  |  |
| Application proposal completed |  |  |
| At least 8 functional requirements documented |  |  |
| Requirements sources documented |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Data requirements identified |  |  |
| At least 8 business rules documented |  |  |
| ERD completed and readable |  |  |
| Relational schema completed |  |  |
| Data dictionary completed |  |  |
| Normalization review completed |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Integrity constraints documented |  |  |
| System architecture diagram completed |  |  |
| Architecture justified |  |  |
| PostgreSQL database plan completed |  |  |
| Database handoff sheet completed |  |  |
| AI usage statement completed |  |  |
| Task / Requirement | Status | Evidence / Notes |
| Document reviewed for consistency |  |  |


Table 2 (page 13):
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


## Page 14

Important Reminders


Table 1 (page 14):
● The application idea may be original; feasibility and database requirements matter more than complexity. ● Do not start by asking AI to “build the whole system.” Start with requirements and design. ● Your ERD, relational schema, data dictionary, and PostgreSQL implementation must agree with one another. ● Do not expose passwords, connection secrets, or other sensitive credentials in the submission. ● The assigned PostgreSQL database will be used for succeeding database administration activities, so keep your database organized and documented. ● A database is not an “install once and forget forever” system. Future activities will use the project database to practice administration tasks.


Table 2 (page 14):
Project Flow PostgreSQL Setup → Requirements → Business Rules → ERD → Relational Schema → Normalization → Constraints → Architecture → Database Plan → Implementation → Database Administration Design carefully. Document everything. Then build.
