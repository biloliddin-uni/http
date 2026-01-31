const fs = require("fs");
const path = require("path");
const readBody = require("../utils/readBody");

const dataPath = path.join(__dirname, "../data/products.json");

function getProducts() {
  return JSON.parse(fs.readFileSync(dataPath, "utf-8"));
}

function saveProducts(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

module.exports = async (req, res) => {
  const url = req.url;
  const method = req.method;
  let products = getProducts();

  // READ (GET)
  if (url === "/products" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(products));
  }

  // CREATE (POST)
  if (url === "/products" && method === "POST") {
    const body = await readBody(req);
    const newProduct = {
      id: Date.now(),
      ...body
    };
    products.push(newProduct);
    saveProducts(products);

    res.writeHead(201, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(newProduct));
  }

  // UPDATE (PUT)
  if (url.startsWith("/products/") && method === "PUT") {
    const id = Number(url.split("/")[2]);
    const body = await readBody(req);

    products = products.map(p =>
      p.id === id ? { ...p, ...body } : p
    );

    saveProducts(products);
    res.writeHead(200);
    return res.end("Updated");
  }

  // DELETE
  if (url.startsWith("/products/") && method === "DELETE") {
    const id = Number(url.split("/")[2]);
    products = products.filter(p => p.id !== id);
    saveProducts(products);

    res.writeHead(200);
    return res.end("Deleted");
  }

  // NOT FOUND
  res.writeHead(404);
  res.end("Route not found");
};
