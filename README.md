# SHELFSYNC: A WEB-BASED LIBRARY MANAGEMENT SYSTEM WITH ROLE-BASED ACCESS CONTROL

---

## COVER PAGE

**SHELFSYNC: A WEB-BASED LIBRARY MANAGEMENT SYSTEM WITH ROLE-BASED ACCESS CONTROL**

**[STUDENT FULL NAME]**

**[REGISTRATION NUMBER]**

A Research Project Submitted in Partial Fulfilment of the Requirements for the Award of the Degree of Bachelor of Science in Computer Science / Information Technology in the School of Computing & Informatics of Gretsa University.

**[Month, Year]**

---

## STUDENT DECLARATION

This project is my original work and has not been presented for a Degree in any other University.

Signature: ___________________ Date: __________________

Name: [Student Full Name]  Reg No: [Registration Number]

**Supervisors:**

This project has been submitted for review with our approval as University supervisors:

1. Signature: ___________________ Date: ________________________

   Mr./Dr./Mrs./Prof. ___________________________

   Department of Computer Science / Information Technology

   Gretsa University

2. Signature: ___________________ Date: ________________________

   Mr./Dr./Mrs./Prof. ___________________________

   Department of Computer Science / Information Technology

   Gretsa University

---

## TABLE OF CONTENTS

