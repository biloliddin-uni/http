const http = require("http");
const productsRoute = require("./routes/products");

const server = http.createServer((req, res) => {
  if (req.url.startsWith("/products")) {
    return productsRoute(req, res);
  }

  res.writeHead(200);
  res.end("Server ishlayapti");
});

server.listen(3000, () => {
  console.log("Server 3000-portda ishlayapti");
});
