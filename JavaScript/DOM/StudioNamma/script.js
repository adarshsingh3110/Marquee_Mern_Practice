const menuBtn = document.querySelector("#menuBtn")
const fixedMenu = document.querySelector(".fixed-menu")

menuBtn.addEventListener("click",()=>{
  const isOpen = fixedMenu.style.top === "0%"
  fixedMenu.style.top = isOpen?"-110%":"0%"
})


const box = document.querySelector(".cursor-box")
const pointer = document.querySelector(".pointer")

document.querySelector(".hero").addEventListener("mousemove",(e)=>{
  box.style.left = e.clientX + "px"
  box.style.top = e.clientY + "px"
  box.style.transition = "linear 0.3s"
  box.style.visibility = "visible"
//   pointer.style.visibility = "hidden"
})

document.querySelector(".hero").addEventListener("mouseleave",(e)=>{
    pointer.style.visibility = "visible"
})

document.querySelector(".hero").addEventListener("mouseleave",(e)=>{
  box.style.visibility = "hidden"
//   pointer.style.visibility = "visible"
  // pointer.style.left = e.clientX + "px"
  // pointer.style.top = e.clientY + "px"
})


window.addEventListener("mousemove",(e)=>{
  pointer.style.left = e.clientX + "px"
  pointer.style.top = e.clientY + "px"
  pointer.style.transition = "linear 0.1s"
  pointer.style.transform = "translate(-50%, 50%)"

})
document.querySelector(".videoshell").addEventListener("mouseleave",()=>{
    pointer.style.visibility = "visible"
})