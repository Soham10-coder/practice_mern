const fs = require("fs");
const writeStream = fs.createWriteStream("demo.txt");

writeStream.write("Hello Soham\n");
writeStream.write("Welcome to the world of NodeJS\n");
writeStream.end();