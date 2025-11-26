const fs = require("fs");
fs.writeFileSync("demo.txt","writing through fswrite");
fs.appendFileSync("demo.txt","Welcone");
console.log("read ",fs.readFileSync("demo.txt","utf8"));
console.log(fs.readdirSync("D:/APL 2/all_programs"));
console.log(fs.existsSync("demo.txt"));
fs.renameSync("demo1.txt","demo.txt");