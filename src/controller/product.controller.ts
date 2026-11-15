import type { ServerResponse } from "node:http";
import { sendJson } from "../utils/http";
import * as productService from "../service/product.service";

// GET /products
export async function getProducts(res: ServerResponse) {
  const products = await productService.getProducts();
  sendJson(res, 200, products);
}

// GET /products/:id
export async function getProductById(id: string, res: ServerResponse) {
  const product = await productService.getProductById(id);

  if (!product) {
    sendJson(res, 404, { message: "Product not found" });
    return;
  }

  sendJson(res, 200, product);
}
