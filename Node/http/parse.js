// data: req data received in chunk
// end: complete received
// error: 

const http = require("http")

const server = http.createServer((req, res)=>{
    if(req.method=="POST" && req.url==="/students"){
        let body = ""

        //1st step : Receive request data
        req.on("data",(chunk)=>{
            console.log("Received data:", chunk.toString());
            body += chunk.toString()
        })
        //2nd step  process complete req body
        req.on("end", ()=>{
            try{
                const student = JSON.parse(body);
                console.log("Student data:", student);
                res.writeHead(201,{
                "Content-Type": "application/json"
                })
                res.end(JSON.stringify({
                    success:true,
                    message: "Student created successfully",
                    data:student
                }))
            } catch(err){
                res.writeHead(400, {
                    "Content-Type" : "application/json"
                })
                res.end(JSON.stringify({
                    success:false,
                    message:"Invalid Data"
                }))
            }
        })
        req.on("error",(error)=>{
            console.log(error)
        })
    }
})
server.listen(3001, ()=>{
    console.log("server running on port 3001");
})