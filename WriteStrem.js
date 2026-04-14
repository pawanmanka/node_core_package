const fs = require("fs");
const filePathName = "BigFile.txt";
const stream = fs.createWriteStream(filePathName);

for (let i = 0; i < 1e7; i++) { // 10 million lines
    const ok = stream.write(`This is line number ${i}\n`);

    // Handle backpressure
    if (!ok) {
        stream.once('drain', () => {});
    }
}

stream.end(() => {
    console.log('File created successfully');
});