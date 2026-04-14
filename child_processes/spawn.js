const { spawn } = require('child_process');
const path = require('path');
const filePath = path.resolve(__dirname, '../BigFile.txt');
console.log(filePath);

const child = spawn('cmd', ['/c', 'type', filePath]);

child.stdout.on('data', (data) => {
    console.log(`Data: ${data}`);
});

child.stderr.on('data', (err) => {
    console.error(`Error: ${err}`);
});
