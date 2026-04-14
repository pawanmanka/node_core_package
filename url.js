const url = require("url");
const myUrl = new URL('https://example.com:8080/path/admin/search?name=pawan#top');

console.log(myUrl.hostname); // example.com
console.log(myUrl.pathname); // /path
console.log(myUrl.searchParams.get('name')); // pawan