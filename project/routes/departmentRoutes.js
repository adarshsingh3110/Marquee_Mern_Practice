import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
    res.send("All departments")
});
router.get("/:id", (req, res) => {
    res.send(`Department ID: ${req.params.id}`)
});
router.post("/", (req, res) => {res.send("Department added")
    });

export default router;