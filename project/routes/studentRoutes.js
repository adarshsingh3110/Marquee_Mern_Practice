import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("All students");
});


router.get("/:id", (req, res) => {
    res.send(`Student ID: ${req.params.id}`);
});

router.post("/", (req, res) => {
    console.log(req.body);
    res.status(201).json({ message: "Student added", data: req.body });
});

export default router;