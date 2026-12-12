# MT_Midterm


## Page 1

MIDTERM ASSESSMENT
Integrated Database
Administration Challenge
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

EXECUTIVE SUMMARY
This report documents the group's participation in the COMP 018 Midterm Assessment. It covers the
evaluation of an assigned project, identification of database-related flaws, development of five incident
scenarios, and investigation of incidents assigned to the group's own project.
The report also presents the troubleshooting procedures, root-cause analysis, corrective actions,
verification results, and recommendations implemented during the assessment.
Project Reviewed: Group 8 - Catering Management System
Project Owned: Group 3 - PAWPAW Veterinary Appointment and Pet Management System
Repository Link: https://github.com/rubiakylashane/GRP03_PAWPAW.git
Google Sheets Tracker:
https://docs.google.com/spreadsheets/d/1BClCa9rEs9o-D9Rp3tUZVhECipJ234zX/edit?usp=sharing&oui
d=117166275828084589851&rtpof=true&sd=true
Overall Outcome
This activity reviewed database security, data integrity, and reliability through our roles as both the
designer and owner group. As designers, we reviewed Group 8’s Catering Management System and
prepared incident scenarios based on identified flaws and risks. As owners, we examined PawPaw’s
reported password-change and appointment-conflict incidents and developed troubleshooting plans,
corrective actions, and preventive recommendations. The activity emphasized evidence-based
investigation, appropriate access privileges, and safe testing on disposable database copies. Final
resolution remains subject to implementing the proposed fixes and verifying their results.
PROJECT BACKGROUND
2.1. Project Description
PawPaw is a veterinary appointment and medical records management system that helps pet owners and
clinic personnel manage pet information, appointments, services, prescriptions, and vaccination records. It
uses PostgreSQL to organize related data and supports role-based access for administrators, staff,
veterinarians, and pet owners.
2.2. Database Environment


Table 1 (page 2):
| Item | Description |
| Database Platform | PostgreSQL |
| Database Name | group3_pawpaw |


## Page 3

2.3. Assessment Roles
PART A – FLAW REVIEW (DESIGNER
GROUP)
3.1. Flaw Review Overview
Our group reviewed Group 8’s Catering Business Management System by examining its documentation,
database structure, and access controls, and testing selected application functions and SQL operations. We
also checked the available maintenance and backup documentation and recorded identified flaws with
supporting evidence, severity ratings, and recommended fixes.
3.2. Identified System Flaws
Flaw ID: GR8-F1


Table 1 (page 3):
| Application | PAWPAW |
| Repository | https://github.com/rubiakylashane/GRP03_PAWPA W.git |


Table 2 (page 3):
| Role | Assigned Project | Responsibility |
| Designer Group | Batumbakal Gym Membership Management System | Review flaws and design five incidents |
| Owner Group | PAWPAW: Veterinary Appointment and Pet Management System | Investigate and troubleshoot five incidents |


Table 3 (page 3):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Privileges / Documentation |
| Related Activity | Activity 3 – System Implementation; Activity 4 – Access Control |


## Page 4

Flaw Description:
The documentation proposes separate Administrator, Staff, and Customer responsibilities. However, the
management interface uses administrator authentication without implementing a separate restricted Staff
role. The documented Staff access restrictions are therefore not enforced in the supplied implementation.
Evidence:
docs/roles-and-privileges.md describes limited Staff responsibilities. However, backend/index.js protects
management routes using the same requireAdmin middleware, which checks administrator login rather
than separate Staff permissions.
Impact:
If staff use administrator accounts to perform daily tasks, they receive access to management operations
beyond their proposed responsibilities. Shared accounts can also reduce accountability.
Recommended Fix:
Implement distinct application roles and enforce their permissions on backend routes. Update the
documentation to clearly distinguish proposed roles from implemented access controls.
Flaw ID: GR8-F2


Table 1 (page 4):
Severity Medium


## Page 5

Flaw Description:
Customers created through the administrator dashboard are saved without a password hash. The system
provides no account-activation or account-claim process for these customers. They cannot sign in, and
registration using their existing email is rejected because the email is already recorded.
Evidence:
backend/routes/customers.js creates customer records without password_hash. Customer login requires a
non-null password hash, while registration checks whether the email already exists.


Table 1 (page 5):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Setup / Account Provisioning |
| Related Activity | Activity 3 – System Implementation |
| Severity | Medium |


## Page 6

Impact:
Administrator-created customers cannot access their existing reservations through the Customer Portal.
Using a different email creates a separate customer identity rather than providing access to the original
records.
Recommended Fix:
Provide a secure invitation or account-activation process that verifies ownership of the existing email and
allows the customer to set a password.


## Page 7

Flaw ID: GR8-F3
Flaw Description:
The reservation table accepts invalid status values such as noAStatus. The status column is defined as a
character field with a default value but has no constraint restricting it to supported reservation statuses.
Evidence:
database/schema.sql defines the column as


Table 1 (page 7):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Schema / Data Integrity |
| Related Activity | Activity 3 – Database Implementation |
| Severity | High |


## Page 8

Impact:
Invalid statuses can make reservations inconsistent with the application workflow, affect filtering and
reporting, and bypass checks that depend on specific status values.
Recommended Fix:
Add a database check constraint for the approved reservation statuses and validate statuses in the
backend. Correct existing invalid records before applying the constraint.
Flaw ID: GR8-F4
Flaw Description:
The payment table accepts invalid payment statuses such as INVALID_STATUS because its status
column has no constraint restricting values to the supported payment statuses.
Evidence:
database/schema.sql defines the column as:


Table 1 (page 8):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Schema / Data Integrity |
| Related Activity | Activity 3 – Database Implementation |
| Severity | High |


## Page 9

Impact:
Payment records may contain statuses the application cannot interpret correctly. Since verified payment
totals count records marked “paid”, incorrect status values can produce misleading balances and reports.
Recommended Fix:
Restrict payment statuses using a database check constraint and backend validation. Apply consistent
status rules across payment creation, updates, and reporting.
Flaw ID: GR8-F5
Flaw Description:


Table 1 (page 9):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Schema / Payment Validation |
| Related Activity | Activity 3 – System and Database Implementation |
| Severity | High |


## Page 10

