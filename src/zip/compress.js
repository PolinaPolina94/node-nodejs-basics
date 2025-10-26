import { createReadStream, createWriteStream } from 'fs';
import { createGzip } from 'zlib';
import path from 'path';
import { fileURLToPath } from 'url';

const compress = async () => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  
  const source = path.join(__dirname, 'files', 'fileToCompress.txt');
  const destination = path.join(__dirname, 'files', 'archive.gz');
    
    createReadStream(source)
        .pipe(createGzip())
        .pipe(createWriteStream(destination));
};

await compress();