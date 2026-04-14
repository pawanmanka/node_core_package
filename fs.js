const fs = require('fs');

// Asynchronous read
fs.readFile('hello.txt', (err, data) => {
  if (err) {
    return console.error(err);
  }
  console.log('Asynchronous read: ' + data.toString());
});

// Synchronous read
const data = fs.readFileSync('hello.txt');
console.log('Synchronous read: ' + data.toString());

fs.writeFile("file.txt", "Hello", (err) => {
    if (err) throw err;
});
fs.appendFile("file.txt", " New Data", (err) => {
    if (err) throw err;
});
// fs.mkdir("myFolder", (err) => {
//     if (err) throw err;
// });
fs.writeFile("myFolder/file.txt", "Hello", (err) => {
    if (err) throw err;
});