# Page Flow & Interactive Structure

This document outlines the navigation and UI structure for the prototype. The design emphasizes a compassionate, clean, and professional enterprise aesthetic.

## 1. Core Navigation (Sidebar / Topbar)
The application uses a persistent left-hand sidebar for navigation and a top bar for global search and user profile access.

*   **Sidebar Links**:
    *   Dashboard (Home)
    *   Notices (Search & Filter)
    *   Memorials (Anniversaries & Tributes)
    *   Contributions (Ledger & Active Campaigns)
    *   Approvals (Admin Only)
    *   User Management (Admin Only)
    *   Settings
*   **Top Bar**:
    *   Global Search Bar (Search names, departments)
    *   Notification Bell (with unread badge)
    *   User Profile Dropdown (My Posts, Sign Out)

## 2. Advanced Search & Filtering
Located on the `Notices` page, this enterprise feature allows employees to quickly find relevant information:
*   **Filter by Department**: Dropdown to select ICT, HR, Finance, etc.
*   **Filter by Status**: Active, Upcoming Funerals, Archived.
*   **Filter by Date**: Date ranges for recent losses or past memorials.
*   **Sorting**: Most recent, Alphabetical, Closing soon (for contributions).

## 3. Mobile Responsiveness
The UI must be fully responsive, catering to employees accessing the portal via mobile devices:
*   Sidebar collapses into a hamburger menu.
*   Data tables (like the contribution ledger) convert to stacked cards.
*   Quick-action buttons ("Send Condolences", "Contribute") remain sticky at the bottom of the screen on mobile devices.

## 4. Key Prototype Views
*   **`index.html`**: A clean, corporate SSO login screen simulating Active Directory login.
*   **`dashboard.html`**: The main hub. Features cards for recent notices, a quick-action "Report Bereavement" button, and a widget showing active company-wide welfare campaigns.
*   **`notice.html`**: The detail view. Contains tabs for "Details & Arrangements", "Condolence Messages", and "Contributions". Employs soft colors and empathetic typography.
*   **`contributions.html`**: A dashboard showing active welfare campaigns, a progress bar, and a table of recent (or anonymous) donations.
*   **`approvals.html`**: The HR view showing a table of notices in the `Pending Review` state with quick "Approve" / "Reject" actions.
