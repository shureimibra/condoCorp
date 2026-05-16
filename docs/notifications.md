# Notification & Communication Architecture

Communication flow is the backbone of an enterprise system. This document outlines how the Bereavement Portal routes information securely and efficiently to the right employees at the right time.

## 1. Notification Channels
*   **Email**: Formal communication to corporate inboxes (e.g., Office 365 / Exchange). Used for major announcements and offline alerts.
*   **Internal Alerts (In-App)**: The bell icon on the dashboard. Used for minor updates, interaction notifications, and task reminders.
*   **Banners**: Persistent alerts displayed at the top of the portal for company-wide immediate notices (e.g., Funeral taking place today).
*   **Mobile Push**: If integrated with an enterprise mobile app wrapper, push notifications route critical alerts directly to employee devices.

## 2. Notification Triggers & Logic Matrix

| Trigger Event | Recipient | Channel | Timing Logic |
| :--- | :--- | :--- | :--- |
| **Notice Submitted** | HR & Dept Moderator | Email & In-App | Immediate |
| **Notice Approved & Published** | All Staff (or Dept Only) | Email & In-App | 1 hour post-approval (allows HR to retract if error) |
| **Funeral Date approaching** | All Staff | Banner & In-App | 24 hours prior to scheduled date |
| **Contribution Received** | Contributor | Email (Receipt) | Immediate |
| **Contribution Milestone** | Campaign Creator / HR | In-App | At 50% and 100% of goal |
| **Contribution Closing** | All Staff | Email & In-App | 24 hours before closure deadline |
| **New Condolence Message** | Affected Employee | In-App | Batched daily (to avoid overwhelming the bereaved) |
| **Message Flagged** | Dept Moderator | In-App | Immediate |
| **Memorial Anniversary** | HR | Email | 11 months after the recorded date (1 month prep time) |

## 3. Department-Based Routing
Not every notice requires a company-wide email blast. The system utilizes intelligent routing:
*   **Tier 1 (Company-Wide)**: For senior executives or highly tenured staff, HR can flag a notice to broadcast to the entire organization.
*   **Tier 2 (Departmental)**: By default, a notice triggers an email *only* to the Active Directory group associated with the affected employee's department.
*   **Tier 3 (Opt-In)**: Employees from other departments will see the notice in their dashboard feed, but will only receive active notifications if they click "Follow/Subscribe" on the notice.

## 4. Approval Notifications
*   When a draft is moved to `Pending Review`, a daily digest is sent to HR Admins if there are items in the queue.
*   If an item sits in `Pending Review` for > 24 hours, an escalation email is sent to the Head of HR.
