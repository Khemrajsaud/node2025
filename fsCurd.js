const fs = require('fs');

// fs.writeFileSync("file/banana.txt", "this is a fruits")
// fs.unlinkSync("file/banana.txt") delete file this line

//  const data = fs.readFileSync('file/apple.txt',"utf-8");
//  console.log(data);

 fs.appendFileSync('file/apple.txt', "this is banana");
 