const express = require('express');
const app=express();
const router = express.Router();

router.get('/home',(req,res)=>{

    res.send("Welcome to Home Page");
});

router.get('/about',(req,res)=>{

    res.send("Welcome to about Page");
});

app.use('/api',router);
app.listen(3000,()=>{
    console.log("server running on port 3000");
})