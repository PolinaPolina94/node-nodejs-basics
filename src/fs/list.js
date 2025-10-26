import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const list = async () => {  
  
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const filesDir = path.join(__dirname, 'files');
    
    if (!fs.existsSync(filesDir)) {
        throw new Error('FS operation failed');
    }

    const files = fs.readdirSync(filesDir);
    console.log(files);
};

await list();