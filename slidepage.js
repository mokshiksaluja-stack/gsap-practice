//used backdrop-filter basicly to give that blur in a presized way 
// can also use only blur but this above is n=more good
// timeline fun-1. pause(),play(),reverse()


var menu=document.querySelector(".nav i")
var cross=document.querySelector("#full i")
var tl=gsap.timeline()

tl.to("#full",{
    right:0,
    duration:1
})

tl.from("#full h4",{
    x:150,
    duration:0.6,
    stagger:0.2,
    opacity:0
})

tl.from("#full i",{
    x:150,
    opacity:0,
    duration:0.7
})

tl.pause()

menu.addEventListener("click",function(){
    tl.play(),
    console.log("out")

})

cross.addEventListener("click",function(){
    tl.reverse()
  
})