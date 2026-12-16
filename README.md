# DeliverMyFood

DeliverMyFood is the rider and dispatch app for ShareMyFood. Verified riders claim approved food deliveries, record pickup and drop-off, and track earnings. Administrators review rider documents and investigate delivery reports.

**[Open DeliverMyFood](https://delivermyfood-dattahotur.vercel.app)** · [Try ShareMyFood](https://sharemyfood-dattahotur.vercel.app) · [ShareMyFood source](https://github.com/dattahotur/ShareMyFood_APP) · [API health](https://sharemyfood-api.onrender.com/health)

> College portfolio demo. Use fictional details only. The shared API may take a moment to wake up after inactivity.

## From an approved order to a completed trip

| Stage | Rider experience | What the shared API does |
| --- | --- | --- |
| Verification | Register as a rider, submit documents and add vehicle details. | Checks verification before allowing a claim. |
| Assignment | Go online and choose an available job. | Assigns the job to one rider and withholds the recipient’s phone number from the open queue. |
| Pickup | Review the assigned trip and confirm collection. | Checks the assigned rider and the current delivery state. |
| Completion | Confirm delivery and review the earnings entry. | Completes the linked order and credits ₹45 once, even if the request is retried. |

The earnings screen shows the balance, weekly activity and withdrawal history. Withdrawals are demo ledger entries. No money is transferred.

## Screenshots

| View | Select an image to enlarge |
| --- | --- |
| Active trip | [![Assigned delivery with pickup and drop-off progress](screenshots/active-delivery.png)](screenshots/active-delivery.png) |
| Earnings | [![Weekly earnings chart and withdrawal history](screenshots/earnings.png)](screenshots/earnings.png) |
| Moderation | [![Rider reports and administrator actions](screenshots/admin-reports.png)](screenshots/admin-reports.png) |

## How report counts work

A customer or donor can report a delivery issue. Administrators review active reports, issue warnings and manage restrictions. The dashboard and profile use the same report totals.

- **Active** counts unresolved issues.
- **Resolved** counts issues already handled.
- **Total** includes both. A rating without an issue leaves these counts unchanged.

For example, if two reports arrive and an administrator resolves one, the rider sees **1 active · 1 resolved · 2 total**. Acknowledging a warning preserves the report history.

## Architecture

![Two Vercel clients call one Express API on Render, which connects to MongoDB Atlas](docs/architecture.svg)

This repository serves the React 19 and Vite client. [ShareMyFood’s Express API](https://github.com/dattahotur/ShareMyFood_APP/tree/main/backend) manages rider sessions, trip assignments and balances. Both apps can use the same email for separate customer and rider accounts.

| Code | Responsibility |
| --- | --- |
| [Auth context](src/context/AuthContext.jsx) | Rider sign-in and session handling |
| [Orders](src/pages/Orders.jsx) | Available jobs and acceptance |
| [Dashboard](src/pages/Dashboard.jsx) | Availability, active trips and earnings |
| [Admin reports](src/pages/admin/AdminReports.jsx) | Warnings, restrictions and report review |
| [Delivery transactions](https://github.com/dattahotur/ShareMyFood_APP/blob/main/backend/services/deliveryService.js) | Assignment, status transitions and credits |

## Run locally

1. Install Node.js 24 and npm. Start the [shared API](https://github.com/dattahotur/ShareMyFood_APP#run-locally) on port 5000 using a development database with replica-set support. The deployed app uses that backend. Leave this repository’s legacy `server/` directory stopped.
2. Clone the rider client and install its dependencies.

```sh
git clone https://github.com/dattahotur/Deliver_My_Food_APP.git
cd Deliver_My_Food_APP
npm ci
```

3. Create `.env.local` in the repository root. Use the API origin without an `/api` suffix. If `VITE_LOCAL_API_URL` is set, it takes precedence.

```dotenv
VITE_API_URL=http://localhost:5000
```

4. Run `npm run dev` and open [localhost:5175](http://localhost:5175). Run `npm run build` to verify the production bundle.

### Test a complete trip locally

Use separate browser profiles for the donor, customer, administrator and rider. Use fictional records.

1. Start the [marketplace](https://github.com/dattahotur/ShareMyFood_APP#run-locally) on port 5173. Register a rider in DeliverMyFood and submit verification. Sign in to DeliverMyFood with the local admin account to approve the rider.
2. Publish a listing in ShareMyFood, reserve a portion as the customer and select rider delivery. Approve the request as the donor.
3. Accept the job in DeliverMyFood, confirm pickup and mark it delivered. Check that ShareMyFood shows the completed order and that the rider balance increased by ₹45.

## Author

**Gargeya Datta Hotur** · [GitHub](https://github.com/dattahotur) · [LinkedIn](https://www.linkedin.com/in/gargeya-datta-hotur-7ab80a322)
