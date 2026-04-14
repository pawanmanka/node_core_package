const http = require("http");
const httpServer =  http.createServer((req,res)=>{
    const data = {
        name: "Pawan",
        role: "Developer"
    };

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(data));
});
httpServer.listen(3000,()=>{
    console.log("running on http://localhost:3000");
})

