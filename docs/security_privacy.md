# Security & Privacy Layer

Bereavement involves highly sensitive personal information. This system enforces strict privacy controls to ensure employee trust and regulatory compliance (e.g., GDPR, CCPA, or internal corporate data policies).

## 1. Role-Based Visibility
Information is siloed based on the "Need to Know" principle.
*   **Public (Internal)**: Basic funeral dates, condolence messages, and public contribution totals.
*   **Restricted**: The employee's personal contact number, home address (if receiving visitors), and exact relationship details can be toggled by the employee to be visible *only* to HR or their immediate Department.
*   **Highly Restricted**: Anonymous contribution amounts and names, moderation flags, and audit logs are visible *only* to System Admins and Senior HR.

## 2. The "Privacy Opt-Out" Flag
When an employee reports a bereavement, they have a checkbox option: *"Keep this private. I only want to inform HR and my Line Manager. Do not publish to the company feed."*
*   If checked, the notice skips the `Published` state entirely and remains locked in a special `HR Eyes Only` state.
*   No emails are triggered to the general staff.
*   Contributions are disabled.

## 3. Secure Authentication Assumptions
*   **No local passwords**: All logins are handled via SAML/OAuth through the company's Active Directory.
*   **Session Management**: Idle sessions timeout after 30 minutes. Re-authentication is required to access the Contribution Ledger.
*   **Data Encryption**: All database entries containing PII (Personally Identifiable Information) and financial records are encrypted at rest using AES-256.

## 4. Moderation Policy
*   All user-generated content (condolence messages, memories) is subject to a corporate code of conduct.
*   A filter blocks known profanity automatically.
*   Any user can click "Flag as Inappropriate" on a message. This instantly hides the message and alerts a Department Moderator for review.

## 5. Data Deletion (Right to be Forgotten)
*   Employees have the right to request the removal of their personal bereavement data from the active portal.
*   Upon request, HR can execute a `Soft Delete`, removing the notice from search and feeds, but retaining the metadata in the audit log for legal compliance.
