const http = require("node:http");

const port = process.env.port || 8000;

/**
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
function handler(req, res) {
  res.setHeader("Content-Type", "text/html");
  res.statusCode = 200;
  res.end("<h1>welcome to my site</h1>");
}

const app = http.createServer(handler);
app.listen(port, () => {
  console.log("Server is now running...");
});