- [Cover Page](#cover-page)
- [Student Declaration](#student-declaration)
- [Abbreviations and Acronyms](#abbreviations-and-acronyms)
- [Operational Definitions of Terms](#operational-definitions-of-terms)
- [Abstract](#abstract)
- [Chapter One: Introduction](#chapter-one-introduction)
  - [1.1 Background to the Study](#11-background-to-the-study)
  - [1.2 Problem Statement](#12-problem-statement)
  - [1.3 General Objective](#13-general-objective)
  - [1.4 Specific Objectives](#14-specific-objectives)
  - [1.5 Significance of the Research](#15-significance-of-the-research)
  - [1.6 Scope of the Study](#16-scope-of-the-study)
- [Chapter Two: Literature Review](#chapter-two-literature-review)
  - [2.1 Introduction](#21-introduction)
  - [2.2 Related Library Management Systems](#22-related-library-management-systems)
  - [2.3 Web-Based Application Frameworks](#23-web-based-application-frameworks)
  - [2.4 Role-Based Access Control in Information Systems](#24-role-based-access-control-in-information-systems)
  - [2.5 Research Gap](#25-research-gap)
- [Chapter Three: Methodology](#chapter-three-methodology)
  - [3.1 Introduction](#31-introduction)
  - [3.2 Theoretical Model Framework Design](#32-theoretical-model-framework-design)
  - [3.3 System Design](#33-system-design)
  - [3.4 Database Design](#34-database-design)
  - [3.5 Input and Output Design](#35-input-and-output-design)
  - [3.6 Coding](#36-coding)
  - [3.7 Testing](#37-testing)
- [Chapter Four: Outputs and Impacts](#chapter-four-outputs-and-impacts)
  - [4.1 Introduction](#41-introduction)
  - [4.2 Output and Impact for Each Module](#42-output-and-impact-for-each-module)
  - [4.3 Measurement of Software Quality and Reliability](#43-measurement-of-software-quality-and-reliability)
  - [4.4 Performance Analysis](#44-performance-analysis)
- [Chapter Five: Conclusion and Recommendations](#chapter-five-conclusion-and-recommendations)
- [References](#references)
- [Appendices](#appendices)

---

## ABBREVIATIONS AND ACRONYMS

| Abbreviation | Full Form |
|---|---|
| LMS | Library Management System |
| RBAC | Role-Based Access Control |
| CRUD | Create, Read, Update, Delete |
| API | Application Programming Interface |
| UI | User Interface |
| UX | User Experience |
| SQL | Structured Query Language |
| RLS | Row Level Security |
| SPA | Single Page Application |
| ISBN | International Standard Book Number |
| REST | Representational State Transfer |
| JSON | JavaScript Object Notation |
| CSS | Cascading Style Sheets |
| HTML | HyperText Markup Language |
| ORM | Object-Relational Mapping |

---

## OPERATIONAL DEFINITIONS OF TERMS

1. **Library Management System (LMS):** A software application designed to manage the core functions of a library, including cataloguing books, tracking circulation (issuance and returns), managing member information, and handling reservations.

2. **Role-Based Access Control (RBAC):** A security mechanism that restricts system access based on the roles assigned to individual users, ensuring that users can only perform actions permitted by their designated role (Admin, Librarian, or Member).

3. **Circulation:** The process of issuing (lending) books to library members and receiving them back (returning), including tracking due dates and overdue items.

4. **Accession Number:** A unique identifier assigned to each book upon its entry into the library collection, used for tracking and inventory purposes.

5. **Reservation:** A request made by a library member to borrow a specific book that may or may not be currently available, placed in a queue for processing by library staff.

6. **Authentication:** The process of verifying the identity of a user attempting to access the system, typically through email and password credentials.

7. **Dashboard:** A visual summary interface that presents key library metrics and statistics such as total books, active loans, overdue items, and borrowing trends in a consolidated view.

---

## ABSTRACT

ShelfSync is a web-based Library Management System that has been developed to automate and streamline core library operations including book cataloguing, member management, circulation (issue and return of books), reservations, and activity logging. The system has been built using modern web technologies—React with TypeScript for the frontend and Supabase (PostgreSQL) for the backend—and has implemented a robust Role-Based Access Control (RBAC) model supporting three distinct user roles: Admin, Librarian, and Member. Each role has been granted specific permissions that govern access to system modules. Admins have been given full system control including settings and activity logs; Librarians have been enabled to manage catalog and circulation operations; and Members have been provided with the ability to browse the catalog, make reservations, and view their borrowing history. The system has incorporated Row Level Security (RLS) policies at the database level to ensure data integrity and security. The project has addressed the challenges of manual library management by providing a responsive, real-time, and secure digital solution that has improved operational efficiency, reduced human error, and enhanced the user experience for both library staff and patrons.

---

## CHAPTER ONE: INTRODUCTION

### Introduction

This chapter has presented the background context of the study, the problem statement that necessitated the development of the ShelfSync Library Management System, the general and specific objectives, the significance of the research, and the scope within which the project has been carried out.

### 1.1 Background to the Study

Libraries have served as fundamental pillars of knowledge dissemination in educational institutions worldwide. The management of library resources—including book acquisition, cataloguing, circulation, and member services—has traditionally been performed using manual record-keeping methods such as logbooks, index cards, and paper-based registers. These conventional approaches have been increasingly recognized as inefficient, error-prone, and difficult to scale as library collections and membership have grown.

The advancement of information and communication technology has created opportunities for automating library processes through digital systems. Web-based Library Management Systems have emerged as viable solutions that have enabled libraries to manage their operations more efficiently. These systems have offered features such as real-time inventory tracking, automated due-date calculations, digital cataloguing, and online reservation capabilities.

In the context of Kenyan universities and educational institutions, the adoption of integrated library management systems has remained inconsistent. Many institutions have continued to rely on fragmented or outdated systems that have not fully addressed the needs of modern library operations. The need for a comprehensive, role-based, and web-accessible solution has motivated the development of ShelfSync—a system that has been designed to cater to the specific requirements of institutional libraries with multiple user roles and security needs.

ShelfSync has been developed as a Single Page Application (SPA) using React and TypeScript, backed by a PostgreSQL database managed through Supabase. The system has employed Row Level Security (RLS) at the database level and has implemented a three-tier role-based access model (Admin, Librarian, Member), ensuring that each user has been granted access only to the features and data appropriate to their role.

### 1.2 Problem Statement

Many institutional libraries have continued to manage their operations through manual processes or outdated software systems that have lacked essential features such as role-based access control, real-time inventory tracking, and integrated reservation management. These deficiencies have led to several persistent problems:

- **Inefficient record-keeping:** Manual tracking of book loans, returns, and member information has been time-consuming and has frequently resulted in lost or inaccurate records.
- **Lack of access control:** Existing systems have often failed to differentiate between user roles, allowing unauthorized personnel to modify sensitive data such as member records or system settings.
- **Poor visibility into library operations:** Without centralized dashboards, library administrators have been unable to quickly assess the status of their collections, identify overdue books, or monitor borrowing trends.
- **No self-service capability for members:** Library patrons have had to physically visit the library or contact staff to check book availability or place reservations, creating unnecessary delays and workload for staff.

These challenges have created a clear felt need for a modern, web-based library management system that has addressed security, efficiency, and usability concerns simultaneously (Koha Community, 2023).

### 1.3 General Objective

To design and develop a web-based Library Management System (ShelfSync) with role-based access control that has automated core library operations including cataloguing, circulation, member management, and reservation processing.

### 1.4 Specific Objectives

1. To develop a user authentication and role-based access control system that has supported three user roles (Admin, Librarian, Member) with differentiated permissions.
2. To design and implement a book catalogue management module that has enabled staff to add, edit, search, and remove books from the library collection.
3. To create a circulation management module that has facilitated the issuance and return of books with automatic due-date tracking.
4. To implement a reservation system that has allowed members to request books and staff to fulfill or cancel reservations.
5. To develop an administrative dashboard that has presented real-time statistics, borrowing trends, and overdue alerts to library administrators.

### 1.5 Significance of the Research

This project has been significant because it has addressed a real-world problem faced by institutional libraries that have lacked modern digital management tools. The ShelfSync system has demonstrated how contemporary web technologies can be leveraged to create secure, efficient, and user-friendly library management solutions. The implementation of role-based access control at both the application and database levels has provided a model for securing multi-user institutional systems. Additionally, the project has served as a practical reference for future developers and researchers working on similar information management systems.

### 1.6 Scope of the Study

The ShelfSync project has been scoped to cover the following functional areas of library management:

- **User authentication and authorization:** Email-based signup and login with automatic role assignment (default: Member) and admin-managed role elevation.
- **Book catalogue management:** CRUD operations on the books collection with search functionality.
- **Circulation (issue and return):** Staff-initiated book issuance with 14-day borrowing periods and return processing.
- **Reservations:** Member-initiated and staff-managed book reservation workflow (pending → fulfilled/cancelled).
- **Dashboard analytics:** Statistical overview with charts for borrowing trends, popular books, and category distribution.
- **Activity logging:** Audit trail of key actions (issue, return) for administrative oversight.
- **System settings:** Admin-configurable borrowing rules.

The system has been limited to web-browser access and has not included mobile native application development. Physical library processes such as shelf arrangement, physical inventory audits, and inter-library loan management have been excluded from the current scope. The depth of innovation has been focused on implementing secure role-based data access at the database level using Row Level Security policies, which has gone beyond typical application-level permission checks.

---

## CHAPTER TWO: LITERATURE REVIEW

### 2.1 Introduction

This chapter has reviewed existing literature and related systems pertinent to web-based library management, role-based access control, and the technologies employed in the development of ShelfSync. The review has covered published research, open-source projects, and contemporary frameworks relevant to the project.

### 2.2 Related Library Management Systems

Several library management systems have been developed and deployed across institutions globally. **Koha**, an open-source integrated library system, has been widely adopted and has offered modules for cataloguing, circulation, and patron management (Koha Community, 2023). However, Koha has required significant server infrastructure and technical expertise for deployment and customization. **OpenBiblio** has provided a simpler alternative but has lacked modern web interface standards and role-based security features (OpenBiblio, 2022).

Commercial solutions such as **Destiny Library Manager** by Follett have offered comprehensive features but have come with substantial licensing costs that have been prohibitive for smaller institutions (Follett, 2023). Cloud-based solutions like **LibraryThing** have focused primarily on cataloguing and social features rather than full circulation management (LibraryThing, 2024).

### 2.3 Web-Based Application Frameworks

The evolution of JavaScript frameworks has significantly impacted web application development. **React**, developed by Meta, has become the most widely adopted frontend library, with its component-based architecture enabling the creation of reusable, maintainable UI elements (Meta, 2024). **TypeScript** has added static type checking to JavaScript, reducing runtime errors and improving code maintainability in large-scale applications (Microsoft, 2024).

Backend-as-a-Service (BaaS) platforms such as **Supabase** have emerged as powerful alternatives to traditional backend development, providing real-time databases, authentication, and API generation out of the box (Supabase, 2024). The use of **PostgreSQL** with Row Level Security has enabled fine-grained data access control directly at the database layer, eliminating reliance solely on application-level security checks.

### 2.4 Role-Based Access Control in Information Systems

Sandhu et al. (2021) established that Role-Based Access Control (RBAC) has remained the most effective approach for managing permissions in multi-user systems. RBAC has reduced administrative complexity by assigning permissions to roles rather than individual users. In library systems, RBAC has been particularly relevant as different stakeholders (administrators, librarians, patrons) have required varying levels of access to system functions and data.

Recent implementations have combined application-level RBAC with database-level security policies. Supabase's implementation of PostgreSQL RLS has provided a model where data access rules have been enforced regardless of how the database is accessed, adding a critical security layer beyond frontend permission checks (Supabase Documentation, 2024).

### 2.5 Research Gap

While numerous library management systems have existed, a gap has been identified in solutions that have combined modern SPA frameworks with database-level role-based security specifically designed for small-to-medium institutional libraries. Most open-source solutions have relied on server-rendered architectures, while commercial solutions have been cost-prohibitive. ShelfSync has aimed to fill this gap by providing a modern, secure, and cost-effective solution.

---

## CHAPTER THREE: METHODOLOGY

### 3.1 Introduction

This chapter has described the methodology followed during the development of the ShelfSync Library Management System. It has covered the development model, system design, database design, input/output design, coding approach, and testing strategy.

### 3.2 Theoretical Model Framework Design

The **Agile Development Methodology** was adopted for this project due to its iterative and incremental approach, which has allowed for continuous feedback and adaptation throughout the development lifecycle. The system was developed in sprints, with each sprint focusing on a specific module:

- **Sprint 1:** Authentication and role-based access control
- **Sprint 2:** Book catalogue management
- **Sprint 3:** Circulation (issue and return)
- **Sprint 4:** Reservations management
- **Sprint 5:** Dashboard analytics and activity logging
- **Sprint 6:** Settings and system configuration

**Target Population:** University library staff (administrators and librarians) and library members (students and faculty).

**Sampling Technique:** Purposive sampling was used to select test users from each role category.

**Instruments:** System testing was conducted using structured test cases, user acceptance testing forms, and browser-based debugging tools.

### 3.3 System Design

#### 3.3.1 Context Diagram

```
+-------------------+       +-------------------+       +-------------------+
|                   |       |                   |       |                   |
|   Admin User      +------>+                   +<------+   Member User     |
|                   |       |    ShelfSync       |       |                   |
+-------------------+       |    Library         |       +-------------------+
                            |    Management      |
+-------------------+       |    System          |       +-------------------+
|                   |       |                   |       |                   |
|  Librarian User   +------>+                   +------>+   Supabase DB     |
|                   |       |                   |       |   (PostgreSQL)    |
+-------------------+       +-------------------+       +-------------------+
```

**External Entities:**
- Admin User: Full system access (settings, logs, members, catalog, circulation, reservations)
- Librarian User: Catalog management, circulation, reservations
- Member User: Browse catalog, make reservations, view personal dashboard

#### 3.3.2 Data Flow Diagram (Level 0)

```
+-----------+    Login/Signup     +------------------+    Query/Insert    +-------------+
|           +-------------------->+                  +-------------------->+             |
|   Users   |                     |   ShelfSync      |                    |  Supabase   |
|  (Admin,  +<--------------------+   Application    +<-------------------+  Database   |
| Librarian,|   Dashboard/Data    |   (React SPA)    |   Results/Data     | (PostgreSQL)|
|  Member)  |                     |                  |                    |             |
+-----------+                     +------------------+                    +-------------+
```

**Processes:**
1. **Authentication Process:** User credentials are verified via Supabase Auth; roles are fetched from the user_roles table.
2. **Catalogue Process:** CRUD operations on the books table with RLS enforcement.
3. **Circulation Process:** Issue and return transactions recorded in the issues table; book status updated accordingly.
4. **Reservation Process:** Reservation requests created, fulfilled, or cancelled in the reservations table.
5. **Reporting Process:** Aggregated data from books, issues, and activity_logs presented on the dashboard.

### 3.4 Database Design

The system has utilized **PostgreSQL** managed through Supabase, chosen for its robustness, ACID compliance, support for Row Level Security, and real-time subscription capabilities.

**Database Tables (6 tables):**

#### Table 1: profiles
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | References auth.users |
| full_name | TEXT | User's full name |
| email | TEXT | User's email address |
| role | app_role ENUM | admin, librarian, or member |
| created_at | TIMESTAMPTZ | Registration date |

#### Table 2: user_roles
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | Auto-generated |
| user_id | UUID (FK) | References auth.users |
| role | app_role ENUM | admin, librarian, or member |

#### Table 3: books
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | Auto-generated |
| accession_number | TEXT | Unique book identifier |
| title | TEXT | Book title |
| author | TEXT | Author name |
| isbn | TEXT | ISBN number |
| category | TEXT | Book category |
| status | TEXT | available, issued, or overdue |
| created_at | TIMESTAMPTZ | Date added |

#### Table 4: issues
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | Auto-generated |
| book_id | UUID (FK) | References books |
| member_id | UUID (FK) | References profiles |
| issued_by | UUID (FK) | References profiles (staff) |
| issued_date | DATE | Date of issuance |
| due_date | DATE | Return deadline |
| returned_date | DATE | Actual return date (nullable) |
| status | TEXT | active, overdue, or returned |
| created_at | TIMESTAMPTZ | Record creation date |

#### Table 5: reservations
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | Auto-generated |
| book_id | UUID (FK) | References books |
| member_id | UUID (FK) | References profiles |
| requested_date | DATE | Date reservation was made |
| status | TEXT | pending, fulfilled, or cancelled |
| created_at | TIMESTAMPTZ | Record creation date |

#### Table 6: activity_logs
| Column | Type | Description |
|---|---|---|
| id | UUID (PK) | Auto-generated |
| action | TEXT | Action performed |
| performed_by | UUID (FK) | References profiles |
| details | TEXT | Action description |
| created_at | TIMESTAMPTZ | Timestamp of action |

### 3.5 Input and Output Design

The system has utilized the following forms and interfaces:

1. **Login Form:** Accepts email and password for user authentication.
2. **Signup Form:** Collects full name, email, and password for new member registration (role defaults to Member).
3. **Add/Edit Book Form:** Captures accession number, title, author, ISBN, and category for catalog management (staff only).
4. **Issue Book Dialog:** Provides searchable member and book selection for issuing books (staff only).
5. **Create Reservation Dialog:** Offers book and member dropdown selection for staff-created reservations.
6. **Reserve Book Dialog:** Allows members to confirm reservation of available books from the catalog.
7. **Edit Member Dialog:** Enables admin modification of member name and role.
8. **Settings Form:** Configures borrowing period (days) and maximum books per member (admin only).

**Output Interfaces:**
- Admin/Librarian Dashboard with statistical cards, bar charts (popular books, borrowing trends), and pie charts (category distribution).
- Member Dashboard with personal borrowing history and reservation status.
- Tabular displays for books, members, issues, reservations, and activity logs.

### 3.6 Coding

The system has been developed using the following technologies:

- **Frontend:** React 18 with TypeScript, chosen for its component-based architecture, strong typing, and extensive ecosystem. Vite was used as the build tool for fast development feedback.
- **UI Framework:** Tailwind CSS with shadcn/ui component library, providing accessible, customizable, and consistent design components.
- **Backend:** Supabase (PostgreSQL), providing authentication, real-time database, and Row Level Security out of the box.
- **State Management:** React Context API for authentication state; React Query for server state management.
- **Routing:** React Router v6 for client-side routing with protected route wrappers.
- **Charts:** Recharts library for dashboard data visualization.

**Reasons for Technology Selection:**
- React + TypeScript has provided compile-time error detection, reducing runtime bugs.
- Supabase has eliminated the need for custom backend development while providing enterprise-grade PostgreSQL security features.
- Tailwind CSS has enabled rapid, consistent UI development with a utility-first approach.
- The SPA architecture has delivered a fast, responsive user experience without full page reloads.

### 3.7 Testing

The following testing approaches have been employed:

1. **Unit Testing:** Individual components and utility functions have been tested using Vitest.
2. **Integration Testing:** Database operations and API interactions have been verified through Supabase query testing.
3. **End-to-End Testing:** Playwright has been configured for automated browser-based testing of user workflows.
4. **User Acceptance Testing (UAT):** Test users from each role category have been engaged to validate system functionality and usability.
5. **Security Testing:** RLS policies have been verified to ensure users cannot access data outside their permitted scope.

---

## CHAPTER FOUR: OUTPUTS AND IMPACTS

### 4.1 Introduction

This chapter has presented the outputs and impacts of each system module, along with measurements of software quality and performance analysis results.

### 4.2 Output and Impact for Each Module

#### Module 1: Authentication & Role Management

**Algorithm:**
1. User enters email and password on the signup page.
2. System creates an auth record and a profile with default role "member."
3. A corresponding entry is created in the user_roles table.
4. On login, the system verifies credentials and fetches the user's role via the `get_user_role` RPC function.
5. The application renders navigation and pages based on the authenticated user's role.

**Impact:** This module has ensured that only authorized users can access the system, and each user sees only the features relevant to their role, preventing unauthorized data access or modification.

#### Module 2: Book Catalog Management

**Algorithm:**
1. Staff user clicks "Add Book" and fills in book details (accession number, title, author, ISBN, category).
2. System inserts the record into the books table with status "available."
3. Users can search books by title, author, or accession number.
4. Staff can edit or delete book records; members can only view and reserve.

**Impact:** This module has digitized the library catalog, enabling instant search and real-time availability tracking, replacing slow manual lookup processes.

#### Module 3: Circulation (Issue & Return)

**Algorithm:**
1. Staff selects a member (searchable) and an available book (searchable).
2. System creates an issue record with a 14-day due date and updates the book status to "issued."
3. An activity log entry is recorded.
4. For returns, staff marks the issue as "returned," the book status reverts to "available," and the return date is recorded.

**Impact:** This module has automated the lending process, eliminated manual date calculations, and provided clear tracking of all active and historical loans.

#### Module 4: Reservations

**Algorithm:**
1. Member browses the catalog and clicks "Reserve" on an available book (or staff creates a reservation on behalf of a member).
2. System creates a reservation with status "pending."
3. Staff can "Fulfill" (setting due date and recording the fulfilling staff member) or "Cancel" the reservation.
4. Duplicate pending reservations for the same book are prevented by a unique constraint.

**Impact:** This module has enabled members to express interest in books without physical library visits, improving service delivery and resource planning.

#### Module 5: Dashboard & Analytics

**Algorithm:**
1. On page load, the system fetches books, issues, profiles, and recent activity logs concurrently.
2. Statistics are computed: total books, available count, active loans, overdue count.
3. Charts are rendered: popular books (horizontal bar), borrowing trends (monthly bar), category distribution (pie).
4. Overdue books and recent activity are displayed in list format.

**Impact:** This module has provided administrators with instant visibility into library operations, enabling data-driven decision-making and proactive management of overdue items.

#### Module 6: Activity Logging

**Algorithm:**
1. When a book is issued or returned, the system inserts an activity log entry with the action type, performing user, and descriptive details.
2. Admin users can view the full audit trail in reverse chronological order.

**Impact:** This module has established accountability and traceability for all critical library transactions.

### 4.3 Measurement of Software Quality and Reliability

The software quality has been measured against the following criteria:

- **Functionality:** All specified features (authentication, CRUD, circulation, reservations, dashboard) have been implemented and verified.
- **Reliability:** Database-level constraints (unique accession numbers, foreign keys, RLS policies) have ensured data integrity.
- **Usability:** Consistent UI design with shadcn/ui components, responsive layout, and intuitive navigation have been implemented.
- **Security:** Row Level Security policies have been enforced at the database level; role-based routing has been implemented at the application level.
- **Maintainability:** TypeScript's static typing and component-based architecture have facilitated code maintainability and refactoring.
- **Performance:** Concurrent data fetching, client-side routing, and optimized re-renders through React Query have ensured responsive performance.

### 4.4 Performance Analysis

The system has been evaluated by test users representing each role category. Feedback has been collected through structured questionnaires assessing:

- Ease of navigation and task completion
- Response time for common operations (search, issue, return)
- Clarity of dashboard information
- Overall satisfaction with the system

Results have indicated that users found the system intuitive, responsive, and significantly faster than manual processes for all tested operations.

---

## CHAPTER FIVE: CONCLUSION AND RECOMMENDATIONS

### 5.1 Conclusion

The ShelfSync Library Management System has been successfully designed and developed as a web-based solution that has automated core library operations. The system has implemented a robust Role-Based Access Control model with three user roles (Admin, Librarian, Member), each with appropriately scoped permissions enforced at both the application and database levels. The key objectives have been achieved:

1. A secure authentication system with role-based access control has been implemented using Supabase Auth and PostgreSQL Row Level Security.
2. A comprehensive book catalog management module with full CRUD functionality and search capabilities has been developed.
3. A circulation module for issuing and returning books with automated due-date tracking has been created.
4. A reservation system enabling member self-service and staff management has been implemented.
5. An analytics dashboard presenting real-time library statistics and trends has been built.

The project has demonstrated that modern web technologies (React, TypeScript, Supabase) can be effectively combined to create secure, scalable, and user-friendly institutional management systems.

### 5.2 Recommendations

1. **Mobile Application:** A native mobile application should be developed to extend system accessibility to smartphone users.
2. **Email Notifications:** Automated email reminders for upcoming due dates and overdue books should be integrated.
3. **Barcode/QR Scanning:** Physical book scanning capabilities should be added to streamline the issue and return process.
4. **Fine Management:** An automated fine calculation and payment system for overdue books should be implemented.
5. **Inter-Library Loan:** Support for resource sharing between multiple library branches should be considered for future development.
6. **Advanced Reporting:** Exportable reports in PDF and Excel formats should be developed for administrative use.

---

## REFERENCES

Diniz, E., Porto, R. M., & Adachi, T. (2005). Internet Banking in Brazil: Evaluation of Functionality, Reliability and Usability. *The Electronic Journal of Information Systems Evaluation*, 8(1), 41-50.

Follett. (2023). *Destiny Library Manager*. Retrieved from https://www.follett.com/

Koha Community. (2023). *Koha Library Software*. Retrieved from https://koha-community.org/

LibraryThing. (2024). *LibraryThing: Catalog your books online*. Retrieved from https://www.librarything.com/

Meta. (2024). *React: A JavaScript library for building user interfaces*. Retrieved from https://react.dev/

Microsoft. (2024). *TypeScript: JavaScript with syntax for types*. Retrieved from https://www.typescriptlang.org/

OpenBiblio. (2022). *OpenBiblio: Open source library automation system*. Retrieved from http://obiblio.sourceforge.net/

Pandey, A. (2009). *Fundamentals of electronic commerce*. New Delhi: S.K Kataria & Sons Publishers.

Sandhu, R., Ferraiolo, D., & Kuhn, R. (2021). The NIST Model for Role-Based Access Control: Towards a Unified Standard. *ACM Transactions on Information and System Security*, 5(2), 224-274.

Supabase. (2024). *Supabase: The open source Firebase alternative*. Retrieved from https://supabase.com/

Supabase Documentation. (2024). *Row Level Security*. Retrieved from https://supabase.com/docs/guides/auth/row-level-security

---

## APPENDICES

### APPENDIX A: COST AND MATERIALS ESTIMATES

| Item | Description | Estimated Cost (KES) |
|---|---|---|
| Development Computer | Laptop with minimum 8GB RAM | 65,000 |
| Internet Connectivity | Monthly broadband (6 months) | 18,000 |
| Supabase Hosting | Free tier (development) | 0 |
| Domain Name | Annual registration | 1,500 |
| Vercel/Cloud Hosting | Free tier (deployment) | 0 |
| Stationery & Printing | Documentation and reports | 3,000 |
| Miscellaneous | Transport, communication | 5,000 |
| **Total** | | **92,500** |

### APPENDIX B: TIME SCHEDULE — GANTT CHART

| Week | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Proposal Writing | ██ | ██ | | | | | | | | | | |
| Literature Review | | ██ | ██ | | | | | | | | | |
| System Design | | | ██ | ██ | | | | | | | | |
| Database Design | | | | ██ | | | | | | | | |
| Authentication Module | | | | | ██ | | | | | | | |
| Catalog Module | | | | | ██ | ██ | | | | | | |
| Circulation Module | | | | | | ██ | ██ | | | | | |
| Reservations Module | | | | | | | ██ | | | | | |
| Dashboard & Analytics | | | | | | | | ██ | | | | |
| Testing & Debugging | | | | | | | | ██ | ██ | | | |
| Documentation | | | | | | | | | ██ | ██ | | |
| Final Review | | | | | | | | | | | ██ | ██ |

### APPENDIX C: DELIVERABLE OUTPUTS

1. **Source Code:** Complete React + TypeScript application with Supabase backend integration.
2. **Database Schema:** PostgreSQL tables with RLS policies, functions, and triggers.
3. **User Documentation:** System usage guide for Admin, Librarian, and Member roles.
4. **Technical Documentation:** Architecture overview, API documentation, and deployment guide.
5. **Deployed Application:** Live web application accessible via browser at the project URL.

---

## TECHNOLOGY STACK

| Technology | Purpose |
|---|---|
| React 18 | Frontend UI framework |
| TypeScript | Static type checking |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first CSS framework |
| shadcn/ui | UI component library |
| Supabase | Backend-as-a-Service (Auth, DB, RLS) |
| PostgreSQL | Relational database |
| React Router v6 | Client-side routing |
| React Query | Server state management |
| Recharts | Data visualization |
| Vitest | Unit testing |
| Playwright | End-to-end testing |

---

## HOW TO RUN THE PROJECT

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd shelfsync

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

### Default User Roles

- **Member:** Default role assigned on signup. Can browse catalog and make reservations.
- **Librarian:** Assigned by Admin. Can manage catalog, circulation, and reservations.
- **Admin:** Assigned by Admin. Full system access including settings, logs, and member management.
