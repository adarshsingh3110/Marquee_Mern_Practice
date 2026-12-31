function validateNote(req, res, next){
    // const title = req.body.title
    const { title, content } = req.body
    if(!title || !title.trim()){
        const error = new Error("Title is required")
        error.statusCode = 400
        return next(error)
    }
    if(!content || !content.trim()){
        const error = new Error("Content is required")
        error.statusCode = 400
        return next(error)
    }
    next()
}

export default validateNote