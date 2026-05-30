const db = require("../db/database");

const getAllProducts = (req, res) => {
  const { category, search } = req.query;
  const products = db.findAll({ category, search });

  res.json({
    success: true,
    total: products.length,
    data: products,
  });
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

module.exports = { getAllProducts, createProduct, updateProduct, deleteProduct };
