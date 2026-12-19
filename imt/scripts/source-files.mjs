import { readdir } from 'node:fs/promises';
import path from 'node:path';

/** Every file under `root`, as full paths. */
export async function listFiles(root) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));
}
