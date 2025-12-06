const express = require("express");
const app = express();
require("dotenv").config();
const port = process.env.PORT;

// routes ===> GET,POST,PUT,DELETE
app.get("/home",(req,res)=>{
    // res.send("Welcome to the app");
    res.json({app:"MERN Stack", msg:"Welcome to the App"});
});

app.listen(port, ()=>{
    console.log(`Server started at PORT:${port}.`);
});