The staff payment workflow permits amounts exceeding a reservation’s outstanding balance and allows
reuse of payment reference numbers. Although the Customer Portal checks paid and pending amounts,
equivalent balance checks are not enforced by the staff payment creation route.
The README explicitly permits manual staff corrections, so the concern is the absence of controlled
overrides and duplicate-payment checks.
Evidence:
backend/routes/payments.js validates positive amounts but does not enforce a balance limit during
payment creation. The reference_number column has no uniqueness constraint.
Impact:
Duplicate submissions may be recorded as separate payments, and uncontrolled overpayments can
complicate reconciliation and refund calculations. These records do not independently prove that money
was transferred.
Recommended Fix:
Validate payment amounts against the remaining balance. Require an explicit, documented override for
legitimate exceptions. Check duplicate references using a uniqueness rule appropriate to the payment
provider or method.
Flaw ID: GR8-F6
Flaw Description:


Table 1 (page 10):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Privileges |
| Related Activity | Activity 4 – Database Users, Roles, and Privileges |
| Severity | High |


## Page 11

The application runtime group, app_runtime_grp, receives the same broad table-level DML privileges as
app_admin_grp, including permission to delete records from the admin table. These privileges exceed the
demonstrated needs of ordinary runtime operations on administrator credentials.
Evidence:
database/roles.sql grants:
The group’s reported test using catering_app returned DELETE 1 when deleting a test administrator
record.
Impact:
Compromise or misuse of the application database account could allow deletion or modification of
administrator credentials, potentially disrupting administrative access.
Recommended Fix:
Replace blanket grants with table-specific privileges. Restrict administrator-account creation,
modification, and deletion to authorized account-management operations and an appropriately scoped
database role.
Flaw ID: GR8-F7


Table 1 (page 11):
| Item | Details |
| Affected Project | Catering Business Management System |


## Page 12

Flaw Description:
Selected reservation menu items are stored separately but do not contribute to the automatically calculated
estimated cost. The estimate uses only the package price per guest multiplied by the number of guests.
The schema also does not define which menu items belong to each package.
The README states that optional menu selections are recorded for staff quotation. Therefore, this is a
documented limitation; it becomes a confirmed functional flaw if the approved requirements require
automatic menu pricing or package-menu mapping.
Evidence:
The reservation routes calculate the estimate using package price and guest count. reservation_menu links
reservations to menu items, but no package-to-menu relationship is defined.
Fig 1. The reservation record (ID 6)
Fig 2. Item price (leche flan)
Fig 3. Added Items on the reservation record that should calculate the total price (reservation 6)


Table 1 (page 12):
| Affected Area | Schema / Pricing Workflow |
| Related Activity | Activity 3 – System and Database Implementation |
| Severity | Medium |


## Page 13

Fig 4.The package price, that the reservation record solely relies on in terms of calculating the price.
Impact:
Customers or staff may interpret the package estimate as the complete quotation even though selected
extras have not been priced. Package inclusions also cannot be validated through an explicit
package-menu relationship.
Recommended Fix:
Clearly distinguish the package estimate from the final quotation. If required by the approved scope,
implement package-menu mapping and calculate chargeable extras while preserving agreed prices.
Flaw ID: GR8-F8
Flaw Description:
Employee creation and update operations use a column named position, while the supplied database
schema defines the corresponding column as role. This mismatch prevents the employee role or position
from being saved correctly on a database built from the supplied schema.
Evidence:


Table 1 (page 13):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Schema / Application Integration |
| Related Activity | Activity 3 – System and Database Implementation |
| Severity | Medium |


## Page 14

database/schema.sql defines:
However, backend/routes/employees.js inserts into and updates position. The frontend employee form
also uses position.
Impact:
Employee creation and updates may fail, preventing staff from maintaining accurate employee
information and responsibilities.
Recommended Fix:
Use a consistent column name across the database, backend, and frontend. If renaming an existing
column, provide a migration that preserves its data.
Flaw ID: GR8-F9


Table 1 (page 14):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Privileges |
| Related Activity | Activity 4 – Database Users, Roles, and Privileges |
| Severity | High |


## Page 15

Flaw Description:
The read-only group receives SELECT access to all tables in the public schema, including customer and
administrator password-hash columns. These authentication details are unnecessary for ordinary
reporting.
Evidence:
database/roles.sql grants:
Impact:
A read-only account can copy sensitive authentication data even though it cannot modify records.
Exposed hashes can support offline password guessing and increase the consequences of account
compromise.
Recommended Fix:
Revoke broad table access where sensitive columns are present, then grant access only to approved
columns or reporting views. Verify that ordinary reporting still works while password-hash access is
denied.
Flaw ID: GR8-F10


## Page 16

Flaw Description:
Cancellation processing accepts a refund amount without checking it against verified payments for the
reservation. The backend checks only that refund amounts and cancellation fees are nonnegative.
A refund exceeding the cancellation fee is not automatically invalid. The relevant concern is a refund
exceeding the refundable amount supported by payments received, applicable fees, and previous refunds.
Evidence:
backend/routes/cancellations.js validates nonnegative amounts but does not calculate the available
refundable balance.
Fig 1. Cancellation record input
Fig 2. Proof of cancelled reservation for ana cruz (ID 3)


Table 1 (page 16):
| Item | Details |
| Affected Project | Catering Business Management System |
| Affected Area | Schema / Cancellation and Refund Validation |
| Related Activity | Activity 3 – System and Database Implementation |
| Severity | High |


## Page 17

Fig 3. The cancellation fee was added and has no foreign key from the reservations table so it does not
cross-check the actual price of the reservation.
Impact:
The system can record unsupported refund amounts, producing inaccurate financial records and
potentially misleading staff who process refunds outside the application.
Recommended Fix:
Calculate and validate the available refundable amount using verified payments, applicable cancellation
fees, and previous refunds. Perform the validation and refund recording within a transaction to prevent
conflicting updates.
3.3 Flaw Summary


Table 1 (page 17):
| Flaw ID | Identified Flaw | Severity | Status |
| GR8-F1 | The proposed restricted Staff role is not implemented separately from administrator access. | Medium | Not confirmed |
| GR8-F2 | Administrator-created customers cannot activate or access their existing accounts through the Customer Portal. | Medium | Not confirmed |
| GR8-F3 | Reservation records accept invalid status values because no status constraint is enforced. | High | Not confirmed |
| GR8-F4 | Payment records accept invalid status values because no status constraint is enforced. | High | Not confirmed |


## Page 18

PART B – INCIDENT SCENARIO DESIGN
(DESIGNER GROUP)
4.1 Incident Design Overview
Explain how the identified flaws were converted into realistic, safe, and solvable database incidents.
4.2 Incident Scenario Design Sheets
Incident 1 — Access to Sensitive Account Information


