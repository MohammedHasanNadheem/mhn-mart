# VS Code, GitHub, Vercel and Hostinger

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

## 4. Deploy the API to Hostinger

1. Create a MySQL database and user in Hostinger.
2. Import `server/schema.sql` in phpMyAdmin.
3. Create a Node.js application for the `server/` folder.
4. Set the environment variables from `server/.env.example`.
5. Start command: `npm start`.
6. Set `DEMO_MODE=false` on Hostinger after seeding the database.
7. Add `VITE_API_URL=https://your-api-domain.example.com` in Vercel project environment variables and redeploy.

The frontend supports both local browser storage and connected API mode. API mode syncs login, parties, transactions, expenses, stock adjustments, users and assistant answers.

## 5. Authentication and assistant

The app includes owner/admin login, staff and driver permissions, supplier/buyer portals, CSV exports, stock adjustment, API-backed transactions, and a rules-based assistant for rates, stock, payments, purchases and pickup requests. The assistant works without an API key and can use the authenticated `/api/assistant` route in connected mode.
