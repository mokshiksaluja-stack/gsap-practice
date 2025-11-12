var nl = gsap.timeline()

nl.from("h2",{
    opacity:0,
    y:-30,
    duration :1,

})

nl.from("h4",{
    opacity:0,
    y:-30,
    duration :1,
    stagger:0.2
    
})

nl.from("h1",{
    opacity:0,
    y:-10,
    scale:1.5,
})