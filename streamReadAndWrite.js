const fs = require('fs');
const { Transform } = require('stream');

const start = process.hrtime.bigint(); // high precision start
const filePathName = "BigFile.txt";
const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});

const readStream = fs.createReadStream(filePathName);
const writeStream = fs.createWriteStream('outputBigFile.txt');

readStream
    .pipe(transformStream)
    .pipe(writeStream);

// ✅ End when writing is fully completed
writeStream.on('finish', () => {
    const end = process.hrtime.bigint();
    const timeMs = Number(end - start) / 1e6;

    console.log(`Total Processing Time: ${timeMs.toFixed(2)} ms`);
});