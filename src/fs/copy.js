import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const copy = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const sourceDir = path.join(__dirname, 'files');
  const targetDir = path.join(__dirname, 'files_copy');

    if (!fs.existsSync(sourceDir) || fs.existsSync(targetDir)) {
        throw new Error('FS operation failed');
    }

    fs.cpSync(sourceDir, targetDir, { recursive: true });
};

await copy();