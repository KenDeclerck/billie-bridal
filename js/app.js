/**
 * Luxury Bridal - App Logic & Animation
 */

/* Register GSAP Plugins */
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initial Load Animations (Hero Section)
    const tl = gsap.timeline();
    
    tl.to(".hero-placeholder-3d", {
        opacity: 1,
        duration: 2,
        ease: "power2.out"
    })
    .to(".hero-content .gsap-reveal", {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
    }, "-=1.5");

    // 2. Navbar color change on scroll
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {className: 'scrolled', targets: '.navbar'}
    });

    // 3. Scroll Reveal Animations (Text and UI elements)
    const revealElements = document.querySelectorAll('.gsap-reveal:not(.hero-content .gsap-reveal)');
    
    revealElements.forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%", // Trigger when the top of the element hits 85% of the viewport height
                toggleActions: "play none none reverse" // play on enter, reverse on leave back
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 4. Parallax Image Effects
    const parallaxImages = document.querySelectorAll('.gsap-parallax img');
    
    parallaxImages.forEach((img) => {
        // Enlarge image slightly to allow for parallax movement without showing edges
        gsap.set(img, { scale: 1.15 });

        gsap.to(img, {
            scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
            yPercent: 15,
            ease: "none" // Linear ease for parallax
        });
    });

});
