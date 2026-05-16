# Audit Logs & Activity Tracking

In a corporate environment, especially one handling sensitive welfare and financial data, a robust audit trail is mandatory for compliance and security.

## 1. What is Tracked?
Every critical action within the system creates an immutable log entry. 

*   **Authentication**: Login success, login failures, password resets.
*   **Content Lifecycle**: Notice creation, edits, state changes (Draft -> Pending -> Approved), and deletions.
*   **Financial/Welfare**: Contribution pledges, adjustments to campaign goals, manual ledger entries by HR.
*   **Moderation**: Deletion or editing of condolence messages, flagging of users.
*   **Admin Actions**: Changes to user roles, plugin settings, or taxonomy structures.

## 2. Audit Log Structure
Each log entry contains the following metadata:
*   **Timestamp**: UTC exact time.
*   **User ID / Name**: The AD account that performed the action.
*   **Role**: The role of the user at the time of the action.
*   **IP Address**: Internal network IP or VPN endpoint.
*   **Action Type**: e.g., `POST_UPDATED`, `STATUS_CHANGED`, `MESSAGE_DELETED`.
*   **Target Entity ID**: The ID of the notice or message affected.
*   **Before/After State**: A JSON diff of the changes (crucial for tracking edits to funeral dates or contribution info).

## 3. Log Visibility & Retention
*   **Visibility**: Audit logs are strictly visible only to `Super Admins` and specific high-level `HR/Welfare Admins` equipped with audit clearance.
*   **Retention**: Logs are retained in the active database for 90 days. After 90 days, they are archived to cold storage (e.g., AWS S3 or a secure internal server) and retained for 7 years to comply with enterprise financial and HR compliance regulations.

## 4. Anomaly Detection
The system will flag suspicious activity to Super Admins, such as:
*   A Department Moderator attempting to edit notices outside their assigned division.
*   Rapid, successive deletions of condolence messages.
*   Mass downloads/exports of the contribution ledger.
