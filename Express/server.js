// const express = require("express"); //Common js
import express from "express"; //Es module

const app = express(); //express application created

app.get("/", (req, res)=>{
    res.send("Home page");
});
app.get("/about", (req, res)=>{
    res.send("About page");
});

app.post("/student", (req, res)=>{
    res.send("Student page");
})

app.listen(3001, ()=>{
    console.log("server is running at: http://localhost:3001");
})