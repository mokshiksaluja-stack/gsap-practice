gsap.from(".pa .box",{
    scale:1.4,
    rotate:360,
    duration:2,
    delay:1
})

// scroll triger jese abhi tak agar hum uper wala kar rage hai to first page wala to dikh rahahai
//par hame patahe nahi ki next page par bhi animation hogi is lie scroll triger use karenge taki 
// jese he ham scroll kare to tabhi hamari animation trigger ho jae


gsap.from(".pb .box",{
    scale:0,
    rotate:360,
    duration:2,
    
    scrollTrigger:{
        trigger:".pb .box",
        scroller:"body",
        markers:true,
        start:"top 50%"
        
    }
})

gsap.from(".pb h1",{
    x:1500,
    opacity:0,
    scale:2,
    scrollTrigger:{
        trigger:".pb h1",
        scroller:"body",
        // markers:true,
        start:"bottom 40%"
    }
})
gsap.from(".pb h2",{
    x:-1500,
    opacity:0,
    scale:2,
    duration:1,
    scrollTrigger:{
        trigger:".pb h1",
        scroller:"body",
        markers:true,
        start:"top 60%",
        end:"top 40%",
        scrub:3 // basicall scrub is to give smoothness and we want ki 
    }
})