import { Worker } from 'worker_threads';
import { cpus } from 'os';
import { join } from 'path';

const performCalculations = async () => {
    const results = await Promise.all(
        cpus().map((_, i) => new Promise((resolve) => {
            const worker = new Worker(join(import.meta.dirname, 'worker.js'), {
                workerData: 10 + i
            });
            
            worker.on('message', resolve);
            worker.on('error', () => resolve({ status: 'error', data: null }));
        }))
    );
    
    console.log(results);
};

await performCalculations();