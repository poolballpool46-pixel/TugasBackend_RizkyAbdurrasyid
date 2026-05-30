const db = require("./database");

const seedData = [
  { name: "Indomie Goreng", price: 3500, stock: 100, category: "Makanan" },
  { name: "Aqua 600ml", price: 4000, stock: 200, category: "Minuman" },
  { name: "Pulpen Pilot", price: 5000, stock: 50, category: "Alat Tulis" },
  { name: "Roti Tawar Sari Roti", price: 15000, stock: 30, category: "Makanan" },
  { name: "Teh Botol Sosro", price: 5000, stock: 120, category: "Minuman" },
  { name: "Buku Tulis Sidu", price: 8000, stock: 75, category: "Alat Tulis" },
  { name: "Chitato Original", price: 12000, stock: 60, category: "Makanan" },
  { name: "Pocari Sweat 500ml", price: 8500, stock: 80, category: "Minuman" },
];

const existing = db.findAll();

if (existing.length === 0) {
  for (const item of seedData) {
    db.create(item);
  }
  console.log(`Berhasil menambahkan ${seedData.length} produk ke database.`);
} else {
  console.log("Database sudah memiliki data, seed dilewati.");
}

process.exit(0);