Table 1 (page 18):
| GR8-F5 | Staff payment operations permit excessive payment amounts and duplicate reference numbers without controlled validation. | High | Not confirmed |
| GR8-F6 | The application runtime group has excessive privileges, including permission to delete administrator records. | High | Not confirmed |
| GR8-F7 | Selected menu items do not affect the estimated cost, and package-menu relationships are not defined. | Medium | Not confirmed |
| GR8-F8 | Employee creation and updates reference position, while the supplied database column is named role. | Medium | Not confirmed |
| GR8-F9 | The read-only group can access customer and administrator password hashes. | High | Not confirmed |
| GR8-F10 | Refund amounts are not validated against verified payments and the available refundable balance. | High | Not confirmed |


Table 2 (page 18):
| Design Sheet Element | Contents |
| Incident ID and Flaw ID — Public | GR8-INC1, linked to GR8-F9 |
| Variant and Activity Area — Public | Excessive privileges — Activity 4: Database Users, Roles, and Privileges |


## Page 19

Incident 2 — Employee Records Cannot Be Saved


Table 1 (page 19):
| Incident Brief — Public | A reporting account can access authentication-related fields that are unnecessary for its reporting tasks. Investigate its access and restrict sensitive information while preserving approved reporting functions. |
| Evidence Available — Public | Role membership records, table and column privilege checks, the role setup script, and documented reporting responsibilities. Use permission results instead of exposing actual password hashes. |
| Difficulty and Time — Public | Easy — approximately 15 minutes |
| Fault and Reset Scripts — Private | Proposed INC1_fault.sql: Reproduce the broad SELECT grant on the disposable database using a dedicated test reporting role. Proposed INC1_reset.sql: Restore that role’s exact pre-test grants. Record the baseline before changing permissions. |
| Expected Root Cause — Private | Broad table-level SELECT privileges include the password_hash columns in customer and admin. |
| Expected Corrective Action — Private | Remove excessive table-level access and grant only approved reporting columns or views. Check inherited and PUBLIC privileges so that another grant does not preserve sensitive access. |
| Expected Verification — Private | Approved reporting queries succeed. Selecting either password-hash column fails. Unauthorized INSERT, UPDATE, and DELETE operations remain denied. |


Table 2 (page 19):
| Design Sheet Element | Contents |
| Incident ID and Flaw ID — Public | GR8-INC2, linked to GR8-F8 |
| Variant and Activity Area — Public | Incorrect database-object reference — Activity 3: System Setup and Database Implementation |
| Incident Brief — Public | Staff cannot successfully create or update an employee’s position through the dashboard. Other management modules remain accessible. Investigate the failed operation and restore employee record maintenance. |


## Page 20

Incident 3 — Reservation History Becomes Slow


Table 1 (page 20):
| Evidence Available — Public | Failed API responses, backend error logs, employee table columns, employee route source code, and the supplied schema. |
| Difficulty and Time — Public | Easy — approximately 15 minutes |
| Fault and Reset Scripts — Private | Proposed setup procedure: Reproduce the supplied role/`position` mismatch using a disposable database and separate application copy. If the mismatch already exists, record it without adding another fault. Proposed reset procedure: Restore the saved application files and disposable database baseline. |
| Expected Root Cause — Private | The backend and frontend use position, while the supplied employee table defines the column as role. |
| Expected Corrective Action — Private | Align the application’s field mapping with the approved database definition, preserving existing values. A documented, data-preserving column migration is an alternative if the approved design uses position. |
| Expected Verification — Private | Creating and updating a valid test employee succeeds, and the saved position is displayed correctly. Existing employee data remains intact. Requests missing required employee details are still rejected. |


Table 2 (page 20):
| Design Sheet Element | Contents |
| Incident ID and Flaw ID — Public | GR8-INC3, linked to proposed GR8-F11: Reservation-history query performance risk |
| Variant and Activity Area — Public | Performance and maintenance — Activity 5: Database Monitoring and Maintenance |
| Incident Brief — Public | A customer’s reservation history takes noticeably longer to load after the database grows. The request eventually succeeds, but response time exceeds the documented test baseline. Investigate the delay and improve performance without changing the returned information. |
| Evidence Available — Public | Baseline and incident query timings, the reservation-history SQL, execution plans, table sizes, index definitions, and database statistics. |


## Page 21

Incident 4 — Recovery Does Not Restore the Expected Records


Table 1 (page 21):
| Difficulty and Time — Public | Medium — approximately 30 minutes |
| Fault and Reset Scripts — Private | Proposed INC3_fault.sql: Populate the disposable database with a bounded, reproducible synthetic dataset that exposes the query’s scaling weakness. Run ANALYZE so stale statistics are not an unintended cause. Proposed reset procedure: Restore the pre-test disposable database backup. Approve this scenario only if testing demonstrates a repeatable slowdown. |
| Expected Root Cause — Private | Provisional until measured: Repeated payment or cancellation lookups in the reservation-history query scan growing tables without suitable supporting indexes. The execution plan must establish which access path causes the delay. |
| Expected Corrective Action — Private | Add only the indexes justified by the measured query plan, update statistics, and repeat the comparison. Avoid indexing every column without evidence. |
| Expected Verification — Private | Repeated measurements show improvement under the same test conditions, and query results remain equivalent. Customer isolation still works: another customer’s reservations must not become visible. |


Table 2 (page 21):
| Design Sheet Element | Contents |
| Incident ID and Flaw ID — Public | GR8-INC4, linked to proposed GR8-F12: Backup identification and recovery-verification risk |
| Variant and Activity Area — Public | Backup and recovery — Activity 6: Database Backup, Restoration, and Recovery |
| Incident Brief — Public | A recovery attempt finishes without a reported restore error, but a known test reservation and its related payment are missing. Determine whether the recovered database matches the required recovery checkpoint and recover the expected records safely. |
| Evidence Available — Public | Two private test archives, archive timestamps and checksums, backup manifests, restore logs, expected checkpoint records, and the documented recovery target. |


## Page 22

Incident 5 — Payment Records Have Unrecognized Statuses


