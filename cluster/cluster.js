/**
 *  The cluster module allows you to:
 *  Create multiple worker processes
 *  Each worker runs your app on a different CPU core
 *  All workers share the same port
 * 
 */
const cluster = require("cluster");
const http    = require("http");
const os      = require("os");
const numCpus = os.cpus().length;
// Master
cluster.on('message', (worker, message) => {
    console.log(message);
});
// console.log("Cluster Object : ",cluster);
if(cluster.isPrimary){
    console.log(`Master ${process.pid} is running`);
    console.log(`Number of cpus : ${numCpus}`);
    // fork workers
    for(let i =0; i<numCpus; i++){
        cluster.fork();
    }

    // if workers die, restart id
    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died`);
        console.log('Starting a new worker...');
        cluster.fork();
    });
} else {
    // Workers share same port
    http.createServer((req, res) => {
        res.writeHead(200);
        res.end(`Handled by worker ${process.pid}\n`);
        process.send({ msg: "hello", pid:process.pid });
    }).listen(3000);

    console.log(`Worker ${process.pid} started`);
}

