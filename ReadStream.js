const fs = require("fs");
const { Transform } = require('stream');
const filePathName = "BigFile.txt";

// read small files
// fs.readFile(filePathName, 'utf8', (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });

// READ FILE IN CHUNKS
// const stream = fs.createReadStream(filePathName, {
//     encoding: 'utf8',
//     highWaterMark: 64 * 1024 // 64KB
// });

// stream.on('data', (chunk) => {
//     console.log('Chunk:', chunk);
// });

// stream.on('end', () => {
//     console.log('Finished reading');
// });

// stream.on('error', (err) => {
//     console.error(err);
// });

// read and write file
// const readStream = fs.createReadStream(filePathName);
// const writeStream = fs.createWriteStream('copyBigFile.txt');
// readStream.pipe(writeStream);

// Transform string
const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});

fs.createReadStream(filePathName)
  .pipe(transformStream)
  .pipe(fs.createWriteStream('outputBigFile.txt'));