Table 1 (page 22):
| Difficulty and Time — Public | Hard — approximately 45 minutes |
| Fault and Reset Scripts — Private | Proposed fault procedure: Create an older archive, add a labeled synthetic reservation and payment, then create a newer checkpoint archive. Restore the older archive into a disposable recovery target. Keep both archives available to investigators. Proposed reset procedure: Recreate only the designated recovery target from the verified checkpoint. |
| Expected Root Cause — Private | The restored archive predates the required checkpoint. A successful restore command was mistaken for proof that the correct recovery state had been recovered. |
| Expected Corrective Action — Private | Identify the appropriate archive from the manifest and checkpoint evidence, then restore it into a fresh disposable database. Verify the result before directing the test application to it. |
| Expected Verification — Private | The labeled reservation and payment exist and retain their relationship. Check relevant row counts, constraints, sequence behavior, and application access. Restricted accounts must still be denied unauthorized operations. The original database remains unchanged. |


Table 2 (page 22):
| Design Sheet Element | Contents |
| Incident ID and Flaw ID — Public | GR8-INC5, linked to GR8-F4 |
| Variant and Activity Area — Public | Schema and data integrity; free-choice scenario — Activity 3: Database Implementation |
| Incident Brief — Public | A payment record appears with a status that the payment workflow does not recognize. Staff cannot reliably classify the record during reconciliation. Investigate how the value was accepted and prevent unsupported statuses from being stored. |
| Evidence Available — Public | The affected test payment, payment table constraints, payment route validation, supported statuses, and a controlled fixture identifying the test record’s intended status. |


## Page 23

4.3 Incident Coverage Summary


Table 1 (page 23):
| Difficulty and Time — Public | Medium — approximately 25 minutes |
| Fault and Reset Scripts — Private | Proposed INC5_fault.sql: Insert one labeled payment with INVALID_STATUS against a designated synthetic reservation and record its generated ID. Proposed INC5_reset.sql: Remove only that test payment and reverse scenario-specific schema changes using the recorded baseline. |
| Expected Root Cause — Private | The payment status column has no allowed-value constraint, and the staff payment route lacks equivalent validation. |
| Expected Corrective Action — Private | Correct the synthetic record using its supplied fixture evidence, then enforce the approved statuses in the database and backend. Do not assume an unknown payment should be marked Paid without verification. |
| Expected Verification — Private | Supported statuses are accepted. An invalid status is rejected through direct SQL and the staff API. Verified payment summaries remain correct, and the fix does not incorrectly classify pending or failed payments as received funds. |


Table 2 (page 23):
| Incident | Incident Scenario | Activity Area | Difficulty | Related Flaw |
| GR8-INC1 | Access to Sensitive Account Information | Privileges — Activity 4 | Easy | GR8-F9 |
| GR8-INC2 | Employee Records Cannot Be Saved | Configuration/Object — Activity 3 | Easy | GR8-F8 |
| GR8-INC3 | Reservation History Becomes Slow | Performance/Maintenance — Activity 5 | Medium | GR8-F11 (proposed risk) |
| GR8-INC4 | Recovery Does Not Restore the Expected Records | Backup/Recovery — Activity 6 | Hard | GR8-F12 (proposed risk) |
| GR8-INC5 | Payment Records Have Unrecognized Statuses | Free Choice: Schema/Data Integrity — Activity 3 | Medium | GR8-F4 |


## Page 24

PART C – INCIDENT INVESTIGATION
(OWNER GROUP)
5.1 Investigation Environment
Database environment used during the investigation.
5.2 Incident Investigation
INC-01 — Original Password No Longer Works


Table 1 (page 24):
| Item | Details |
| Database | group3_pawpaw |
| Environment | Disposable Copy |
| PostgreSQL Version | 18 |
| Account Used | [Database Role] |
| Backup/Restore Database | [Database Name] |


Table 2 (page 24):
| Item | Investigation Details |
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| Responsible Area | Application Developer – Authentication |
| Account and Environment | Disposable Pet Owner account and test database. Record the actual account role and database name used. |
| 1. Observe – Exact Incident Brief | A pet owner’s original password stops working. A different password now signs in to the account. |
| 2. Verify – Expected Baseline | A password should change only through an authorized password-change or reset process. A self-service change should verify the account holder’s identity before updating the password. |


## Page 25

INC-02 — Same Pet Booked with Different Veterinarians at the Same Time


Table 1 (page 25):
| Evidence and Baseline Comparison | Compare login results, password-change requests, reset activity, and available audit entries. The previously reviewed POST /me/password handler updates the password without checking the current password, making this a possible explanation. |
| 3. Hypothesize – Possible Causes | A person with access to an active session may have changed the password without knowing the original one. Alternatively, an authorized administrator reset it, the owner changed it legitimately, or the login attempts used different accounts. |
| 4. Test – Targeted Checks | Confirm the same account is used throughout. Establish that the original password works. Using the test account’s active session, attempt a change with the current password omitted. Log out and test the original and replacement passwords. Inspect available audit records and exclude administrator-reset activity. |
| Root-Cause Assessment | Missing current-password verification is supported by the earlier source inspection, but the symptom alone does not establish who changed the password or which route was used. Runtime confirmation is pending. |
| Alternative Explanation Check | Examine the request endpoint and audit trail to distinguish a self-service change from an authorized reset. If the available records cannot distinguish them, document that limitation. |
| 5. Act – Proposed Action | If reproduced through the self-service route, require server-side current-password verification and update the frontend request accordingly. |
| 6. Verify Again | Omitted or incorrect current passwords must be rejected without changing credentials. A valid change must succeed, after which only the new password works. Unauthenticated requests must remain denied. |
| Evidence and Baseline Comparison | Compare login results, password-change requests, reset activity, and available audit entries. The previously reviewed POST /me/password handler updates the password without checking the current password, making this a possible explanation. |
| 7. Document | Record sanitized requests, response codes, relevant audit entries, and login results. Do not include passwords, hashes, or authentication tokens. |
| 8. Prevent | Add regression tests for password changes and maintain an audit trail that distinguishes self-service changes from administrator resets. |
| Final Status | Pending local reproduction and verification. |


Table 2 (page 25):
Item Investigation Details


## Page 26


