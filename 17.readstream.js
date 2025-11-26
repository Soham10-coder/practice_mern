const fs = require("fs");
 
const readStream = fs.createReadStream("demo.txt","utf8");
readStream.on("data",(chunk)=>{
    console.log(chunk);
});

readStream.on("end",()=>{
    console.log("file reading completed");
});