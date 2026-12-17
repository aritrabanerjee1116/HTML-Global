document.addEventListener("DOMContentLoaded", function () {
    // Mobile Navigation Toggle
    const menuBtn = document.querySelector(".menu-icon");
    const navItems = document.querySelector(".nav-items");
    const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;

    if (menuBtn && navItems && menuIcon) {
        menuBtn.addEventListener("click", function () {
            const isOpen = navItems.classList.toggle("on");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-times", isOpen);
        });

        navItems.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navItems.classList.remove("on");
                menuBtn.setAttribute("aria-expanded", "false");
                menuIcon.classList.add("fa-bars");
                menuIcon.classList.remove("fa-times");
            });
        });
    }

    // Testimonials Slider
    const testimonials = [
        {
            quote: "I was planning on doing a DIY project at home since i had more time now adays and didn't want people visiting my home for health concerns. C-Line experts ordered the materials, walked my step by step on what to do. whenever i got stuck, i just did the Quick call and an expert helped me solve that issue in minutes! I saved $2400 on my project and learned a new skill!",
            author: "Rita Brown",
            role: "VP Marketing at Bowl"
        },
        {
            quote: "Beacon One Capital transformed our underutilized retail plaza into a thriving neighborhood hub. Their team handled every phase with clarity, speed, and genuine care for the local community.",
            author: "Marcus Vance",
            role: "Managing Partner at Vance Retail"
        },
        {
            quote: "From acquisition to tenant build-out, working with Beacon One Capital has been seamless. Our industrial warehouse occupancy reached 100% within months of redevelopment.",
            author: "Elena Rostova",
            role: "Director of Operations at NorthStar Logistics"
        }
    ];

    let currentTestimonial = 0;
    const quoteEl = document.getElementById("testimonial-quote");
    const authorEl = document.getElementById("testimonial-author");
    const roleEl = document.getElementById("testimonial-role");
    const prevBtn = document.querySelector(".slider-prev");
    const nextBtn = document.querySelector(".slider-next");

    function updateTestimonial(index) {
        if (!quoteEl || !authorEl || !roleEl) return;
        const item = testimonials[index];
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", function () {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentTestimonial);
        });

        nextBtn.addEventListener("click", function () {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial(currentTestimonial);
        });
    }

    // Newsletter Form Feedback
    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterInput = document.getElementById("newsletter-email");
    const newsletterStatus = document.getElementById("newsletter-status");

    if (newsletterForm && newsletterInput && newsletterStatus) {
        newsletterForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (newsletterInput.value.trim()) {
                newsletterStatus.textContent = "Thank you for subscribing!";
                newsletterInput.value = "";
            }
        });
    }
});
