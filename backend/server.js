const express = require("express");
const cors = require("cors");
const { shipments, vehicles } = require("./data");

const app = express();
const PORT = process.env.PORT || 5000;
const VALID_STATUSES = ["Pending", "In Transit", "Delivered"];

app.use(cors()); // allow the Next.js frontend to call this API
app.use(express.json());

// GET /api/dashboard - summary numbers + recent shipments
app.get("/api/dashboard", (req, res) => {
  res.json({
    totalShipments: shipments.length,
    activeDeliveries: shipments.filter((s) => s.status === "In Transit").length,
    availableVehicles: vehicles.filter((v) => v.available).length,
    deliveredShipments: shipments.filter((s) => s.status === "Delivered").length,
    recentShipments: shipments.slice(-5).reverse(),
  });
});

// GET /api/shipments - all shipments
app.get("/api/shipments", (req, res) => {
  res.json(shipments);
});

// POST /api/shipments - add a shipment
app.post("/api/shipments", (req, res) => {
  const body = req.body || {};
  const fields = ["shipmentId", "senderName", "receiverName", "origin", "destination", "status"];

  // Basic validation: every field is required
  for (const field of fields) {
    if (typeof body[field] !== "string" || body[field].trim() === "") {
      return res.status(400).json({ error: `${field} is required` });
    }
  }

  const shipment = {
    shipmentId: body.shipmentId.trim(),
    senderName: body.senderName.trim(),
    receiverName: body.receiverName.trim(),
    origin: body.origin.trim(),
    destination: body.destination.trim(),
    status: body.status.trim(),
  };

  if (!VALID_STATUSES.includes(shipment.status)) {
    return res.status(400).json({ error: `status must be one of: ${VALID_STATUSES.join(", ")}` });
  }

  const exists = shipments.some(
    (s) => s.shipmentId.toLowerCase() === shipment.shipmentId.toLowerCase()
  );
  if (exists) {
    return res.status(409).json({ error: `Shipment ${shipment.shipmentId} already exists` });
  }

  shipments.push(shipment);
  res.status(201).json(shipment);
});

// GET /api/vehicles - all vehicles
app.get("/api/vehicles", (req, res) => {
  res.json(vehicles);
});

// Basic error handling: bad JSON and unexpected errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`RouteSphere backend running on http://localhost:${PORT}`);
});