Table 1 (page 26):
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| Responsible Area | Application Developer and DBA – Scheduling Integrity |
| Account and Environment | Disposable owner account, one test pet, two available veterinarians, and a test database. |
| 1. Observe – Exact Incident Brief | The clinic sees two pending appointments for the same pet at the same date and time, each with a different veterinarian. |
| 2. Verify – Expected Baseline | A pet should have only one active appointment for a particular date and time, regardless of veterinarian. |
| Evidence and Baseline Comparison | Compare appointment IDs, pet IDs, dates, times, veterinarian IDs, and statuses. The previously inspected booking handler checks veterinarian availability but does not contain an equivalent pet-level conflict check. Inspect the actual database constraints as well. |
| 3. Hypothesize – Possible Causes | Booking validation may consider veterinarian availability only. Alternatively, the records may refer to different pets, different stored times, or an appointment that is no longer active. |
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| 4. Test – Targeted Checks | Book a future slot for one pet with Veterinarian A. Attempt the identical pet/date/time with Veterinarian B. Query the stored records and compare all relevant values. |
| Root-Cause Assessment | Missing pet-level conflict enforcement is a supported hypothesis. Confirm it by reproducing the duplicate booking and checking that no database constraint prevents it. |
| Alternative Explanation Check | Use pet IDs rather than names to establish identity. Confirm equal stored dates and times and verify that both appointments remain pending or otherwise active. |
| 5. Act – Proposed Action | Enforce pet-level scheduling conflicts across veterinarians, while retaining existing veterinarian availability checks. Make enforcement safe under concurrent requests. |
| 6. Verify Again | The second conflicting booking must fail. A different pet with an available veterinarian, or the same pet at another available time, must still be accepted. |
| 7. Document | Save both requests, their responses, and the appointment query results. Record the active-status definition used by the scheduling rule. |


## Page 27

INC-03 — Incorrect Current Password Is Accepted


Table 1 (page 27):
| 8. Prevent | Apply the same pet-conflict rule to creation, rescheduling, and transitions that reactivate appointments. |
| Final Status | Pending local reproduction and corrective action. |


Table 2 (page 27):
| Item | Investigation Details |
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| Responsible Area | Application Developer – Password Verification |
| Account and Environment | Disposable Pet Owner account and test database. |
| 1. Observe – Exact Incident Brief | The owner mistypes their current password. The change still succeeds, and they can sign in with the new password. |
| 2. Verify – Expected Baseline | An incorrect current password must cause a self-service password change to fail, leaving the original credentials unchanged. |
| Evidence and Baseline Comparison | The previously inspected owner frontend sends only the new password. The backend change route does not compare a current password with the stored hash. Inspect the running version to confirm the same behavior. |
| Item | Investigation Details |
| 3. Hypothesize – Possible Causes | The current-password field may not be submitted, or the backend may ignore it. Alternatively, the browser may have autofilled the correct password, or a success message may appear without an actual change. |
| 4. Test – Targeted Checks | Enter a deliberately incorrect current password for the test account. Inspect the outgoing request without recording secret values. Submit the change, log out, and test both passwords. |
| Root-Cause Assessment | The inspected frontend and backend support missing verification as the likely cause. Login testing is needed to establish that the password actually changed. |
| Alternative Explanation Check | Disable or check autofill and verify that the supplied current password was incorrect. Confirm the change through a fresh login rather than relying only on the success message. |


## Page 28

INC-04 — Repeated Submission Creates Duplicate Appointments


Table 1 (page 28):
| 5. Act – Proposed Action | Send the current password and verify it on the server before hashing and storing the replacement. Reuse the INC-01 correction if both incidents use the same route. |
| 6. Verify Again | Incorrect and blank current passwords must fail. The old password must remain valid after rejected attempts. The correct current password must permit a valid change. |
| 7. Document | Record the request’s field names, responses, and login outcomes without exposing credential values. |
| 8. Prevent | Include wrong-password and omitted-password cases in automated tests; frontend validation alone is insufficient. |
| Final Status | Pending local reproduction and verification. |


Table 2 (page 28):
| Item | Investigation Details |
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| Responsible Area | Application Developer and DBA – Duplicate Request Handling |
| Account and Environment | Disposable owner account, one test pet, and a test database. |
| 1. Observe – Exact Incident Brief | The owner submits the same appointment request twice. The appointment list shows two pending entries for the same pet, date, and time. |
| 2. Verify – Expected Baseline | Repeating the same booking request should not create a second conflicting active appointment. |
| Evidence and Baseline Comparison | Compare the two requests, returned appointment IDs, and stored database rows. The previously inspected booking handler applies veterinarian conflict checks when a veterinarian is selected; the result may differ for unassigned bookings. |
| Item | Investigation Details |
| 3. Hypothesize – Possible Causes | Unassigned bookings may bypass veterinarian conflict checks, concurrent requests may expose an unprotected path, or the frontend may display the same database record twice. |


## Page 29

INC-05 —Restoring a Cancelled Appointment Creates a Conflict


Table 1 (page 29):
| 4. Test – Targeted Checks | Send the same request twice sequentially, then repeat with simultaneous submissions. Test both selected-veterinarian and unassigned bookings where supported. Query the database to distinguish two separate records from duplicate display entries. |
| Root-Cause Assessment | Not yet confirmed. Missing duplicate-request protection and pet-level conflict enforcement are candidate causes. Do not assume the selected-veterinarian path is unprotected without testing its existing locking and conflict checks. |
| Alternative Explanation Check | Compare appointment primary keys. One database row displayed twice indicates a frontend problem; two distinct rows establish a stored duplicate. Also verify that the requests were genuinely identical. |
| 5. Act – Proposed Action | Correct the proven path. Enforce the active pet-slot rule for all bookings, including unassigned ones. If retries need to return the original result, implement an atomic idempotency mechanism. Fix frontend duplication instead if only one database record exists. |
| 6. Verify Again | Sequential and simultaneous identical submissions must produce only one active booking. Valid new bookings must still work, and the interface must display each stored appointment once. |
| 7. Document | Record request timing, veterinarian selection, response codes, returned IDs, and database results. |
| 8. Prevent | Add retry and concurrent-submission tests. Disable repeated submission while a request is pending as a usability measure, while keeping backend protection authoritative. |
| 4. Test – Targeted Checks | Send the same request twice sequentially, then repeat with simultaneous submissions. Test both selected-veterinarian and unassigned bookings where supported. Query the database to distinguish two separate records from duplicate display entries. |
| Final Status | Pending reproduction and root-cause confirmation. |


Table 2 (page 29):
| Item | Investigation Details |
| Affected Project | PawPaw – Veterinary Appointment and Medical Records Management System |
| Responsible Area | Application Developer and DBA – Appointment Status Transitions |
| Account and Environment | Authorized test account able to restore appointments, one test pet, two veterinarians, and a test database. |


## Page 30


