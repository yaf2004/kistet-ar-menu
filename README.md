# Kistet AR Menu — Full System

This is your complete, self-hosted AR menu platform: a backend (database + API)
and a frontend (the admin dashboard + customer-facing menu), both fully owned
by you — no dependency on Base44 or any third-party platform.

## How it's organized

```
kistet-ar-menu/
├── backend/      ← the database + API server (Node.js/Express + MongoDB)
└── frontend/     ← the website (React) — both the admin dashboard AND
                     the customer menu live in this one app
```

## The two account types

- **super_admin** (you) — logs in, sees every restaurant on the platform,
  can create new ones (which auto-creates that restaurant's login too)
- **restaurant_admin** (each client) — logs in, only sees and edits their
  own restaurant's menu, categories, settings, and QR codes

## Demo pitch menu

A complete sample restaurant called **Kistet Table — Demo Kitchen** is included
for presentations. It has 17 sample dishes across Ethiopian classics, kitchen
favourites, breakfast, desserts and drinks. Menu entries include ETB pricing,
descriptions, ingredients, allergen notes, dietary tags, food photography and
featured-item flags.

To seed it into the MongoDB database configured in `backend/.env`:

```bash
cd backend
npm install
npm run seed:demo
```

The seed is additive and safe to re-run: it creates the dedicated
`kistet-table-demo` restaurant and inserts missing categories/items only.
It does not delete records or overwrite existing restaurant settings or
existing dishes. Start the backend and frontend, then open:

`http://localhost:5173/menu/kistet-table-demo`

Prices and menu copy are demonstration content; confirm actual prices,
ingredients and allergen handling with the restaurant before using it live.

## Running it locally (for development/testing)

You need BOTH the backend and frontend running at the same time, in two
separate terminal windows.

### Terminal 1 — backend
```
cd backend
npm install
npm start
```
Should print: `Backend running -> http://localhost:4000`

### Terminal 2 — frontend
```
cd frontend
npm install --legacy-peer-deps
npm run dev
```
Should print a link like `http://localhost:5173`

Open that link in your browser — that's your whole app.

## First-time setup

If you haven't already created your super-admin login:
```
cd backend
npm run seed
```
This asks for your name/email/password right in the terminal.

## URLs once it's running

- `http://localhost:5173/login` — admin login (both account types use this)
- `http://localhost:5173/admin` — restaurant_admin dashboard
- `http://localhost:5173/admin/restaurants` — super_admin's "all restaurants" page
- `http://localhost:5173/menu/restaurant-slug` — public customer-facing menu

## Adding a new restaurant client

1. Log in as super_admin
2. Go to "All Restaurants" → "Add Restaurant"
3. Fill in their name + an email/password for their login
4. Give that email/password to the restaurant — they log in at `/login`

## Real AR — how it works

Menu items with a GLB model open Google's `<model-viewer>` and use supported
phone AR modes (WebXR, Android Scene Viewer or iOS Quick Look) to place the
actual 3D object on a real surface. Items without a model show their dish photo
instead; the interface does not pretend that a 2D photo is AR.

The demo menu includes real GLB food models for selected international dishes.
They are provided by vinish.dev under **Creative Commons Attribution 4.0**.
Credit is displayed on the public menu and must remain with the models:
"Food 3D models by vinish.dev — https://vinish.dev/free-3d-models/ — CC BY 4.0".
The supplied models are representative demo assets, not scans of the exact
Ethiopian recipes. Ethiopian dishes remain photo-led until matching food models
are commissioned or captured.

For restaurant-specific models, scan plated dishes (for example with a
supported iPhone LiDAR app) or commission a 3D artist, export optimized GLB,
and upload through the menu item editor.

## Deploying online

1. Deploy the `backend` folder to a host such as Render
2. Deploy the `frontend` folder to Netlify or Vercel
3. Set `VITE_API_BASE_URL` to the deployed backend URL
4. Set `BASE_URL` to the deployed frontend URL
5. Re-generate QR codes from the admin panel

## Troubleshooting

**Backend won't connect to database**: check `backend/.env`'s `MONGO_URI`
and confirm the MongoDB instance is reachable.

**Frontend shows blank page / errors**: start the backend first, then the frontend.

**Network Error when logging in**: check `frontend/.env`'s
`VITE_API_BASE_URL` matches the deployed backend.
