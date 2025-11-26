const express = require("express");
const app = express();

app.get("/resdemo",(req,res)=>{
        res.status(200);
        res.set("Content-Type", "text/html");                
        res.append("Note", "Test Header");  
        res.write("<h1>Hello Soham</h1>");  
        res.end("response object module");
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
});
