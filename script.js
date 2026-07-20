document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const progressBar = document.querySelector(".preloader-bar");
    const progressNumber = document.getElementById("progress-number");
    const customCursor = document.querySelector(".custom-cursor");
    const customCursorDot = document.querySelector(".custom-cursor-dot");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth <= 768;

    // Preloader execution
    if (preloader) {
        let loadingProgress = 0;
        const preloaderTimer = setInterval(() => {
            loadingProgress += 2;
            if(progressBar) progressBar.style.width = `${loadingProgress}%`;
            if(progressNumber) progressNumber.innerText = loadingProgress;

            if (loadingProgress >= 100) {
                clearInterval(preloaderTimer);
                gsap.to(preloader, { opacity: 0, duration: 0.5, onComplete: () => preloader.style.display = "none" });
            }
        }, 15);
    }

    // Cursor Movement
    if (!isMobile && customCursor) {
        window.addEventListener("mousemove", (e) => {
            gsap.to(customCursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
            gsap.to(customCursorDot, { x: e.clientX, y: e.clientY, duration: 0.02 });
        });
        document.querySelectorAll("a, button, .glass-card, .filter-btn").forEach(item => {
            item.addEventListener("mouseenter", () => customCursor.classList.add("grow"));
            item.addEventListener("mouseleave", () => customCursor.classList.remove("grow"));
        });
    }

    // Mobile Hamburger Menu Toggle
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
        });
    }

    // Typed String Engine (Home Page)
    if (document.getElementById("typed-text")) {
        new Typed("#typed-text", {
            strings: ["Frontend Developer", "Creative Web Designer"],
            typeSpeed: 60, backSpeed: 40, backDelay: 2000, loop: true
        });
    }

    // Scroll Reveals
    document.querySelectorAll(".scroll-reveal").forEach(section => {
        gsap.to(section, {
            opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none none" }
        });
    });

    // Numerical Counters
    document.querySelectorAll(".counter").forEach(counter => {
        const target = parseInt(counter.getAttribute("data-target"));
        gsap.fromTo(counter, { textContent: 0 }, {
            textContent: target, duration: 2, ease: "power2.out", snap: { textContent: 1 },
            scrollTrigger: { trigger: counter, start: "top 85%", toggleActions: "play none none none" }
        });
    });

    // Contact Form Validation
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isFormValid = true;
            contactForm.querySelectorAll("input[required], textarea[required]").forEach(field => {
                const group = field.parentElement;
                if (!field.value.trim()) { group.classList.add("error"); isFormValid = false; }
                else { group.classList.remove("error"); }
            });
            if (isFormValid) {
                const subBtn = contactForm.querySelector(".form-btn");
                const textBtn = subBtn.querySelector(".btn-txt");
                const loader = subBtn.querySelector(".loader-spinner");
                textBtn.style.display = "none";
                loader.style.display = "inline-block";
                setTimeout(() => {
                    loader.style.display = "none";
                    textBtn.style.display = "inline-block";
                    textBtn.innerText = "Transmitted Successfully!";
                    contactForm.reset();
                }, 1500);
            }
        });
    }

    // Back-To-Top button
    const bttBtn = document.getElementById("back-to-top");
    if(bttBtn) {
        window.addEventListener("scroll", () => {
            bttBtn.style.display = window.scrollY > 400 ? "flex" : "none";
        });
        bttBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
});

// --- Modernized Interpolated Cursor Core Matrix ---
    if (!isMobile && customCursor && customCursorDot) {
        
        // Setup initial object coordinate models
        const cursorCoords = { x: 0, y: 0 };
        const ringCoords = { x: 0, y: 0 };
        
        window.addEventListener("mousemove", (e) => {
            cursorCoords.x = e.clientX;
            cursorCoords.y = e.clientY;
            
            // Fast laser tracking core gets immediate transformation assignment
            gsap.set(customCursorDot, { x: cursorCoords.x, y: cursorCoords.y });
        });

        // Ticker loop matches fluid monitor frames for delayed trailing ring momentum
        gsap.ticker.add(() => {
            const interpolationFactor = 0.15; // Controls the elastic trail speed
            
            ringCoords.x += (cursorCoords.x - ringCoords.x) * interpolationFactor;
            ringCoords.y += (cursorCoords.y - ringCoords.y) * interpolationFactor;
            
            // Only update coordinates if structural changes happen to optimize layout paint calls
            if (!customCursor.classList.contains("grow")) {
                gsap.set(customCursor, { x: ringCoords.x, y: ringCoords.y });
            } else {
                // When morphing, let the center lock to target slightly closer
                gsap.set(customCursor, { x: ringCoords.x, y: ringCoords.y });
            }
        });

        // Advanced Target Interceptor Hooks
        const targetSelectors = "a, button, .glass-card, .filter-btn, .social-icon, .pro-link";
        document.querySelectorAll(targetSelectors).forEach(item => {
            item.addEventListener("mouseenter", () => {
                customCursor.classList.add("grow");
                customCursorDot.classList.add("grow");
            });
            item.addEventListener("mouseleave", () => {
                customCursor.classList.remove("grow");
                customCursorDot.classList.remove("grow");
            });
        });
    } else {
        if(customCursor) customCursor.style.display = "none";
        if(customCursorDot) customCursor.style.display = "none";
    }