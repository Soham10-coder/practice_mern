const express = require("express");
const app = express();

app.use(express.json());

app.put('/put',(req,res)=>{
    res.send("this is put or update method");
});
app.listen(3000,()=>{
    console.log("sever running on port 3000");
});