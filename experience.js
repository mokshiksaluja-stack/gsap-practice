gsap.to(".p2 h1", {
    x: "-150%", // better than transform:"translateX(-150%)"
    duration: 1,
    scrollTrigger: {
      trigger: ".p2",
      scroller: "body",
      markers: true,
      start: "top top",
      end: "+=100%",
      scrub: 2,
      pin: true
    }
  });
  