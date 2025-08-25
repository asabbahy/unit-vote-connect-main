# 🧩 HOA Connect – Feature Modules (Based on Your Vision)

⸻

🏗 1. Property Setup & Unit Allocation

- admin User registers
- Building Onboarding Flow (Skippable and can be finished in settings)
- Add building details (form-style UX)
- Define allocation rules per building:
    - Maintenance: paid by all
    - Consumables: 100% if occupied, 25% if vacant over 6 months
- Add units/apartments
- Set unit numbers, size, and type (apt, penthouse, office)
- Add one or more owners per unit
- Define allocation by weight (e.g., 110/1000) per unit
- Add linked amenities (e.g., parking#, storage# rooms). Units can have one or more parking spots and storage rooms
- Invite owners via phone/email
- Associate tenant per unit (owner or admin invite)
- Link unit to payment method (wallet/bank ref)

⸻

🧾 2. Budgeting & Accounting (Cash-Based)

- Define chart of accounts (friendly interface)
- Create & approve budgets by category (auto-suggest from history)
- Assign budgets to fiscal periods
- Create income & expense records (service fees & bills)
- Bank/Cash/Wallet register
- OCR scanner for invoices → auto-log transactions
- Cash-based accounting
- Reserved vs. Unreserved Cash
    - Reserved = earmarked funds (e.g., generator overhaul)
    - Unreserved = general operating funds
    - Reserves visible in wallet but not spendable without vote
    - Reappropriation of reserves requires vote + justification

⸻

🏢 3. Unit & Resident Financials

- Statement of account per unit
- Payments, balances, expense share
- Billing schedule: monthly, quarterly, semi-annual, annual
- Historical payment records
- Fee distribution calculator (based on allocation weights)
- Voting history and dues responsibility tracking

⸻

⚙️ 4. Asset Register & Preventive Maintenance

- Register building assets (e.g., generator, HVAC)
- Include: acquisition date, service life, vendor, model, warranty
- Preventive maintenance schedule per asset
- Quick actions for repairs/scheduling
- Link to vendors
- Attach reserves or budget to asset

⸻

🧰 5. Vendor & Service Management

- Add vendors with category (e.g., Electrical, Plumbing)
- Assign vendors to:
    - Assets
    - Maintenance requests
- Log service dates, costs, evaluations
- Schedule visits and track completions
- Tie contracts to assets
- Maintain work log

Vendors to be centralized and approved by Owner’s association and given access to log

⸻

🚪 6. Visitors & Logs

- Manual or guard-entry visitor log
- Record purpose, contact, time in/out
- Future: link to intercom or camera
- Vendor check-in/out vs. maintenance logs

⸻

📣 7. Notifications & Communication

- In-app notifications:
    - Payment reminders
    - Maintenance alerts
    - Board announcements
    - Voting results
- WhatsApp API integration (optional)
- Message history
- Emergency broadcast

⸻

📜 8. Community Guidelines & Violations

- Upload rules and policies
- Report incidents (photo/camera)
- Track violations: description, evidence, resolution
- Notify board/residents
- Archive violation history

⸻

🗳 9. Voting & Governance

- Board elections
- Role-based candidacy (e.g., President, Technical Officer)
- Weighted voting (allocation %)
- Thresholds (e.g., 70%)
- Budget approval voting
- Emergency fund use requires vote
- Track voting history

⸻

🔐 10. User Roles & Access Control

- Owner (multiple units)
- Tenant (linked unit, lease period)
- Board Members (role-based access)
- Admin/Manager (limited assistant role)
- Platform Super Admin (full access)
- Vendor (Access their associated assets and equipment maintenance logs)
- Role permission matrix

⸻

🔄 Suggested Build Flow

1. Property + Unit Onboarding 🟢
2. Owner Dashboard + Statement of Account
3. Board Budget Management + Voting
4. Asset Register + Vendor Assignment
5. Maintenance Requests + Logs
6. OCR Document Uploader + Accounting Engine
7. Notification Engine
8. Community Rules + Violation Tracker
9. Reserve Wallet View + Reappropriation Flow