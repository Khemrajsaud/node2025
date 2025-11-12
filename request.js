const http = require('http')

const server = http.createServer((req,res)=>{
    console.log(req.method);
    if(req.url == "/"){
        res.write("homepage");

    }else if(req.url == "/login"){
        res.write("login page");
    }else{
        res.write("other page");
    }
    
// res.write("<h1>home page </h1>")
    res.end();

}).listen(4500);