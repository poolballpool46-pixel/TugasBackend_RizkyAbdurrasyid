# Products API

REST API sederhana untuk manajemen produk menggunakan **Node.js + Express.js**.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: JSON file (tanpa dependensi native)
- **Pattern**: MVC (Model-View-Controller)

## Struktur Folder

```
products-api/
├── src/
│   ├── controllers/
│   │   └── productController.js   # Logic tiap endpoint
│   ├── db/
│   │   ├── database.js            # Database layer (JSON)
│   │   ├── products.json          # File penyimpanan data
│   │   └── seed.js                # Script isi data awal
│   ├── middleware/
│   │   └── validate.js            # Validasi input request
│   └── routes/
│       └── productRoutes.js       # Definisi route
├── app.js                         # Entry point
└── package.json
```

## Cara Menjalankan

### 1. Clone & Install

```bash
git clone <repo-url>
cd products-api
npm install
```

### 2. (Opsional) Isi Data Awal

```bash
npm run seed
```

### 3. Jalankan Server

```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

Server berjalan di: `http://localhost:3000`

---

## Endpoints

### GET /api/products
Menampilkan semua produk.

**Query params (opsional):**
- `category` — filter berdasarkan kategori
- `search` — cari berdasarkan nama produk

```bash
# Semua produk
GET /api/products

# Filter kategori
GET /api/products?category=Makanan

# Cari produk
GET /api/products?search=aqua
```

**Response:**
```json
{
  "success": true,
  "total": 8,
  "data": [
    {
      "id": 1,
      "name": "Indomie Goreng",
      "price": 3500,
      "stock": 100,
      "category": "Makanan",
      "created_at": "30/5/2026, 10.31.12",
      "updated_at": "30/5/2026, 10.31.12"
    }
  ]
}
```

---

### POST /api/products
Menambah produk baru.

**Body (JSON):**
```json
{
  "name": "Indomie Goreng",
  "price": 3500,
  "stock": 100,
  "category": "Makanan"
}
```

**Response `201 Created`:**
```json
{
  "success": true,
  "message": "Produk berhasil ditambahkan",
  "data": { "id": 1, "name": "Indomie Goreng", ... }
}
```

---

### PUT /api/products/:id
Mengupdate harga dan/atau stok produk berdasarkan ID.

**Body (JSON) — minimal satu field:**
```json
{
  "price": 4000,
  "stock": 80
}
```

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil diupdate",
  "data": { "id": 1, "price": 4000, "stock": 80, ... }
}
```

---

### DELETE /api/products/:id
Menghapus produk berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Produk \"Indomie Goreng\" berhasil dihapus",
  "data": { ... }
}
```

---

## Validasi & Error Handling

| Kasus | HTTP Status |
|---|---|
| Data tidak valid | `400 Bad Request` |
| ID tidak ditemukan | `404 Not Found` |
| Route tidak ada | `404 Not Found` |
| Server error | `500 Internal Server Error` |

---

## Contoh Penggunaan dengan cURL

```bash
# Tambah produk
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Aqua 600ml","price":4000,"stock":200,"category":"Minuman"}'

# Update stok
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"stock": 150}'

# Hapus produk
curl -X DELETE http://localhost:3000/api/products/1
```
