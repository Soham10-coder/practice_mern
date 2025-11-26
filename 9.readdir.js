const fs = require("fs");
fs.readdir("D:\\APL 2\\all_programs",(err,files)=>{
if (err) throw err;
console.log("files in dir are");
console.log(files);
});