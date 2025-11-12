// used flex shrink :0 which basiclly do is that ki jo bhi text hoga vo shrink nahi hoga apni puri length lega
//deltaY also used gives +ve value on scrolling up and -ve val on down

function marque(){
    window.addEventListener("wheel",function(det){
        if(det.deltaY>0){
            gsap.to(".marque",{
                transform:'translate(-200%)',
    
                duration:4,
                ease:"none",
                repeat:-1,
            
            })
            gsap.to(".marque img",{
                rotate:180
            })
    
        }
        else{
            gsap.to(".marque",{
                transform:'translate(0%)',
    
                duration:3,
                ease:"none",
                repeat:-1,
            
            })
            gsap.to(".marque img",{
                rotate:0
            })
        }
    })
}
marque()