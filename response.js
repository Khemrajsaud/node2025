const http = require('http');

const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type", "text/html");
    res.write("<h1>hello khemraj</h1>")

    res.end("this is https reauests")

}).listen(5100);