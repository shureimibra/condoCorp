# Business Rules

This document outlines the strict enterprise logic and rules governing the Condolence & Bereavement Management System. These rules dictate what can be done, by whom, and under what conditions.

## 1. Approval & Publishing Rules
*   **BR-001**: A `bereavement_notice` cannot be published immediately upon creation by an employee. It must enter a `Pending Review` state.
*   **BR-002**: Only an `HR/Welfare Admin` or the respective `Department Moderator` can transition a notice from `Pending Review` to `Approved`.
*   **BR-003**: Upon approval, the system will automatically delay publishing for 1 hour to allow for final HR review (Grace Period), unless the 'Urgent Publish' flag is checked.

## 2. Interaction & Messaging Rules
*   **BR-010**: Only authenticated employees can post `condolence_messages`. Guest commenting is strictly prohibited.
*   **BR-011**: Messages containing flagged keywords (profanity, inappropriate terms) are automatically held in a `Moderation Queue` and not displayed until cleared by a Moderator.
*   **BR-012**: Employees can edit or delete their own condolence messages within a 24-hour window. After 24 hours, only HR can remove them.

## 3. Contribution Workflow Rules
*   **BR-020**: The `contribution_campaign` is strictly voluntary. No employee is mandated to contribute.
*   **BR-021**: The contribution window automatically closes 48 hours after the scheduled funeral date, or 14 days after the notice publication (whichever is later).
*   **BR-022**: Anonymous contributions are permitted. If selected, the amount is added to the total, but the employee's name is shielded from the public ledger and only visible to `HR/Welfare Admins` for auditing.
*   **BR-023**: If integrated with an internal welfare fund, the system must cap the company's automated matching contribution according to policy (e.g., max $500 per immediate family member).

## 4. Memorial & Archiving Rules
*   **BR-030**: `bereavement_notices` are automatically transitioned to the `Archived/Memorialized` state 30 days after the funeral date. 
*   **BR-031**: Archived notices remain searchable and accessible but are removed from the active dashboard feed.
*   **BR-032**: The system will automatically generate a draft `memorial_update` (Anniversary Reminder) 11 months after the recorded date of passing, prompting HR to review and publish for the 1-year anniversary.

## 5. Department Logic Rules
*   **BR-040**: `Department Moderators` only have `edit_posts` and `publish_posts` capabilities for notices tagged with their specific department taxonomy term.
*   **BR-041**: If an employee belongs to multiple departments (e.g., cross-functional teams), approval routes to the Primary Department listed in Active Directory.

## 6. Security & Data Retention Rules
*   **BR-050**: Notices marked as `Restricted` (due to privacy requests from the affected employee) are only visible to `HR/Welfare Admins` and the employee's direct line manager. No public announcements are made.
*   **BR-051**: Personally Identifiable Information (PII) regarding external family members (the deceased) is retained for a maximum of 5 years, after which it is anonymized in accordance with corporate data retention policies.
