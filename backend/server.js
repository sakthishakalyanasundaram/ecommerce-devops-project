const express = require("express");
const app = express();

const PORT = 3000;

// Sample product data
const products = [
  { id: 1, name: "Laptop", price: 60000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 }
];

// API endpoint
app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/", (req, res) => {
  res.send("E-commerce Backend Running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});