const path = require("path");

// 1. basename → returns file name
console.log(path.basename("D:\APL 2\all_programs\output.txt")); // file.txt

// 2. dirname → returns folder name
console.log(path.dirname("D:\APL 2\all_programs\output.txt"));  // D:/test

// 3. extname → returns file extension
console.log(path.extname("output.txt"));          // .txt

// 4. join → joins multiple folders safely
console.log(path.join("folder1", "folder2"));   // folder1/folder2

// 5. resolve → gives absolute path
console.log(path.resolve("4.mui.js"));         // D:/..../myfile.js