Table 1 (page 30):
| 1. Observe – Exact Incident Brief | A cancelled appointment is restored after a replacement has been booked with another veterinarian. The clinic now sees both appointments active for the same pet at the same time. |
| 2. Verify – Expected Baseline | Reactivating an appointment must enforce the same scheduling restrictions as creating an active booking. Restoration must fail when it conflicts with another active appointment for that pet. |
| Evidence and Baseline Comparison | Capture the original cancellation, replacement booking, restoration request, and final statuses. The previously inspected update handler conditionally checks veterinarian conflicts when scheduling fields change; inspect the actual restoration path for status-only updates and pet-level checks. |
| 3. Hypothesize – Possible Causes | Restoration may change only the status and bypass scheduling checks. Alternatively, the appointments may not overlap, or one may still be inactive in the database despite its display. |
| 4. Test – Targeted Checks | Create appointment A, cancel it, and create replacement B for the same pet and slot with another veterinarian. Attempt to restore A using the supported operation. Inspect the response and both database records. |
| Root-Cause Assessment | Missing conflict validation during reactivation is a plausible cause. Confirm which endpoint performs restoration and whether it checks both pet and veterinarian availability before accepting the transition. |
| Alternative Explanation Check | Verify matching pet IDs, stored dates and times, and active statuses. If only one appointment is active in the database, investigate display or status-mapping behavior instead. |
| 1. Observe – Exact Incident Brief | A cancelled appointment is restored after a replacement has been booked with another veterinarian. The clinic now sees both appointments active for the same pet at the same time. |
| 5. Act – Proposed Action | Validate conflicts whenever an appointment moves from an inactive state to an active state, even when its date, time, and veterinarian remain unchanged. Enforce this atomically with the status update. |
| 6. Verify Again | Restoring A while B occupies the pet’s slot must fail without altering either record. Restoration to an available slot must succeed when otherwise permitted. Unauthorized restoration must remain denied. |
| 7. Document | Record the complete sequence, appointment IDs, before-and-after statuses, response messages, and relevant query results. |
| 8. Prevent | Define permitted status transitions and include restoration and simultaneous reactivation tests in scheduling regression checks. |
| Final Status | Pending local reproduction and corrective action. |


## Page 31

PART D – TROUBLESHOOTING PLAN AND
CORRECTIVE ACTION (OWNER GROUP)
6.1 Troubleshooting Plan
The following plans align with the Part C investigation findings. Corrective actions and verification
results remain proposed until performed on the disposable environment. The exact commands, changes,
and outcomes will be recorded during implementation.
INC-01 — Original Password No Longer Works


Table 1 (page 31):
| Item | Details |
| Troubleshooting Objective | Our objective is to determine how the password changed and prevent self-service password changes without identity verification. |
| Troubleshooting Plan | We will confirm the affected test account, review password-change requests and available audit entries, and attempt a change without providing the current password. We will then test the original and replacement passwords to establish whether the change occurred. |
| Hypothesis and Expected Evidence | We suspect that an active session allows a password change without verifying the current password. An accepted change request followed by successful login with the replacement password would support this explanation. |
| Root-Cause Assessment | Source inspection identified that the self-service password-change handler updates the password hash without verifying the current password. This supports our hypothesis, but the reported incident still requires local reproduction. |
| Alternative Explanation | An authorized administrator reset could also explain the changed password. We will compare the request endpoint and audit records to distinguish an administrator reset from a self-service change. |
| Planned Corrective Action | Our proposed correction requires the current password in the request and verifies it on the server before saving the replacement password. Existing password-strength checks will remain enforced. |
| Item | Details |
| Account and Permissions | We will use a disposable Pet Owner account and the existing application database account. No additional database privileges are required. |


## Page 32

INC-02 — Same Pet Booked with Different Veterinarians at the Same Time


Table 1 (page 32):
| Risks | Testing may make the disposable account temporarily inaccessible. Inconsistent frontend and backend changes could also prevent legitimate password changes. |
| Rollback or Recovery Option | We will preserve the original application files and recover the disposable account through the authorized reset procedure if necessary. Only the affected changes in the test environment will be reverted. |
| Verification Criteria | Blank, omitted, and incorrect current passwords must be rejected without changing credentials. A correct current password must allow a valid change. Unauthenticated requests must remain denied. |
| Implementation and Results | Implementation and runtime verification are pending. We will record the modified files, sanitized responses, audit evidence, and login results after testing. |
| Preventive Recommendation | We recommend automated password-change tests and audit entries that clearly distinguish self-service changes from administrator resets. |
| Status and Escalation | Pending local testing. If the available evidence cannot establish how the password changed, we will report that limitation rather than attribute the incident to unauthorized access without proof. |


Table 2 (page 32):
| Item | Details |
| Troubleshooting Objective | Our objective is to prevent a pet from having multiple active appointments for the same date and time, regardless of veterinarian. |
| Troubleshooting Plan | We will review the scheduling rules and database constraints, create an appointment for a test pet, and attempt another booking for the same slot with a different veterinarian. We will compare the saved records and repeat the test with simultaneous requests. |
| Hypothesis and Expected Evidence | We suspect that the system checks veterinarian availability without checking the pet’s existing appointments. Two distinct active records with the same pet, date, and time would support this hypothesis. |
| Root-Cause Assessment | The inspected booking logic checks veterinarian conflicts but lacks an equivalent pet-level check. We still need to verify whether the current database independently prevents the conflicting booking. |


## Page 33

INC-03 — Incorrect Current Password Is Accepted


Table 1 (page 33):
| Alternative Explanation | The records may refer to different pets, different stored times, or an inactive appointment. We will compare pet IDs, timestamps, and statuses to rule out these explanations. |
| Planned Corrective Action | Our proposed correction adds pet-level conflict validation while retaining veterinarian availability checks. The restriction will be enforced atomically so simultaneous requests cannot create conflicting active bookings. |
| Account and Permissions | We will use a disposable Pet Owner account. Any necessary schema change will use the authorized migration account rather than increasing the runtime account’s privileges. |
| Risks | An incorrect definition of active appointment statuses could block valid bookings. Existing conflicting records may also prevent a new database constraint from being applied. |
| Rollback or Recovery Option | We will preserve the original schema definitions, application files, and test records. Any rollback will reverse only the introduced changes. Existing appointment conflicts will be reviewed rather than automatically deleted. |
| Verification Criteria | A second active booking for the same pet and slot must fail, including simultaneous submissions. Valid nonconflicting appointments must succeed. Veterinarian restrictions and owner-access controls must remain effective. |
| Implementation and Results | Implementation and verification are pending. We will record appointment IDs, request results, database evidence, and any code or schema changes. |
| Alternative Explanation | The records may refer to different pets, different stored times, or an inactive appointment. We will compare pet IDs, timestamps, and statuses to rule out these explanations. |
| Preventive Recommendation | We recommend consistent conflict enforcement across appointment creation, rescheduling, and reactivation, supported by concurrency tests. |
| Status and Escalation | Pending local testing. Ambiguous scheduling rules and existing conflicts requiring a clinic decision will be escalated before modifying records. |


