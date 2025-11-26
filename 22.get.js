const express = require ("express");
const app = express();

app.get("/getdata",(req,res)=>{

    res.send("this is get method");

});
app.listen(3000,()=>{
    console.log("server running on port 3000");
});