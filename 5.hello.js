const http = require("http");     // load web module

http.createServer((req, res) => {
    res.write("Hello");           // print Hello in browser
    res.end();
}).listen(3000);                  // server runs on port 3000

console.log("Server running at http://localhost:3000/");
