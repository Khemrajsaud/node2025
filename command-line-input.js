const http = require('http');
const arg = process.argv;
const port = arg[2];

http.createServer((req,res)=>{
    res.write("port change");
    res.end()

}).listen(port);