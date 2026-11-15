import type { IncomingMessage, ServerResponse } from "node:http";
import * as productController from "../controller/product.controller";
import { sendJson } from "../utils/http";

export async function productRoutes(req: IncomingMessage, res: ServerResponse) {
  const url = req.url;
  const method = req.method;

  // GET /products
  if (url === "/products" && method === "GET") {
    await productController.getProducts(res);
    return;
  }

  // GET /products/1
  if (url?.startsWith("/products/") && method === "GET") {
    const id = url.split("/")[2];
    await productController.getProductById(id ?? "", res);
    return;
  }

  sendJson(res, 404, { message: "Product route not found" });
}
