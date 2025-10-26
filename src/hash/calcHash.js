import { createHash } from 'crypto';
import { createReadStream } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const calculateHash = async () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const filePath = path.join(__dirname, 'files', 'fileToCalculateHashFor.txt');
    const hash = createHash('sha256');
    const fileStream = createReadStream(filePath);
    
    fileStream.on('data', (chunk) => {
        hash.update(chunk);
    });
    
    fileStream.on('end', () => {
        console.log(hash.digest('hex'));
    });
    
    fileStream.on('error', (err) => {
        console.error('Error reading file:', err);
    });
};

await calculateHash();