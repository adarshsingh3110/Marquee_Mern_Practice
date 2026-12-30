import express from "express";
import { logger } from "./middleware.js";

const app = express();

app.use(express.json()); // built-in middleware
app.use(logger);         // custom middleware

app.get("/student", (req, res, next) => {
    const error = new Error("Student not found");
    error.status = 404;
    next(error);         // fixed
});

app.post("/course", (req, res) => {
    console.log(req.body);
    res.json({ message: "Course added", data: req.body });
});

app.post("/teachers", (req, res) => {
    console.log(req.body);
    res.send("Teacher data added");
});

app.post("/student", (req, res) => {
    console.log(req.body);
    res.send("Student data");
});

function errorHandler(err, req, res, next) {
    console.log(err.message);
    res.status(err.status || 500).json({
        message: err.message,
        success: false
    });
}

app.use(errorHandler);   

app.listen(3001, () => {
    console.log("server is running at: http://localhost:3001");
});