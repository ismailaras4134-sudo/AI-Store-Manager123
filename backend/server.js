
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "dashboard.html"));
});

// Sunucu ve bağlantı ayarlarının durumu
app.get("/api/status", (req, res) => {
  res.json({
    application: "AI Store Manager 123",
    status: "online",
    trendyolConfigured: Boolean(
      process.env.TRENDYOL_SUPPLIER_ID &&
      process.env.TRENDYOL_API_KEY &&
      process.env.TRENDYOL_API_SECRET
    )
  });
});

// Trendyol ürünlerini sadece okuma
app.get("/api/trendyol/products", async (req, res) => {
  const sellerId = process.env.TRENDYOL_SUPPLIER_ID;
  const apiKey = process.env.TRENDYOL_API_KEY;
  const apiSecret = process.env.TRENDYOL_API_SECRET;

  if (!sellerId || !apiKey || !apiSecret) {
    return res.status(500).json({
      error: "Trendyol bağlantı ayarları eksik."
    });
  }

  const page = Math.max(0, Number.parseInt(req.query.page, 10) || 0);
  const size = Math.min(
    100,
    Math.max(1, Number.parseInt(req.query.size, 10) || 20)
  );

  try {
    const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");

    const url = new URL(
      `https://apigw.trendyol.com/integration/product/sellers/${encodeURIComponent(sellerId)}/products/approved`
    );

    url.searchParams.set("page", String(page));
    url.searchParams.set("size", String(size));

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Authorization": `Basic ${auth}`,
        "User-Agent": `${sellerId} - SelfIntegration`,
        "Accept": "application/json"
      }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Trendyol API hata kodu:", response.status);
      return res.status(response.status).json({
        error: "Trendyol API isteği başarısız.",
        status: response.status
      });
    }

    res.json({
      connection: "connected",
      marketplace: "Trendyol",
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      page: data.page,
      size: data.size,
      products: data.content || []
    });
  } catch (error) {
    console.error("Trendyol bağlantı hatası:", error.message);
    res.status(500).json({
      error: "Trendyol bağlantısı sırasında hata oluştu."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("AI Store Manager çalışıyor: " + PORT);
});
