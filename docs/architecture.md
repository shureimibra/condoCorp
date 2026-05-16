# Condolence & Bereavement Management System Architecture

## Overview
This document outlines the architectural structure for the enterprise Condolence & Bereavement Management System built on WordPress. The system acts as a secure, internal, and centralized hub for managing bereavement notices, memorial updates, and welfare contributions.

## Technology Stack (Conceptual)
*   **Core Platform**: WordPress (Enterprise setup)
*   **Database**: MySQL / MariaDB (Optimized for WordPress)
*   **Frontend**: Custom Enterprise Theme (React/Vue for decoupled frontend or advanced PHP/Tailwind CSS if native)
*   **Authentication**: SAML / OAuth 2.0 (Active Directory Integration)
*   **Caching & Performance**: Redis Object Cache, WP Rocket
*   **Search Engine**: Elasticsearch / Algolia (for advanced enterprise search)

## Active Directory (AD) & SSO Integration
Employees access the system via Single Sign-On (SSO) connected to the corporate Active Directory (e.g., Azure AD).
*   **Auto-provisioning**: When an employee logs in for the first time, their profile is automatically generated.
*   **Synchronized Data**: Name, Job Title, Department, Manager, and Contact Information are synced from AD.
*   **Role Mapping**: AD Groups map directly to WordPress Roles (e.g., `AD_Welfare_Admin` -> `HR/Welfare Admin`).

## Department Structure
The system categorizes users and notices based on corporate divisions. This controls visibility and default notification routing.
*   **Divisions/Branches**: Executive, Finance, ICT, Human Resources, Legal, Customer Service, Operations.
*   **Function**: A notice can be tagged to a specific department, ensuring prioritized visibility to peers within the same division, while remaining accessible company-wide (unless restricted).

## Custom Post Types (CPTs) & Taxonomies
The core content structure in WordPress uses custom post types instead of standard posts/pages to separate enterprise data.

### CPTs
1.  **`bereavement_notice`**: The primary entity. Contains deceased info, funeral arrangements, and status.
2.  **`memorial_update`**: Follow-up updates, anniversaries, or tribute posts linked to a parent `bereavement_notice`.
3.  **`contribution_campaign`**: Tracks financial/welfare support efforts linked to a notice.
4.  **`condolence_message`**: Internal messages posted by employees (could also be handled as customized `comments`).

### Taxonomies
*   **`department`**: Categorizes notices by the affected employee's division.
*   **`notice_status`**: Draft, Pending, Approved, Published, Rejected, Archived.
*   **`relationship`**: Parent, Spouse, Child, Sibling, Extended Family (determines policy applicability).

## Roles & Permissions
A strict Role-Based Access Control (RBAC) model is enforced.

1.  **Super Admin (IT/System)**
    *   Full system access, plugin management, system settings, audit log access.
2.  **HR/Welfare Admin**
    *   Approve/Reject all notices across the company.
    *   Manage contributions, view all analytics and reports.
    *   Override department moderators.
3.  **Department Moderator (e.g., Line Managers/HR Reps)**
    *   Review and approve notices *only* within their assigned department.
    *   Moderate condolence messages within their department.
4.  **Employee (Authenticated User)**
    *   View published notices (based on visibility rules).
    *   Submit a bereavement report for themselves or a colleague.
    *   Post condolence messages and make contributions.
5.  **Guest / External (Optional & Restricted)**
    *   View-only access to a specific notice via a secure, time-limited token link (e.g., for external family members to read tributes).

## Recommended Plugin Architecture
To achieve enterprise functionality without building everything from scratch:
*   **Authentication**: *WP SAML SSO* or *miniOrange Active Directory Integration*.
*   **Forms & Workflows**: *Gravity Forms* (with User Registration & Flow add-ons) for reporting bereavements.
*   **Custom Data**: *Advanced Custom Fields (ACF) Pro* or *Pods* for managing CPT metadata.
*   **Security & Audit**: *WP Activity Log* (Enterprise) for granular audit trailing.
*   **Search**: *WP Elasticsearch* or *SearchWP*.
*   **Contributions**: Custom Gateway or *GiveWP* (heavily customized to act as an internal ledger, possibly integrating with M-PESA or internal payroll deductions).
