import express from 'express'
import logger from './middleware/logger.js'
import errorHandler from './middleware/errorHandler.js'
import notesRoutes from './routes/noteRoutes.js'

const app = express()

// Application-level middleware
app.use(express.json())
app.use(logger)

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the Notes API')
})

// Notes Routes
app.use('/notes', notesRoutes)

// Handle Invalid URL
app.use((req, res, next) => {
    const error = new Error("Route not found")
    error.status = 404
    next(error)
})

// Error Handling Middleware (sabse last)
app.use(errorHandler)

app.listen(3001, () => {
    console.log("Server is running at: http://localhost:3001")
})