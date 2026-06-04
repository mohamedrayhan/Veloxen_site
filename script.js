// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// 1. Initial Page Load Animations (Vision Stage)
window.addEventListener("load", () => {
    // Animate Hero Text
    gsap.fromTo(".hero-label", 
        { opacity: 0, x: -30 }, 
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
    );
    
    gsap.fromTo(".hero-title-new", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: "power3.out" }
    );
    
    gsap.fromTo(".cta-item", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, delay: 0.5, stagger: 0.2, ease: "power3.out" }
    );

    // Isometric Planes floating animation
    gsap.fromTo(".iso-plane",
        { opacity: 0, y: "+=50" },
        { opacity: 1, y: "-=50", duration: 1, stagger: 0.2, ease: "power2.out", onComplete: () => {
            gsap.to(".iso-plane", {
                y: "+=15",
                duration: 2.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                stagger: 0.2
            });
        }}
    );
});

// 2. Global Vertical Progress Line
// Travels through the page as the user scrolls
gsap.to("#progressLine", {
    height: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5
    }
});

// Helper for generic section fade in
const sections = gsap.utils.toArray('.stage-section .content-wrapper, .section-title');
sections.forEach(section => {
    gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// 3. Strategy Stage Animations (Blueprint to Full Website)
const strategyTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#strategy",
        start: "30% 70%", // Starts when you've scrolled about 30% into the card
        end: "bottom 30%",
        scrub: 1 // Ties the animation speed to the user's scroll
    }
});

// Prepare SVG lines for drawing
const webLines = document.querySelectorAll(".web-frame, .web-line, .web-box");
webLines.forEach(path => {
    const length = path.getTotalLength ? path.getTotalLength() : 2000;
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
});

// Step-by-step transition from single line to fully made website
strategyTl
  .to(".web-frame", { strokeDashoffset: 0, duration: 2, ease: "none" })
  .to(".web-line", { strokeDashoffset: 0, duration: 1, ease: "none" })
  .to(".web-box", { strokeDashoffset: 0, duration: 1.5, ease: "none" })
  .to(".web-fill", { opacity: 1, duration: 1.5, stagger: 0.2, ease: "power1.inOut" })
  .to(".web-detail", { opacity: 1, duration: 1, stagger: 0.1, ease: "power1.out" });


// 4. Development Stage Animations (Dashboard)
const devTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#development",
        start: "top 60%",
        toggleActions: "play none none reverse"
    }
});

devTl.fromTo(".mockup-wrapper:not(.active-app)", 
    { x: 50, opacity: 0, rotation: 2 },
    { x: 0, opacity: 1, rotation: 0, duration: 0.8, ease: "power3.out" }
);
devTl.fromTo("#development .m-card", 
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.2, duration: 0.6, ease: "back.out(1.5)" },
    "-=0.4"
);

// 5. Intelligence Stage Animations (App + AI Nodes)
const intelTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#intelligence",
        start: "top 60%",
        toggleActions: "play none none reverse"
    }
});

intelTl.fromTo(".active-app", 
    { x: -50, opacity: 0, rotation: -2 },
    { x: 0, opacity: 1, rotation: 0, duration: 0.8, ease: "power3.out" }
);

const dataPulse = document.querySelector(".data-stream-pulse");
if (dataPulse) {
    const length = dataPulse.getTotalLength();
    gsap.set(dataPulse, { strokeDasharray: length, strokeDashoffset: length });
    intelTl.to(dataPulse, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power1.inOut"
    }, "-=0.5");
}

intelTl.fromTo(".pulse-node", 
    { scale: 0, opacity: 0 },
    { scale: 1, opacity: 1, stagger: 0.2, duration: 0.5, ease: "back.out(2)" },
    "-=1.5"
);

// 6. Growth Stage Animations
const growthTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#growth",
        start: "top 70%",
        toggleActions: "play none none reverse"
    }
});

growthTl.to(".chart-bar", {
    scaleY: 1,
    stagger: 0.1,
    duration: 0.8,
    ease: "back.out(1.5)"
});

// Counter Animation for Metrics
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: "#growth",
        start: "top 70%",
        once: true,
        onEnter: () => {
            const target = +counter.getAttribute("data-target");
            gsap.to(counter, {
                innerHTML: target,
                duration: 2,
                snap: { innerHTML: 1 },
                ease: "power1.inOut"
            });
        }
    });
});

// 7. Services Grid Stagger
gsap.fromTo(".service-card",
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    }
);

// 8. Global Premium Text Reveal Effects
const allText = document.querySelectorAll("h2, h3, p, .stage-label, .footer-brand");

allText.forEach((textElement) => {
    // Exclude hero section text as it already has a custom load animation
    if (textElement.closest('#hero')) return;
    
    // Exclude service cards since they have their own stagger animation
    if (textElement.closest('.service-card')) return;

    gsap.fromTo(textElement, 
        { 
            opacity: 0, 
            y: 30,
            filter: "blur(8px)" // Gives it a premium "unblurring" fade-in
        },
        {
            opacity: 1, 
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: textElement,
                start: "top 90%", // Start animating when text enters the bottom 10% of the screen
                toggleActions: "play none none none" // Play once smoothly
            }
        }
    );
});
