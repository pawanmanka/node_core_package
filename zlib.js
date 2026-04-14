const zlib = require('zlib');

zlib.gzip('Hello World', (err, buffer) => {
  console.log(buffer);
});