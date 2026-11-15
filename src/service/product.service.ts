import path from "node:path";
import { createId } from "../utils/id";
import { readJsonFile, writeJsonFile } from "../utils/jsonFile";

const DATA_FILE = path.join(process.cwd(), "src", "database", "db.json");

// GET all products
export async function getProducts() {
  return await readJsonFile(DATA_FILE, []);
}

// GET single product by id
export async function getProductById(id) {
  const products = await getProducts();
  const product = products.find((p) => p.id === Number(id));
  return product || null;
}
