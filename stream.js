/**
 * 🔹 Types of Streams
        1. Readable
        2. Writable
        3. Duplex
        4. Transform
 */

// 1. Readable Stream

const fs = require('fs');

const readStream = fs.createReadStream('file.txt');

readStream.on('data', chunk => {
  console.log(chunk.toString());
});

// 2. Writable Stream
const writeStream = fs.createWriteStream('file.txt');

writeStream.write('Hello this is updated data. using write stream');
writeStream.end();

fs.createReadStream('file.txt')
  .pipe(fs.createWriteStream('output.txt'));