function breaktext(){
    var h1=document.querySelector("h1")
    var text=h1.textContent
    var arr=text.split("")
    var clutter=""
    arr.forEach(function(a){
        clutter+=`<span>${a}</span>`
        

    })
    h1.innerHTML=clutter
    
    
}
breaktext()

gsap.from("h1 span",{
    y:100,// it will not work as span is an inline element and y:100 means transform translate-y(100) and it do not work on inline elememts
    // therefore we will convert span to inline-block element
    duration:0.7,
    opacity:0,
    delay:1,
    stagger:0.2
})

