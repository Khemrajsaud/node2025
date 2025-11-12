const http = require('http');
const fs = require('fs');

http.createServer((req,res)=>{

if(req.url== "/"){
    fs.readFile("html/home.html", "utf-8", (err,data)=>{
        if(err){
            res.writeHead(500,{"content-type":"text/plain"});
            res.write("Internal server error");
            return false;
        }

        res.write(data);
        res.end();
    }) 
}
else if(req.url=='/style.css'){
    fs.readFile("html/style.css", "utf-8", (err,data)=>{
        if(err){
            res.writeHead(500,{"content-type": "text/plain"})
            res.write("css not found")
            return false
        }
        res.end()
    })
}

}).listen(3200);