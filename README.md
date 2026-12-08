# RouteSphere

A very basic logistics and shipment management app.

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Node.js + Express
- **Data:** in-memory JavaScript arrays (no database). Added shipments are lost when the backend restarts.

## Requirements

- Node.js 18 or newer

## Install

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Run

Start the backend first (http://localhost:5000):

```bash
cd backend
npm start
```

Then, in a second terminal, start the frontend (http://localhost:3000):

```bash
cd frontend
npm run dev
```

Open http://localhost:3000 — it redirects to the dashboard.

### Production build (frontend)

```bash
cd frontend
npm run build
npm start
```

### Changing the backend URL

The frontend calls `http://localhost:5000` by default. To use another address, copy
`frontend/.env.local.example` to `frontend/.env.local` and edit `NEXT_PUBLIC_API_URL`.
The backend port can be changed with the `PORT` environment variable.

## Pages

| Page | Path | What it does |
|---|---|---|
| Dashboard | `/dashboard` | Summary cards and recent shipments |
| Shipments | `/shipments` | Table of shipments and an "Add Shipment" form |
| Fleet | `/fleet` | List of vehicles, drivers and availability |
| Tracking | `/tracking` | Search a shipment ID to see route, status and progress |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Dashboard statistics and recent shipments |
| GET | `/api/shipments` | All shipments |
| POST | `/api/shipments` | Add a shipment (all six fields required; status must be Pending, In Transit or Delivered; ID must be unique) |
| GET | `/api/vehicles` | All vehicles |

Example POST body:

```json
{
  "shipmentId": "RS-1009",
  "senderName": "Acme Ltd",
  "receiverName": "Beta Stores",
  "origin": "Mumbai",
  "destination": "Goa",
  "status": "Pending"
}
```

## Project Structure

```text
routesphere/
├── backend/
│   ├── server.js      # Express app and the 4 endpoints
│   ├── data.js        # Sample shipments and vehicles
│   └── package.json
├── frontend/
│   ├── app/           # dashboard, shipments, fleet, tracking pages + layout
│   ├── components/    # Sidebar, Topbar, StatusBadge, ShipmentTable, Messages
│   └── lib/api.ts     # Types, fetch helper and useApi hook
└── README.md
```
