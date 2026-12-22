import express from "express"

const app = express()
const PORT = 3001;

app.get("/", (req, res)=>{
    res.send("Welcome to Student Management API")
})

app.get("/students", (req, res)=>{
    const city = req.query.city;

    // res.send("All Students");
    res.json({
        city:"patna"
    })
})

app.get("/students/:id", (req, res)=>{
    res.send(`Student ID: ${req.params.id}`);
})

app.get("/teachers/:id", (req, res)=>{
    res.send(`Teachers ID: ${req.params.id}`);
})

app.get("/courses/:id", (req, res)=>{
    res.send(`Courses ID: ${req.params.id}`);
})

app.listen(PORT, ()=>{
    console.log(`Server is running at- http://localhost:${PORT}`)
})