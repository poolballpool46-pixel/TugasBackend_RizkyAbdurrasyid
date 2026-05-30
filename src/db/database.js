const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "products.json");

const DEFAULT_DB = {
  products: [],
  meta: { lastId: 0 },
};

function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2));
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function now() {
  return new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
}

const db = {
  findAll(filters = {}) {
    const { data } = this._load();
    let rows = [...data.products];

    if (filters.category) {
      rows = rows.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.search) {
      const keyword = filters.search.toLowerCase();
      rows = rows.filter((p) => p.name.toLowerCase().includes(keyword));
    }

    return rows;
  },

  findById(id) {
    const { data } = this._load();
    return data.products.find((p) => p.id === Number(id)) || null;
  },

  create(payload) {
    const { data, save } = this._load();
    data.meta.lastId += 1;

    const newProduct = {
      id: data.meta.lastId,
      name: payload.name.trim(),
      price: Number(payload.price),
      stock: Number(payload.stock),
      category: payload.category.trim(),
      created_at: now(),
      updated_at: now(),
    };

    data.products.push(newProduct);
    save(data);
    return newProduct;
  },

  update(id, fields) {
    const { data, save } = this._load();
    const index = data.products.findIndex((p) => p.id === Number(id));

    if (index === -1) return null;

    if (fields.price !== undefined) data.products[index].price = Number(fields.price);
    if (fields.stock !== undefined) data.products[index].stock = Number(fields.stock);
    data.products[index].updated_at = now();

    save(data);
    return data.products[index];
  },

  delete(id) {
    const { data, save } = this._load();
    const index = data.products.findIndex((p) => p.id === Number(id));

    if (index === -1) return null;

    const [deleted] = data.products.splice(index, 1);
    save(data);
    return deleted;
  },

  _load() {
    const data = loadDB();
    return { data, save: saveDB };
  },
};

module.exports = db;
