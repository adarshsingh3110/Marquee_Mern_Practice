const http = require("http")

//middleware
function logger(req, res, next){
    // console.log("Request Received")
    // console.log("Method:", req.method)
    // console.log("URL:", req.url)
    // next()
    console.log("1. Logger Middleware run hogya")
    next()
}

function authentication(req, res, next){
    console.log("2.Authentication hogya");
    next()
}
function validation(req, res, next){
    console.log("3.Validation hogya");
    next()
}

const server = http.createServer((req, res)=>{
    logger(req, res, ()=>{
        authentication(req, res,()=>{
            validation(req, res,()=>{
                 res.end("Hello from NODE JS");
            })
        })
       
    })
})

server.listen(3001, ()=>{
    console.log("Server is running on port 3001")
})