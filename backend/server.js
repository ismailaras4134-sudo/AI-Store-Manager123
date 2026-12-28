
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "AI Store Manager 123",
    status: "online",
    marketplace: "Trendyol",
    connection: "not_configured"
  });
});

app.get("/api/trendyol/status", (req, res) => {
  res.json({
    connected: false,
    message: "Trendyol API credentials are not configured yet."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`AI Store Manager running on port ${PORT}`);
});
