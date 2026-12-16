// const http = require("http")
// let server = http.createServer((req, res)=>{
    // console.log("hello i am server");
    // res.end("Hello from Node.js Server");
    // console.log(req.url);
    // console.log(req.method);
    // console.log(req.headers);
    // res.end("Request Received !!")
    // res.statusCode = 200
    // res.setHeader("Content-Type", "text/plain")
    // res.end("NODE JS")
    // if(req.url === "/"){
    //     res.end("Home Page")
    // } else if(req.url === '/about'){
    //     res.end("About page")
    // } else if(req.url === '/contact'){
    //     res.end("Contact Page")
    // } else {
    //     res.statusCode = 404;
    //     res.end("Page Not Found");
    // }
//     if(req.url === '/student' && req.method==="GET"){
//         res.end("Getting Student Data");
//     } else if(req.url==='/student' && req.method==="POST"){
//         res.end("Creating Student")
//     } else {
//         res.statusCode = 404;
//          res.end("Page Not Found");
//     }
// });

// server.listen(3000, ()=>{
//     console.log("server is running on port 3000")
// });


// server.listen(3000);