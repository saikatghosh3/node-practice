import { createServer } from "node:http";
import { productRoutes } from "./route/product.route";
import { sendJson } from "./utils/http";

const PORT = 3000;

const server = createServer(async (req, res) => {
  const url = req.url;
  const method = req.method;

  try {
    // root route
    if (url === "/" && method === "GET") {
      sendJson(res, 200, { message: "This is root route!!" });
      return;
    }

    // product routes
    if (url?.startsWith("/products")) {
      await productRoutes(req, res);
      return;
    }

    sendJson(res, 404, { message: "Route not found" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    sendJson(res, 500, { message });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
