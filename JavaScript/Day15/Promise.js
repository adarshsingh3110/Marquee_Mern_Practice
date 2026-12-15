// Producing code:- Actual kaam jo kr rha hai

// setTimeout(() => {
//     //Data received
// }, 2000)

//consuming code: jo result ka wait kre

// .then(()=>{
//     console.log(data)
// })

//Promise ek object hai jo future me avilable hone wale async operations ke result ko represent krta hai
//syntax

// ye "executor function" hai — turant chalta hai

//agar result nahi milta hai-> pending state
//initially promise ki state pending hota 
//phir uske baad fullfilled ya reject state hoti hai

// const promise = new Promise((resolve, reject)=>{
//     setTimeout(() => {
//         resolve("Success")
        
//     }, 3000);
// })
// console.log("State:", promise)

// setTimeout(() => {
//     console.log("After 4 sec state:", promise)
// }, 4000);

// const p1 = new Promise((resolve, reject)=>{
//     setTimeout(() => {
//         reject("Failed")
//     }, 2000);
// })

// console.log("state:", p1)
// setTimeout(() => {
//     console.log("After 4 sec state:", p1)
// }, 4000);


// const p3 = new Promise((resolve, reject)=>{
//     resolve("call kr lia")
// })
// p3.then(()=>{
//     console.log("kuch bhi...")
// })

// function getData(){
//     return new Promise((resolve)=>{
//         setTimeout(() => {
//             console.log("we found data")
//         }, 3000);
//     })
// }
// getData().then((data)=>{
//     console.log(data)
// })

//Promise chaining
const p4 = Promise.resolve("Hello")

p4
.then((data)=>{
    console.log(data)
    return "How are you?" //new promise return karega
})
.then((data)=>{
    console.log(data)
    return "I am fine" // return new promise
})
.then((data)=>{
    console.log(data)
})



