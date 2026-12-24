
// =====================================
// 1. TYPING ANIMATION
// =====================================

if (typeof Typed !== "undefined") {

    new Typed(".multiple-text", {
        strings: [
            "Frontend Developer",
            "Web Developer",
            "JavaScript Developer",
            "Graphic Designer"
        ],
        typeSpeed: 75,
        backSpeed: 45,
        backDelay: 1200,
        loop: true,
        smartBackspace: true
    });

}


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinksMenu = document.getElementById("nav-links");

if (menuToggle && navLinksMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinksMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu when a navigation link is clicked

    navLinksMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu when clicking outside it

    document.addEventListener("click", event => {

        if (
            !navLinksMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    // Close mobile menu if screen becomes desktop size

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// =====================================
// 3. SCROLL TO TOP BUTTON
// =====================================

const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {

    window.addEventListener("scroll", () => {

        scrollBtn.style.display =
            window.scrollY > 300 ? "block" : "none";

    }, { passive: true });


    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 4. ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#nav-links a");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

    });

}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

updateActiveLink();


// =====================================
// 5. CONTACT FORM
// =====================================

// Replace this with your real email address.

const CONTACT_EMAIL = "YOUR_EMAIL@example.com";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (CONTACT_EMAIL === "YOUR_EMAIL@example.com") {

            formStatus.textContent =
                "Please configure your email address in script.js before using this form.";

            return;

        }

        const formData = new FormData(contactForm);

        const name = formData.get("name");
        const senderEmail = formData.get("email");
        const subject = formData.get("subject");
        const message = formData.get("message");

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Sender Email: ${senderEmail}\n\n` +
            `Message:\n${message}`
        );

        const mailtoLink =
            `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

        formStatus.textContent =
            "Your email application will open with your message.";

        window.location.href = mailtoLink;

    });

}


// =====================================
// 6. AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 7. GSAP SCROLL ANIMATIONS
// =====================================

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    !reduceMotion &&
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined"
) {

    gsap.registerPlugin(ScrollTrigger);


    // About

    gsap.from(".about .section-content", {
        scrollTrigger: {
            trigger: ".about",
            start: "top 85%",
            once: true
        },
        y: 50,
        autoAlpha: 0,
        duration: 0.8
    });


    // Skills

    gsap.from(".skill-card", {
        scrollTrigger: {
            trigger: ".skills",
            start: "top 85%",
            once: true
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12
    });


    // Services

    gsap.from(".service-box", {
        scrollTrigger: {
            trigger: ".services",
            start: "top 85%",
            once: true
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.15
    });


    // Projects

    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: ".projects",
            start: "top 85%",
            once: true
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.15
    });


    // Contact

    gsap.from(".contact form", {
        scrollTrigger: {
            trigger: ".contact",
            start: "top 85%",
            once: true
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.8
    });

}
