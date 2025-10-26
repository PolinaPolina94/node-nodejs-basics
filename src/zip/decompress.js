import { createReadStream, createWriteStream } from 'fs';
import { createGunzip } from 'zlib';
import path from 'path';
import { fileURLToPath } from 'url';

const decompress = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  
  const source = path.join(__dirname, 'files', 'archive.gz');
  const destination = path.join(__dirname, 'files', 'fileToCompress.txt');
    
    createReadStream(source)
        .pipe(createGunzip())
        .pipe(createWriteStream(destination));
};

await decompress();