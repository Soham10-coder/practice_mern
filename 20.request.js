const express = require("express");
const app = express();

app.get("/reqdemo",(req,res)=>{
    console.log("URL:",req.url);
     console.log("method:",req.method);
      console.log("path:",req.path);
       console.log("query:",req.query);
        console.log("headers:",req.headers);

        res.send("request object module");
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
});