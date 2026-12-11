# VS Code, GitHub, Vercel, Render and TiDB Cloud

## 1. Local VS Code setup

```bash
npm install
npm run dev
```

For the API, open a second terminal:

```bash
cd server
npm install
copy .env.example .env
npm run seed
npm start
```

Run `server/schema.sql` in MySQL before starting the API with real data.

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial MHN MART business OS"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 3. Deploy the frontend to Vercel

1. Open Vercel and choose **Add New → Project**.
2. Import the GitHub repository.
3. Use the repository root as the project root.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## 4. Deploy the API to Render Free

1. Use TiDB Cloud Starter as the MySQL-compatible database and create the `mhnmart` database.
2. Run `server/schema.sql` in TiDB SQL Editor. The schema is import-safe and contains the tables and starter materials.
3. In Render, choose **New → Blueprint** and select this GitHub repository. Render reads `render.yaml` and creates the API from `server/`.
4. Add the private values requested by Render: `FRONTEND_URL`, `DB_HOST`, `DB_USER`, and `DB_PASSWORD`. Keep `DB_PORT=4000`, `DB_NAME=mhnmart`, `DB_SSL=true`, and `DEMO_MODE=false`.
5. Render starts with `npm run seed && npm start`, which creates the demo owner, staff, driver, supplier and buyer records in the database.
6. Test `https://your-render-service.onrender.com/api/health` and expect `{ "ok": true }`.
7. Add `VITE_API_URL=https://your-render-service.onrender.com` in Vercel project environment variables and redeploy.

The frontend supports both local browser storage and connected API mode. API mode syncs login, parties, transactions, expenses, stock adjustments, users and assistant answers.

## 5. Authentication and assistant

The app includes owner/admin login, staff and driver permissions, supplier/buyer portals, CSV exports, stock adjustment, API-backed transactions, and a rules-based assistant for rates, stock, payments, purchases and pickup requests. The assistant works without an API key and can use the authenticated `/api/assistant` route in connected mode.
