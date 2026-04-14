const util = require("util");
const obj = { name: "Pawan", nested: { age: 30 } };

console.log(util.inspect(obj, { depth: null, colors: true }));