// In-memory sample data. Changes are lost when the server restarts.

const shipments = [
  { shipmentId: "RS-1001", senderName: "Aarav Traders", receiverName: "Meera Electronics", origin: "Mumbai", destination: "Pune", status: "Delivered" },
  { shipmentId: "RS-1002", senderName: "Sunrise Foods", receiverName: "Daily Mart", origin: "Delhi", destination: "Jaipur", status: "In Transit" },
  { shipmentId: "RS-1003", senderName: "Kiran Textiles", receiverName: "Fashion Hub", origin: "Surat", destination: "Ahmedabad", status: "Delivered" },
  { shipmentId: "RS-1004", senderName: "TechNova Pvt Ltd", receiverName: "Rohan Gadgets", origin: "Bengaluru", destination: "Chennai", status: "In Transit" },
  { shipmentId: "RS-1005", senderName: "GreenLeaf Organics", receiverName: "Fresh Basket", origin: "Hyderabad", destination: "Vijayawada", status: "Pending" },
  { shipmentId: "RS-1006", senderName: "Patel Hardware", receiverName: "BuildRight Stores", origin: "Nagpur", destination: "Raipur", status: "Pending" },
  { shipmentId: "RS-1007", senderName: "Lotus Pharma", receiverName: "CityCare Pharmacy", origin: "Kolkata", destination: "Patna", status: "In Transit" },
  { shipmentId: "RS-1008", senderName: "Bharat Auto Parts", receiverName: "Speedway Garage", origin: "Chennai", destination: "Coimbatore", status: "Delivered" },
];

const vehicles = [
  { vehicleNumber: "MH-12-AB-4521", vehicleType: "Truck", driverName: "Ramesh Yadav", available: false },
  { vehicleNumber: "DL-01-CD-7788", vehicleType: "Container", driverName: "Suresh Kumar", available: false },
  { vehicleNumber: "KA-05-EF-1209", vehicleType: "Van", driverName: "Imran Sheikh", available: true },
  { vehicleNumber: "TN-09-GH-3345", vehicleType: "Mini Truck", driverName: "Karthik Raja", available: true },
  { vehicleNumber: "GJ-05-JK-9012", vehicleType: "Truck", driverName: "Vijay Patel", available: true },
  { vehicleNumber: "WB-02-LM-6674", vehicleType: "Van", driverName: "Subrata Das", available: false },
  { vehicleNumber: "TS-08-NP-2230", vehicleType: "Mini Truck", driverName: "Anil Reddy", available: true },
];

module.exports = { shipments, vehicles };
