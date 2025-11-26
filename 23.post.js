const express = require("express");
const app = express();

app.use(express.json());

app.post('/postdata',(req,res)=>{
    res.send("this is post method");
});
app.listen(3000,()=>{
    console.log("sever running on port 3000");
});