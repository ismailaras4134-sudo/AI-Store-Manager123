
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "dashboard.html"));
});

app.get("/api/status", (req, res) => {
  res.json({
    application: "AI Store Manager 123",
    status: "online",
    marketplace: "Trendyol",
    connection: "not_configured"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("AI Store Manager çalışıyor: " + PORT);
});
