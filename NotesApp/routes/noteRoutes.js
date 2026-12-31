import express from 'express'
import validateNote from '../middleware/validateNote.js'

const router = express.Router()

let notes = [
    { id: 1, title: "GTA V", content: "Want to play game", category: "gaming" },
    { id: 2, title: "Express JS", content: "Revise middleware and routing", category: "study" },
    { id: 3, title: "Gym", content: "Go to the gym at 6 AM", category: "fitness" },
    { id: 4, title: "Shopping", content: "Buy milk and fruits", category: "personal" },
    { id: 5, title: "MERN Project", content: "Complete the Notes App", category: "work" }
]
let nextId = 6

// id se note dhoondne wala middleware
function findNote(req, res, next) {
    req.note = notes.find(note => note.id === Number(req.params.id))

    if (!req.note) {
        const error = new Error("Note not found")
        error.status = 404
        return next(error)
    }

    next()
}

// GET all (?category=study optional)
router.get('/', (req, res) => {
    const { category } = req.query
    let result = notes

    if (category) {
        result = notes.filter(note => note.category === category)
    }

    res.json({ success: true, count: result.length, data: result })
})

// GET one
router.get('/:id', findNote, (req, res) => {
    res.json({ 
        success: true,
         data: req.note 
        })
})

// POST
router.post('/', validateNote, (req, res) => {
    const { title, content, category = "general" } = req.body
    const note = {
         id: nextId++,
          title, content, category
         }
    notes.push(note)

    res.status(201).json({ success: true, data: note })
})

// PUT
router.put('/:id', validateNote, (req, res, next) => {
    const note = notes.find(note => note.id === Number(req.params.id))

    if (!note) {
        const error = new Error("Note not found")
        error.status = 404
        return next(error)
    }

    note.title = req.body.title
    note.content = req.body.content
    note.category = req.body.category || note.category

    res.json({ success: true, data: note })
})

// DELETE
router.delete('/:id', findNote, (req, res) => {
    notes = notes.filter(note => note.id !== req.note.id)

    res.json({ success: true, message: `Deleted id ${req.note.id}` })
})

export default router