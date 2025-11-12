const http = require('http');
const fs = require('fs');
const queryString = require('querystring');


http.createServer((req,res)=>{
    fs.readFile('html/form.html',"utf-8", (err,data)=>{
        if(err){
            res.writeHead(500, {'content-type': "text/plain"})
            res.end('internal server error');
            return;
        } 
    
        res.writeHead(200, {'content-type': "text/html"})
        if(req.url=="/"){
            res.write(data);
        }else if(req.url=="/submit"){

            let dataBody = [];
            req.on('data', (chunk)=>{
                dataBody.push(chunk);
            })

            req.on('end',()=>{
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = queryString.parse(rawData);
                let dataString = "My name is " +readableData.name+ "and my email is " +readableData.email;
                // console.log(dataString);
                fs.writeFileSync("text/" +readableData.name+ ".txt",dataString);
                console.log("file created");
                
                
           
            
              
                
            })
            res.write("<h1>data submited</>")
        }
        res.end()
    
    })
}).listen(3200);





// const http = require('http');

// http.createServer((req,res)=>{
//     res.writeHead(200, {"content-type": "text/html"})
//     if(req.url=="/"){
//          res.write(`
        
//         <form action="/submit" method="post">
//         <input type= "text" placeholder="enter name" name="name"/>
//              <input type= "text" placeholder="enter email" name="email"/>
//              <button>submit</button>
//         </form?
//         `)

//     }
//     else if (req.url=="/submit"){
//         res.write("<h1>file submited</h1>")
//     }
   
//         res.end();

// }).listen(3200);