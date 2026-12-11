# MHN MART Business OS

Mobile-first CRM and business operations system for small businesses across Coimbatore, Tiruppur, Erode, Namakkal, Salem and Karur.

MHN MART is generic by design: the same core works for textile, scrap, wholesale and other product businesses. Industry-specific templates can be added later without changing the core parties, purchases, sales, stock, payments and reports architecture.

## Run the frontend

```bash
npm install
npm run dev
```

The frontend works immediately with demo data and persists changes in browser local storage. It includes Dashboard, Purchases, Sales, Stock, Parties and Reports screens.

To connect the frontend to the API, copy `.env.example` to `.env` and set `VITE_API_URL`. Without it, the app intentionally runs in local demo mode.

### Demo logins

| Role | Email | Password |
| --- | --- | --- |
| Owner/Admin | `admin@mhnmart.demo` | `admin123` |
| Staff | `staff@mhnmart.demo` | `staff123` |
| Driver | `driver@mhnmart.demo` | `driver123` |
| Supplier portal | `supplier@mhnmart.demo` | `supplier123` |
| Buyer portal | `buyer@mhnmart.demo` | `buyer123` |

These accounts are for local review only. Replace them with database-backed authentication before launch.

## Open in VS Code and push to Git

1. Extract the zip and open the extracted folder in VS Code.
2. Open the VS Code terminal in that folder.
3. Run `npm install` and then `npm run dev`.
4. Open the local URL shown by Vite, usually `http://localhost:5173`.
5. Create a GitHub repository, then run:

```bash
git init
git add .
git commit -m "Initial MHN MART business OS"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Do not commit `.env` files, database passwords, or `node_modules`.

## Run the API

```bash
cd server
npm install
copy .env.example .env
npm run seed
npm start
```

Create the MySQL database by running `server/schema.sql`. The frontend can then be wired to the API endpoints in `server/index.js` for multi-user production data.

For production, set `DEMO_MODE=false` after creating the database and seeding the owner account. Never commit `.env` files.

## Deployment

- Deploy the root frontend to Vercel.
- Deploy `server/` as a Node.js application on Render Free. The root `render.yaml` pre-fills the service settings; add the TiDB connection values as private environment variables.
- Keep the TiDB connection on port `4000` with SSL enabled. Render runs the idempotent seed before starting the API.
- In Vercel, import the GitHub repository and keep the root directory as the project root. Vercel will run the frontend build from `package.json`.
- After Render gives you the API URL, add `VITE_API_URL=https://your-render-api.onrender.com` in Vercel and redeploy.
