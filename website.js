// function page1animation(){
//     var tl=gsap.timeline()

// tl.from("nav h1 ,nav h6,nav button",{
//     y:-40,
//     duration :1,
//     delay:0.2,
//     opacity:0,
//     stagger:0.16
// })

// tl.from(".c1 h1",{
//     x:-500,
//     opacity:0,
//     duration:0.4
// })
// tl.from(".c1 p",{
//     x:-100,
//     opacity:0,
//     duration:0.4
// })
// tl.from(".c1 button",{
//     x:-500,
//     opacity:0,
//     duration:0.4
// })
// gsap.from(".c2 img",{
//     opacity:0,
//     x:500,
//     duration:0.6,
//     delay:2.19
// })

// tl.from(".bottom img",{
//     opacity:0,
//     y:30,
//     stagger:0.1
// })


// }

// page1animation()



// var tl2=gsap.timeline({
//     scrollTrigger:{
//         trigger:".section2",
//         scroller:"body",
//         markers:true,
//         start:"top 30%",
//         end:"top 80%",
//         scrub:4
//     }
// })

// tl2.from(".services h3",{
//     x:-100,
//     opacity:0,
//     duration:0.5,
//     scale:2
// })

// tl2.from(".elem.left",{
//     x:-100,
//     y:-100,
//     opacity:0,
//     duration:3
// },"ana")

// tl2.from(".elem-black.right",{
//     x:100,
//     y:-100,
//     opacity:0,
//     duration:3
// },"ana")

// tl2.from(".elem.line2.left",{
//     x:-200,
//     y:-200,
//     opacity:0,
//     duration:3
// },"ana2")

// tl2.from(".elem-black.line2.right",{
//     x:200,
//     y:-200,
//     opacity:0,
//     duration:3
// },"ana2")

function page1animation(){
    var tl = gsap.timeline();

    tl.from("nav h1, nav h6, nav button", {
        y: -40,
        duration: 1,
        delay: 0.2,
        opacity: 0,
        stagger: 0.16
    });

    tl.from(".c1 h1", {
        x: -100,
        opacity: 0,
        duration: 0.6
    })
    .from(".c1 p", {
        x: -80,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")
    .from(".c1 button", {
        x: -100,
        opacity: 0,
        duration: 0.6
    }, "-=0.3");

    gsap.from(".c2 img", {
        opacity: 0,
        x: 150,
        duration: 0.8,
        delay: 1.5
    });

    tl.from(".bottom img", {
        opacity: 0,
        y: 30,
        stagger: 0.15
    });
}

page1animation();


// 🔥 Scroll Animation
var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".section2",
        scroller: "body",
        markers: true,   // remove after testing
        start: "top 70%",  // start when section2 is 70% down viewport
        end: "bottom 40%", // animate until section2 is 40% from bottom
        scrub: 1.5,        // smooth scrubbing
        ease: "power2.out"
    }
});

tl2.from(".services h3", {
    x: -80,
    opacity: 0,
    duration: 0.6,
    scale: 1.2
});

tl2.from(".elem.left", {
    x: -120,
    y: -60,
    opacity: 0,
    duration: 1.2
}, "ana");

tl2.from(".elem-black.right", {
    x: 120,
    y: -60,
    opacity: 0,
    duration: 1.2
}, "ana");

tl2.from(".elem.line2.left", {
    x: -50,
    y: -50,

    opacity: 0,
    duration: 1.2
}, "ana2");

tl2.from(".elem-black.line2.right", {
    x: 50,
    y: 50,
    opacity: 0,
    duration: 1.2
}, "ana2");
