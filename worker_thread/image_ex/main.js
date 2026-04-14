const { Worker } = require('worker_threads');
const path = require('path');

const worker = new Worker(path.join(__dirname, 'imageWorker.js'), {
    workerData: {
        input: path.join('temple-gate.jpg'),
        output: path.join(__dirname, 'temple-gate-output.jpg')
    }
});

console.log("Main thread is free...");

worker.on('message', (msg) => {
    console.log('Worker result:', msg);
});

worker.on('error', (err) => {
    console.error('Worker error:', err);
});

worker.on('exit', (code) => {
    if (code !== 0) {
        console.error(`Worker stopped with exit code ${code}`);
    } else {
        console.log('Worker finished successfully');
    }
});