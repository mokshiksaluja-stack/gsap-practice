gsap.to(".fbox",{//from matlab us position se initial position par ana
    x:800,
    duration:2,
    delay:1,
    rotate:360,
    backgroundColor:"blue",
    borderRadius:"50%"
    

})
// use case of stagger repeat and yoyo
gsap.to("h1",{
    color:"red",
    opacity:0.77,
    x:40,
    y:30,
    stagger:0.3,
    // use of stagger is jese ek he type ke bohot eleemets hai to sabpai ek ek karke same property lagana
    // if we put -1 then it will work in reverse
    repeat:2, // teen baar chalega & -1 pai infinite chalega
    yoyo:true //basically wapic bhi aaega jane ke baad animation mai he
}) 

//  uze case of time line

// agar hame bohot elements de rakh hai  or haam chahate hai ki jese he pehele ki animation khata ho tabhi alga trigger ho to ham timline ka use karte hai

var tm =gsap.timeline()

tm.to(".box1",{
    x:1300,
    duration:2
})
tm.to(".box2",{
    x:1000,
    duration:2
})
tm.to(".box3",{
    x:800,
    duration:2
})