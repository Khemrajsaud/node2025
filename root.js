const http = require("http");
const userForm = require("./userForm");
const userSubmitData = require('./userDatasubmit')


http.createServer((req,res)=>{
    res.writeHead(200,{"Content-type":"text/html"})
  
    if(req.url=="/"){
      userForm(req,res)
    } else if(req.url == "/submit"){
       userSubmitData(req,res)
    }
    res.end()

}).listen(3200);