Table 2 (page 33):
Item Details


## Page 34


Table 1 (page 34):
| Troubleshooting Objective | Our objective is to ensure that an incorrect current password cannot authorize a password change. |
| Troubleshooting Plan | We will establish the disposable account’s original credentials, submit a deliberately incorrect current password, inspect the request fields, and test whether the replacement password works afterward. |
| Hypothesis and Expected Evidence | We suspect that the frontend omits the current password or the backend does not verify it. Successful login with the replacement password after an incorrect-current-password submission would confirm the reported behavior. |
| Root-Cause Assessment | The previously inspected frontend submits only the new password, while the backend does not compare the current password with the stored hash. These findings support missing verification as the likely cause. |
| Alternative Explanation | Browser autofill may have supplied the correct password, or the success message may not reflect an actual change. We will check the submitted request and perform a fresh login to rule out these possibilities. |
| Planned Corrective Action | We will use the same server-side verification correction proposed for INC-01 if both incidents involve the same endpoint. The current password must be supplied and verified before the replacement is stored. |
| Account and Permissions | We will use a disposable Pet Owner account with normal self-service permissions. No broader privileges are needed. |
| Troubleshooting Objective | Our objective is to ensure that an incorrect current password cannot authorize a password change. |
| Risks | A frontend-only correction would leave the API unprotected. Separate fixes for the same endpoint could also introduce inconsistent behavior. |
| Rollback or Recovery Option | We will preserve the original files and coordinate rollback with INC-01. The disposable account can be recovered through the authorized reset procedure if testing changes its credentials. |
| Verification Criteria | Incorrect, blank, and omitted current passwords must fail, leaving the original password valid. A correct current password must permit a valid change. |
| Implementation and Results | Implementation and testing are pending. Evidence for this incident will be recorded separately even if it shares a correction with INC-01. |


## Page 35

INC-04 — Repeated Submission Creates Duplicate Appointments


Table 1 (page 35):
| Preventive Recommendation | We recommend direct API regression tests for incorrect and omitted current passwords, including requests that bypass frontend validation. |
| Status and Escalation | Pending local testing. If the incident cannot be reproduced, we will compare the running version and request details with those used by the designer group. |


Table 2 (page 35):
| Item | Details |
| Troubleshooting Objective | Our objective is to identify where duplication occurs and prevent repeated requests from creating conflicting appointments. |
| Troubleshooting Plan | We will submit an identical booking request sequentially and concurrently, compare selected-veterinarian and unassigned bookings where supported, and check returned appointment IDs against database records. |
| Hypothesis and Expected Evidence | We suspect that a booking path lacks adequate duplicate-request or pet-conflict protection. Two distinct database records would indicate stored duplication, while one record displayed twice would indicate a frontend issue. |
| Root-Cause Assessment | The cause remains unconfirmed. The inspected selected-veterinarian path already contains locking and conflict checks, so we must identify the exact path that permits the reported duplication. |
| Alternative Explanation | The appointment list may display the same record twice, or the requests may differ in their stored values. We will compare primary keys and complete request details before concluding that duplicate records were created. |
| Planned Corrective Action | Our correction will address the confirmed cause. Stored scheduling conflicts will be prevented through consistent pet-slot enforcement. If retry handling is needed, we will use an atomic request-identifier mechanism. A display-only issue will be corrected in frontend state handling. |
| Item | Details |
| Account and Permissions | We will use a disposable owner account and existing runtime permissions. A migration account will be used only if a justified schema change is necessary. |


## Page 36

INC-05 — Restoring a Cancelled Appointment Creates a Conflict


Table 1 (page 36):
| Risks | Overly broad duplicate detection could reject legitimate bookings. A check performed outside a protected transaction may still fail during simultaneous submissions. |
| Rollback or Recovery Option | We will preserve the request fixture, original files, and database baseline. Any affected synthetic records will be restored from the test fixture or a fresh disposable copy. |
| Verification Criteria | Sequential and simultaneous identical requests must result in only one active booking. Valid distinct requests must succeed, and each stored appointment must appear only once in the interface. Owner-access restrictions must remain enforced. |
| Implementation and Results | Reproduction and implementation are pending. We will record request timing, veterinarian selection, response codes, returned IDs, and database results. |
| Preventive Recommendation | We recommend retry and concurrency tests, together with clear submission feedback and temporary disabling of the submit button while a request is pending. Backend controls will remain authoritative. |
| Status and Escalation | Pending root-cause confirmation. If the current implementation prevents duplication, we will request the designer’s exact payload, version, and submission sequence. |


Table 2 (page 36):
| Item | Details |
| Troubleshooting Objective | Our objective is to prevent restored appointments from conflicting with active replacement bookings. |
| Troubleshooting Plan | We will identify the restoration endpoint and authorized role, create and cancel appointment A, and book replacement B for the same pet and slot. We will then attempt to restore A and inspect both records. |
| Hypothesis and Expected Evidence | We suspect that a status-only restoration bypasses scheduling validation. Two active appointments for the same pet and slot after restoration would support this explanation. |
| Root-Cause Assessment | Missing reactivation conflict validation is a plausible cause based on the inspected conditional update logic. The actual restoration endpoint and its behavior still require verification. |


## Page 37

Overall Preventive Recommendations


Table 1 (page 37):
| Alternative Explanation | The interface may display outdated statuses, or the records may have different stored schedules. We will compare database values to distinguish a genuine conflict from a display issue. |
| Planned Corrective Action | Our proposed correction checks pet and veterinarian availability whenever an appointment becomes active, even if its scheduling fields remain unchanged. Conflict checks and the status update will occur atomically. |
| Account and Permissions | We will use an account already authorized to restore appointments. We will not grant additional restoration privileges merely to perform the test. |
| Risks | An overly restrictive rule could block legitimate restoration. Automatically cancelling the replacement could disrupt a valid booking. Non-atomic checks could permit concurrent restoration conflicts. |
| Rollback or Recovery Option | We will preserve the original statuses, files, and test baseline. If rollback is needed, we will restore only the affected synthetic appointments and reverse the targeted changes. |
| Verification Criteria | Conflicting restoration must fail without altering either appointment. Restoration to an available slot must succeed when otherwise permitted. Simultaneous reactivations must not create conflicts, and unauthorized restoration must remain denied. |
| Implementation and Results | Implementation and testing are pending. We will record appointment IDs, transition requests, before-and-after statuses, responses, and changes made. |
| Alternative Explanation | The interface may display outdated statuses, or the records may have different stored schedules. We will compare database values to distinguish a genuine conflict from a display issue. |
| Preventive Recommendation | We recommend a documented status-transition policy and regression tests covering cancelled-to-active transitions and simultaneous reactivation attempts. |
| Status and Escalation | Pending local testing. Conflicting appointments requiring a clinic decision will be escalated rather than automatically removed. |


