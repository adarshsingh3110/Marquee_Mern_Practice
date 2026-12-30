import express from "express";
const router = express.Router();

router.get("/", (req, res) =>{
    res.send("All teachers");
})
router.get("/:id", (req, res) => {
res.send(`Teacher ID: ${req.params.id}`)
});
router.post("/", (req, res) => {
     res.send("Teacher added")
});

export default router;