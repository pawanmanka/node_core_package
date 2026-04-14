const path = require("path");
console.log(path.dirname("/"));


const fullPath = path.join('/user', 'docs', 'file.txt');
console.log(fullPath);

const fullPath1 = path.resolve('file.txt');
console.log(fullPath1);

console.log(path.basename('/user/docs/file.txt'));
console.log(path.extname('file.txt'));