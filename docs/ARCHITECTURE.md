# MHN MART code map

This project is intentionally organized by responsibility. When a business request arrives, start in the matching feature folder.

## Frontend

```text
src/
├─ app/App.jsx                    # App state, navigation, modal routing
├─ main.jsx                       # React entry point only
├─ data/demoData.js               # Demo records used before API connection
├─ shared/
│  ├─ format.js                   # Currency and date helpers
│  ├─ api.js                      # Optional VITE_API_URL API connector
│  ├─ exportCsv.js                # Browser CSV downloads
│  └─ usePersistentState.js       # Local browser persistence for MVP
├─ components/
│  ├─ layout/Sidebar.jsx          # Left navigation
│  ├─ layout/Topbar.jsx           # Header, language toggle, profile
│  └─ ui/                         # Reusable visual primitives
├─ features/
│  ├─ auth/                        # Login screen and demo authentication
│  ├─ admin/                       # Owner admin panel and permissions
│  ├─ portal/                      # Supplier and buyer portal
│  ├─ chat/                        # In-app assistant widget
│  ├─ dashboard/                  # Owner dashboard and quick actions
│  ├─ transactions/               # Purchase/sale lists and entry form
│  ├─ parties/                    # Supplier and buyer ledger
│  ├─ stock/                      # Item/material stock view
│  └─ reports/                    # Business summary reports and CSV export
└─ styles.css                     # Shared Copper Turmeric theme and responsive layout
```

## Where to change common requests

| Request | File/folder |
| --- | --- |
| Add a new screen | `src/features/<screen>/` and route in `src/app/App.jsx` |
| Change sidebar menu | `src/components/layout/Sidebar.jsx` |
| Change colours or mobile layout | `src/styles.css` |
| Change demo materials/rates | `src/data/demoData.js` |
| Change purchase or sale fields | `src/features/transactions/TransactionPage.jsx` |
| Change supplier/buyer fields | `src/features/parties/PartiesPage.jsx` |
| Change currency/date display | `src/shared/format.js` |
| Change API routes | `server/index.js` |
| Change database structure | `server/schema.sql` |
| Change roles and page access | `src/shared/permissions.js` |
| Change demo login accounts | `src/data/users.js` |
| Change assistant answers | `src/features/chat/ChatWidget.jsx` |

## Backend

```text
server/
├─ index.js       # Express routes and MySQL connection
├─ seed.js        # Creates initial admin/staff/driver accounts
├─ schema.sql     # Database tables and starter materials
├─ package.json   # Backend-only dependencies and start script
└─ .env.example   # Hostinger environment variable template
```

## Naming rules

- Use generic business terms: `party`, `material`, `purchase`, `sale`, `payment`, `expense`.
- Keep the product brand as `MHN MART`; avoid industry-specific labels in shared components.
- Keep user-facing forms short; do not add fields unless the business workflow needs them.
- Put reusable UI in `components/`, business screens in `features/`, and shared helpers in `shared/`.
- Keep API/database names in `server/`; do not mix MySQL queries into React components.
