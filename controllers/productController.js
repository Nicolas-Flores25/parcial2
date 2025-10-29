
import db from "../db.js";

// GET /products
export const getProducts = (req, res) => {
  const query = "SELECT * FROM products";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error al obtener productos:", err);
      res.status(500).json({ error: "Error al obtener productos" });
    } else {
      res.json(results);
    }
  });
};

// POST /products
export const createProduct = (req, res) => {
  const { name, price, description } = req.body;

  if (!name || !price || !description) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }

  const query = "INSERT INTO products (name, price, description) VALUES (?, ?, ?)";
  db.query(query, [name, price, description], (err, result) => {
    if (err) {
      console.error("Error al guardar producto:", err);
      res.status(500).json({ error: "Error al guardar producto" });
    } else {
      res.status(201).json({
        message: "Producto guardado correctamente",
        product: { id: result.insertId, name, price, description }
      });
    }
  });
};
