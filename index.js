// index.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, title: "iPhone", price: 70000 },
  { id: 2, title: "Perfume", price: 2000 },
  { id: 3, title: "Laptop", price: 50000 },
];

// app.get("/", (req, res) => {
//   res.json({ message: "hello" });
// });


// GET all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET product by ID
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
