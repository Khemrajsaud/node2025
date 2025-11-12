const http = require('http');

const userData = [
    {
        name : "khemraj",
        age: 21,
        email: "khemrajsaud65@gmail.com"
    },
    {
        name : "ram",
        age: 21,
        email: "khemrajsaud65@gmail.com"
    },
    {
        name : "shaym",
        age: 21,
        email: "khemrajsaud65@gmail.com"
    },
    {
        name : "hari",
        age: 21,
        email: "khemrajsaud65@gmail.com"
    },
]

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'application/json')
    res.write(JSON.stringify(userData));
   res.end();
}).listen(5400);