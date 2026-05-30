const express = require("express");
const productRoutes = require("./src/routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "Products API is running",
    version: "1.0.0",
    endpoints: {
      "GET    /api/products": "Ambil semua produk",
      "POST   /api/products": "Tambah produk baru",
      "PUT    /api/products/:id": "Update harga/stok produk",
      "DELETE /api/products/:id": "Hapus produk",
    },
  });
});

app.use("/api/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

module.exports = app;
