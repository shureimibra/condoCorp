# Enterprise Workflows

## 1. Approval Workflow States
The system utilizes a strict state-machine for managing the lifecycle of a Bereavement Notice.

*   **Draft**: The notice is being composed by an employee or HR but is not yet submitted.
*   **Pending Review**: Submitted and awaiting approval from HR or a Department Moderator.
*   **Approved**: Reviewed and accepted, waiting for scheduled publishing or passing the grace period.
*   **Published**: Live on the platform. Visible to authorized employees. Notifications dispatched.
*   **Rejected**: Submission denied (e.g., duplicate entry, lack of verification). Returned to author with notes.
*   **Archived**: The active phase is over. Moved out of the main feed but preserved for historical record.
*   **Memorialized**: A special state for historical notices that have ongoing legacy tributes.

## 2. Core Business Workflow Diagram

```mermaid
stateDiagram-v2
    [*] --> Draft : Employee Initiates Report
    Draft --> PendingReview : Submit Form
    
    state "HR / Admin Review Phase" as ReviewPhase {
        PendingReview --> Rejected : Information Incomplete
        Rejected --> Draft : User Edits
        PendingReview --> Approved : HR Validates
    }
    
    Approved --> Published : Automated / Manual Publish
    
    state "Active Phase" as ActivePhase {
        Published --> Interaction : Employees Comment
        Published --> Contribution : Contributions Open
        Contribution --> ContributionClosed : Deadline Reached
        Interaction --> OngoingMemorial : Updates Posted
    }
    
    ActivePhase --> Archived : 30 Days Post-Funeral
    Archived --> [*]
```

## 3. Contribution Workflow Diagram

```mermaid
sequenceDiagram
    participant E as Employee
    participant S as System
    participant PG as Payment Gateway (M-PESA/Payroll)
    participant HR as HR/Admin Ledger

    E->>S: Initiates Contribution (Amount)
    S-->>E: Prompts for Anonymous Option
    E->>S: Selects Preference & Proceeds
    S->>PG: Hands off to Payment Processing
    PG-->>S: Payment Success Callback
    
    alt is Anonymous == True
        S->>HR: Log Transaction (Hidden Name)
        S->>S: Update Public Total Counter
    else is Anonymous == False
        S->>HR: Log Transaction (Visible Name)
        S->>S: Update Public Total Counter & Add to Donor List
    end
    
    S-->>E: Send Email Receipt
    S->>HR: Update Dashboard Ledger
```

## 4. User Journey: Reporting a Bereavement
1.  **Trigger**: Employee logs in after a loss.
2.  **Action**: Clicks "Report Bereavement" on the dashboard.
3.  **Input**: Fills out secure form (Deceased name, relationship, dates, optional privacy flags).
4.  **Submission**: Form enters `Pending Review`.
5.  **Notification**: Line Manager and HR receive an alert.
6.  **Resolution**: HR contacts employee for support, verifies details, and moves notice to `Approved` -> `Published`.
