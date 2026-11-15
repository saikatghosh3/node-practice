import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

// read json file, if not exists return fallback
export async function readJsonFile(filePath, fallback) {
  try {
    const data = await readFile(filePath, "utf8");
    return JSON.parse(data);
  } catch {
    return fallback;
  }
}

// write data to json file
export async function writeJsonFile(filePath, data) {
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(data, null, 2));
}
