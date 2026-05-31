const validateProduct = (req, res, next) => {
  const { name, price, stock, category } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim() === "") {
    errors.push("name wajib diisi");
  } else if (name.trim().length > 100) {
    errors.push("name maksimal 100 karakter");
  }

  if (price === undefined || price === null) {
    errors.push("price wajib diisi");
  } else if (!Number.isInteger(Number(price)) || Number(price) < 0) {
    errors.push("price harus angka bulat dan tidak boleh negatif");
  }

  if (stock === undefined || stock === null) {
    errors.push("stock wajib diisi");
  } else if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
    errors.push("stock harus angka bulat dan tidak boleh negatif");
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    errors.push("category wajib diisi");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

const validateUpdate = (req, res, next) => {
  const { price, stock } = req.body;
  const errors = [];

  if (price === undefined && stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "Minimal satu field (price atau stock) harus diisi",
    });
  }

  if (price !== undefined) {
    if (!Number.isInteger(Number(price)) || Number(price) < 0) {
      errors.push("price harus angka bulat dan tidak boleh negatif");
    }
  }

  if (stock !== undefined) {
    if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
      errors.push("stock harus angka bulat dan tidak boleh negatif");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  next();
};

module.exports = { validateProduct, validateUpdate };
