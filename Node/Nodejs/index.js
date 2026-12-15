// const math = require("./math");

// console.log(math.sum(10,5))

// const os = require("os")
// console.log(os.platform())
// console.log(os.arch())
// console.log(os.cpus())
// console.log(os.hostname())
// console.log(os.homedir())
// console.log(os.uptime())

//path Module
const path = require('path')
// const filePath = "C:\Users\adars\OneDrive\Desktop\MERN\Nodejs/index.js"
// console.log(path.basename(filePath, ".js"))
// console.log(path.dirname(filePath))
// console.log(path.extname(filePath))

const filePath = path.join(
    "folder",
    "images",
    "photo.png"
)
console.log(filePath)

const res = path.resolve(
    "folder",
    "server.js",
)
console.log(res)

console.log(path.isAbsolute("C:\Users\adars\OneDrive\Desktop\MERN\Nodejs"))
