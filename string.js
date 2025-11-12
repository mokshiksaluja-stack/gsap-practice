var inipath=`M 10 200 Q 500 200 980 200`
var finpath=`M 10 200 Q 500 200 980 200`

let s=document.querySelector("#string");

s.addEventListener("mousemove",function(event){
    let path =`M 10 200 Q 500 ${event.y} 980 200`
    
    gsap.to("svg path",{
        attr:{d:path},
        duration:0.6,
        ease:"power3.out"
    })

})
s.addEventListener("mouseleave",function(){
    gsap.to("svg path",{
        attr:{d:finpath},
        ease:"elastic.out",
        duration: 1.5
    })
})
