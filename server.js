const http = require('http');

http.createServer((req,res)=>{
    res.write("<h1>this is server </h1>")
    res.end()
}

).listen(4000);



http.createServer((req,res)=>{
    res.write("new server create here");
    res.end();
}).listen(5000);