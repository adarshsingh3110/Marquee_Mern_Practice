function logger(req, res, next){
    console.log("Request received")
    console.log(req.url)
    console.log(req.method)
    next()
}
export default logger