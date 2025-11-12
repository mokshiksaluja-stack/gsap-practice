// combined.js

// GSAP ScrollTrigger registration
gsap.registerPlugin(ScrollTrigger);

// 1. Hero Section Animation
function page1animation() {
    var tl = gsap.timeline();

    tl.from("nav h1, nav h6, nav button", {
        y: -40,
        opacity: 0,
        stagger: 0.16
    });

    tl.from(".c1 h1", {
        x: -100,
        opacity: 0,
    })
    .from(".c1 p", {
        x: -80,
        opacity: 0,
    }, "-=0.3")
    .from(".c1 button", {
        x: -100,
        opacity: 0,
    }, "-=0.3")
    .from(".c2 img", {
        opacity: 0,
        x: 150,
        duration: 0.8,
    }, "-=0.8");
    
    tl.from(".bottom img", {
        opacity: 0,
        y: 30,
        stagger: 0.15
    });
}
page1animation();

// 2. Services Section Scroll Animation
var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#services",
        start: "top 70%",
        end: "bottom 40%",
        scrub: 1.5,
        ease: "power2.out"
    }
});

tl2.from(".services-header h3", {
    x: -80,
    opacity: 0,
    scale: 1.2
});

tl2.from(".elem.left", {
    x: -120,
    y: -60,
    opacity: 0,
}, "services-anim");

tl2.from(".elem-black.right", {
    x: 120,
    y: -60,
    opacity: 0,
}, "services-anim");

tl2.from(".elem.line2.left", {
    x: -50,
    y: -50,
    opacity: 0,
}, "services-anim2");

tl2.from(".elem-black.line2.right", {
    x: 50,
    y: 50,
    opacity: 0,
}, "services-anim2");


// 3. Marquee Text Animation
function marqueeAnimation() {
    gsap.to(".marque", {
        x: "-100%", // We'll use a GSAP timeline for the infinite scroll
        duration: 10,
        ease: "none",
        repeat: -1
    });
}

// We can trigger this animation on scroll as well
gsap.timeline({
    scrollTrigger: {
        trigger: "#marquee",
        start: "top bottom",
        end: "bottom top",
        toggleActions: "play reverse play reverse"
    }
})
.add(marqueeAnimation());


// 4. Interactive Gym Body Logic
const hotspots = document.querySelectorAll('.hotspot');
const images = document.querySelectorAll('.body-img');
const panel = document.getElementById('panel');
const panelTitle = document.getElementById('panelTitle');
const exerciseList = document.getElementById('exerciseList');

const workoutData = {
    chest: {
        title: "Chest Workouts",
        exercises: ["Bench Press", "Dumbbell Flys", "Push-ups"]
    },
    shoulders: {
        title: "Shoulder Workouts",
        exercises: ["Overhead Press", "Lateral Raises", "Front Raises"]
    },
    biceps: {
        title: "Bicep Workouts",
        exercises: ["Bicep Curls", "Hammer Curls", "Chin-ups"]
    },
    abs: {
        title: "Core Workouts",
        exercises: ["Plank", "Leg Raises", "Crunches"]
    },
    legs: {
        title: "Leg Workouts",
        exercises: ["Squats", "Lunges", "Calf Raises"]
    },
    back: {
        title: "Back Workouts",
        exercises: ["Deadlifts", "Pull-ups", "Rows"]
    }
};

hotspots.forEach(hotspot => {
    hotspot.addEventListener('mouseover', () => {
        const part = hotspot.dataset.part;
        images.forEach(img => {
            if (img.classList.contains(part) || img.classList.contains('base')) {
                gsap.to(img, { opacity: 1, duration: 0.5 });
            } else {
                gsap.to(img, { opacity: 0, duration: 0.5 });
            }
        });
    });

    hotspot.addEventListener('click', () => {
        const part = hotspot.dataset.part;
        const data = workoutData[part];
        
        panelTitle.textContent = data.title;
        exerciseList.innerHTML = data.exercises.map(ex => `<div class="exercise">${ex}</div>`).join('');
        
        gsap.to(panel, { right: 0, duration: 0.8, ease: "power3.out" });
    });
});

document.body.addEventListener('mouseout', (e) => {
    if (!e.target.classList.contains('hotspot') && !panel.contains(e.target)) {
        images.forEach(img => {
            if (img.classList.contains('base')) {
                gsap.to(img, { opacity: 1, duration: 0.5 });
            } else {
                gsap.to(img, { opacity: 0, duration: 0.5 });
            }
        });
    }
});

function goBack() {
    gsap.to(panel, { right: "-40%", duration: 0.8, ease: "power3.in" });
}