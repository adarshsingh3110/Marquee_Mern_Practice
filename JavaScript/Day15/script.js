// console.log("start")

// setTimeout(()=>{
//     console.log("First timeout")
// },2000)

// console.log("hello")

// setTimeout(()=>{
//     console.log("Second timeout")
// },0)

// console.log("End")

//Event loop:

//js code-> call stack ->async operation -> browser handles waiting
//->callback ready -> queue -> event loop -> callstack empty-> execute

//microtask queue->  high 
//task queue-> low

// console.log("1")
// setTimeout(()=>{
//     console.log("2")
// },0)

// Promise.resolve().then(()=>{
//     console.log("3")
// })

// console.log("4")

// setTimeout(() => {
//     console.log("5")
// }, 0);
// Promise.resolve().then(()=>{
//     console.log("6")
// })

// console.log("7")

// Promise.resolve().then(()=>{
//     console.log("j")

//     Promise.resolve().then(()=>{
//         console.log("B")
//     })
// })

// Promise.resolve().then(()=>{
//     console.log("c")
// })

// setTimeout(() => {
//     console.log("Start")

//     Promise.resolve().then(()=>{
//         console.log("Promise")
//     })
// }, 0);

// setTimeout(() => {
//     console.log("End")
// }, 0);

//Task q-> T1,T2

//callback
// function dataLao(callback) {
// console.log("Server se data laa raha hoon...");
// setTimeout(() => {
// let data = { id: 1, naam: "Aman" };
// callback(data); // kaam complete hua, ab callback bulao
// }, 2000);
// }
// dataLao((result) => {
// console.log("Data mil gaya:", result);
// });
// Server se data laa raha hoon...
// (2 sec baad) Data mil gaya: { id: 1, naam: 'Aman' }

//CALLBACK HELL:- is a situation where multiple dependent async operations are implemented using deeply nested callbacks,making code difficult to read
// 1.Bread lao 
// 2.Amul Butter lao
// 3.Cheese lao
// 4.Veggies lao 
// 5.Sandwich bnao 
// 6.khalo

// function getBread(callback) {
//     console.log("Bread lene gaya");

//     setTimeout(() => {
//         console.log("Bread mil gyi");
//         callback();
//     }, 2000);
// }

// function getButter(callback) {
//     console.log("Butter lene gaya");

//     setTimeout(() => {
//         console.log("Butter mil gya");
//         callback();
//     }, 2000);
// }

// function getCheese(callback) {
//     console.log("Cheese lene gaya");

//     setTimeout(() => {
//         console.log("Cheese mil gyi");
//         callback();
//     }, 2000);
// }

// function getVeggies(callback) {
//     console.log("Veggies lene gaya");

//     setTimeout(() => {
//         console.log("Veggies mil gyi");
//         callback();
//     }, 2000);
// }

// function makeSandwich(callback) {
//     console.log("Sandwich bana raha hu");

//     setTimeout(() => {
//         console.log("Sandwich ban gya");
//         callback();
//     }, 2000);
// }

// function eat() {
//     console.log("Sandwich kha liya 😋");
// }
// getBread(() => {
//     getButter(() => {
//         getCheese(() => {
//             getVeggies(() => {
//                 makeSandwich(() => {
//                     eat();
//                 });
//             });
//         });
//     });
// });

//disadvantages:-
//1.Readability
//2.Maintainence
//3.Error handling complicated
//4.control flow difficult

// login(user)=>{
//     getProfile(user.id,(profile)=>{
//         getProduct(order[0].productID(product)=>{
//             getReviews(product.id(reviews)=>{
//                 console.log(reviews)
//             })
//         })
//     })
// }