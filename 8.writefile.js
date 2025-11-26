const fs = require("fs");
fs.writeFile("output.txt","goodmrng Soham",(err)=>{
if (err) throw err;
console.log("data written successfully");
});