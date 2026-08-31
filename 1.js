//step -1 import express js

const express =require("express");

//step -2 create appliction

const app = express();

//step -3 create API/ Route

app.get("/", (req,res)=>{
    res.send({msg: "welcome to express server"})
});

app.get("/home", (req,res)=>{
    res.send({msg: "welcome to home page"})
});

app.get("/data", (req,res)=>{
    res.send({msg: "welcome to data page"})
});

app.get("/about", (req,res)=>{
    res.send({msg: "welcome to about page"})
});

//step -4 listen

app.listen(8080, ()=>{
    console.log("Server started");
});