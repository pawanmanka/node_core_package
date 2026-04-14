let os = require("os");
// os
console.log(os.platform());
console.log(os.type());
console.log(os.release());
// cpu
console.log(os.arch()); // CPU architecture
console.log(os.cpus()); // Info about each CPU core
// memory
console.log(os.totalmem());
console.log(os.freemem());
// Uptime
console.log(os.uptime());
// User Info
console.log(os.userInfo());
// Directories
console.log(os.homedir());
console.log(os.tmpdir());
// Network
console.log(os.networkInterfaces());
// Host Info 
console.log(os.hostname());
// load avg
console.log(os.loadavg());
// os contant
console.log(os.constants);