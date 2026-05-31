const express = require("express");
const productRoutes = require("./src/routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const time = new Date().toLocaleTimeString("id-ID");
    console.log(`[${time}] ${req.method} ${req.path} → ${res.statusCode} (${duration}ms)`);
  });
  next();
});

app.get("/", (req, res) => {
  res.json({
    nama: "Products API",
    versi: "1.0.0",
    status: "aktif",
    endpoints: [
      "GET    /api/products",
      "GET    /api/products/:id",
      "POST   /api/products",
      "PUT    /api/products/:id",
      "DELETE /api/products/:id",
    ],
  });
});

app.use("/api/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Terjadi kesalahan pada server" });
});

app.listen(PORT, () => {
  console.log(`\nProducts API berjalan di http://localhost:${PORT}`);
  console.log("Tekan CTRL+C untuk menghentikan server\n");
});

module.exports = app;
