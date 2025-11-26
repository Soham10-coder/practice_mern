const net = require("net");

// 1. Create Server
const server = net.createServer();

// 2. Start Listening
server.listen(5000, () => {
    console.log("Server Running on 5000");
});

// 3. On Client Connection
server.on("connection", () => {
    console.log("Client Connected");
});

// 4. On Error
server.on("error", (err) => {
    console.log("Error:", err);
});

// 5. Close Server (after 3 seconds)
setTimeout(() => {
    server.close(() => console.log("Server Closed"));
}, 3000);
