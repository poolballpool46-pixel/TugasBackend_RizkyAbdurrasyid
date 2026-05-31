const db = require("../db/database");

const getAllProducts = (req, res) => {
  const { category, search, sort, order } = req.query;
  let products = db.findAll({ category, search });

  if (sort) {
    const validSort = ["id", "name", "price", "stock", "category"];
    const validOrder = ["asc", "desc"];
    const sortBy = validSort.includes(sort) ? sort : "id";
    const sortOrder = validOrder.includes(order) ? order : "asc";

    products.sort((a, b) => {
      if (typeof a[sortBy] === "string") {
        return sortOrder === "asc"
          ? a[sortBy].localeCompare(b[sortBy])
          : b[sortBy].localeCompare(a[sortBy]);
      }
      return sortOrder === "asc" ? a[sortBy] - b[sortBy] : b[sortBy] - a[sortBy];
    });
  }

  res.json({
    success: true,
    total: products.length,
    data: products,
  });
};

const getProductById = (req, res) => {
  const { id } = req.params;
  const product = db.findById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`,
    });
  }

  res.json({ success: true, data: product });
};

const createProduct = (req, res) => {
  const { name, price, stock, category } = req.body;
  const newProduct = db.create({ name, price, stock, category });

  res.status(201).json({
    success: true,
    message: "Produk berhasil ditambahkan",
    data: newProduct,
  });
};

const updateProduct = (req, res) => {
  const { id } = req.params;

  const existing = db.findById(id);
  if (!existing) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`,
    });
  }

  const { price, stock } = req.body;
  const updated = db.update(id, { price, stock });

  res.json({
    success: true,
    message: "Produk berhasil diupdate",
    data: updated,
  });
};

const deleteProduct = (req, res) => {
  const { id } = req.params;

  const deleted = db.delete(id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`,
    });
  }

  res.json({
    success: true,
    message: `Produk "${deleted.name}" berhasil dihapus`,
    data: deleted,
  });
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