Table 2 (page 37):
| Priority | Recommendation |
| High | We recommend server-side current-password verification for all self-service password changes. |


## Page 38

PART E – DESIGNER REVIEW
7.1 Review of Owner Group Results
Expected root causes for the five incidents designed for Group 8’s Catering Business Management
System. The owner group’s findings and final results will be recorded after its investigation is submitted
and reviewed.


Table 1 (page 38):
| High | We recommend consistent pet and veterinarian conflict enforcement across booking, rescheduling, and restoration. |
| High | We recommend atomic controls for concurrent requests and repeated submissions. |
| Medium | We recommend regression tests covering valid operations, invalid inputs, and unauthorized access. |
| Medium | We recommend recording tested application versions, sanitized evidence, and recovery procedures for every incident. |


Table 2 (page 38):
| Incident ID | Expected Root Cause | Owner’s Identified Root Cause | Result |
| GR8-INC1 | Broad SELECT privileges allow the reporting role to access customer and administrator password hashes. | Owner acknowledged that the read-only reporting role can reach password hash columns it does not need. They plan to restrict its privileges and block those columns. | Matches expected cause. Fix planned, not yet verified. |
| GR8-INC2 | The application references an employee column named position, while the supplied database schema defines it as role. | Owner linked the problem to the employee update function and its validation rules. They did not identify the position/role column mismatch. | Partly identified. Cause not confirmed. |
| GR8-INC3 | Proposed cause, subject to testing: missing supporting indexes cause repeated scans of growing payment or cancellation tables during reservation-history retrieval. | Not mentioned in the owner’s response. No finding on missing indexes or slow reservation-history queries. | Not addressed. |


## Page 39

7.2 Scenario Evaluation
The scenarios were drafted to cover privileges, database-object mismatches, performance, recovery, and
data integrity, with two easy, two medium, and one hard incident. Each public brief describes observable
symptoms, while the private answer key identifies the expected cause, corrective action, and verification
steps.
Clarity, fairness, solvability, and estimated completion times remain subject to local testing and instructor
approval. The performance and recovery scenarios also require validation of their proposed risks. After
the owner group completes its investigation, the review will consider whether sufficient evidence was
available and whether alternative solutions were technically valid.
7.3 Additional Findings and Feedback
No additional findings from the owner group’s investigation are recorded at this stage. Existing feedback
recommends restricting access to authentication data, aligning employee column names, validating status
values, measuring query performance, and documenting recovery verification.
Further findings and feedback will be added after reviewing the owner group’s evidence. Any unclear
instructions, missing evidence, or unexpected scenario behavior will also be documented for
improvement.
PART F – TECHNICAL DEFENSE
As the Designer Group, we reviewed Group 8’s Catering Management System to identify weaknesses in
its database structure, access permissions, and application behavior. We based our findings on the
available code, documentation, and recorded test results, while separating confirmed flaws from risks that
still need testing. We selected five incident scenarios to assess access control, database objects,
performance, recovery, and data validation. Our explanation connects each scenario to its supporting
evidence, possible impact, and recommended correction, with fault and reset procedures intended only for
a disposable database copy.


Table 1 (page 39):
| GR8-INC4 | The restored archive predates the required recovery checkpoint, so it does not contain the expected test reservation and payment. | Not mentioned in the owner’s response. No finding on the restore archive or recovery checkpoint. | Not addressed. |
| GR8-INC5 | Missing database status constraints and incomplete backend validation allow unsupported payment statuses to be stored. | Owner acknowledged that unsupported payment statuses can be entered directly into the database. They plan database-level validation and stronger server-side payment checks. | Matches expected cause. Fix planned, not yet verified. |


## Page 40

As the Owner Group, we examined the five reported incidents in PawPaw involving password changes,
conflicting appointments, repeated bookings, and restored appointments. Our investigation compared the
reported behavior with the available code and documented business rules. We prepared troubleshooting
plans to check possible causes, identify supporting evidence, and apply the smallest justified correction on
a disposable copy. Our proposed fixes focus on verifying current passwords and consistently preventing
appointment conflicts. Verification will include checking that valid actions succeed, invalid actions are
rejected, and user permissions remain appropriate. We will explain the purpose of our checks and
proposed changes, while keeping unverified causes and pending results clearly identified.
CONTRIBUTION RECORD
AI USAGE DECLARATION


Table 1 (page 40):
| Member Name | Designer Responsibilities | Owner Responsibilities |
| Abila, Anajoy N. | Conducted QA testing, focusing mainly on database functionality and validation. | Maintained communication with the other group and assisted in identifying and solving system problems. |
| Buerano, Sean Kurvie G. | Worked on interface testing and validation. | Assisted in preparing and organizing the documentation. |
| Regulacion, Roxanne N. | Helped validate and verify the identified system flaws. | Assisted in preparing and reviewing the documentation. |
| Ronquillo, Jenmarc M. | Maintained communication and coordination with the other group regarding the assessment. | Maintained communication with the other group and helped coordinate efforts in solving system problems. |
| Rubia, Kyla Shane T. | Helped validate and verify the identified system flaws. | Took responsibility for fixing and troubleshooting the system problems and implementing necessary corrections. |


Table 2 (page 40):
| AI Tool Used | Purpose | Generated/Suggested Content | How It Was Validated |
| Claude | Report documentation | Suggested the structure and layout of the report template and | We compared the output against the official COMP |


## Page 41


Table 1 (page 41):
|  | and formatting; explaining the midterm guidelines | explained the assessment requirements. It also gave guidance and details on the report sections. | 018 midterm instructions and the rubric. We edited the content ourselves and checked it against our own repository, tracker entries, and test results. |
| ChatGPT | Documentation, formatting, and general guidelines | Suggested wording and formatting for the documentation and gave additional details and guidance on the tasks. | We cross-checked the suggestions against the midterm instructions and our Activity 3 to 6 documentation. We reviewed and revised everything before including it. |
