import express from "express";
const router = express.Router();

router.get("/", (req, res) =>{
    res.send("All courses")
});
router.get("/:id", (req, res) => {
    res.send(`Course ID: ${req.params.id}`)
});
router.post("/", (req, res) =>{
    res.send("Course added")
}) 

export default router;