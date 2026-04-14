const { Worker } = require("worker_threads");

function runWorker(){
    return new Promise((resolve, reject) => {
        const worker = new Worker('./worker_thread/worker.js');

        worker.on('message', (result) => {
            // console.log('Result from worker:', result);
            resolve(result);
        });

        worker.on('error', reject);

        worker.on('exit', (code) => {
            if (code !== 0) {
                reject(new Error(`Worker stopped with exit code ${code}`));
            }
        });
    });
}

runWorker()  
.then(result => console.log("Final Result:", result))
.catch(err => console.error("Worker Failed:", err));

console.log("Main Thread is free.");

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
});
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});