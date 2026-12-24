
// =====================================
// 1. TYPING ANIMATION
// =====================================

const typingElement = document.querySelector(".multiple-text");

if (
    typingElement &&
    typeof Typed !== "undefined"
) {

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

    // Open and close mobile menu

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinksMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    navLinksMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !navLinksMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    // Close menu when switching to desktop screen

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navLinksMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


// =====================================
// 3. SCROLL TO TOP BUTTON
// =====================================

const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {

    // Set initial visibility

    scrollBtn.style.display = "none";


    // Show button after scrolling

    window.addEventListener("scroll", () => {

        scrollBtn.style.display =
            window.scrollY > 300
                ? "block"
                : "none";

    }, { passive: true });


    // Scroll to top when clicked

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

        const sectionTop =
            section.getBoundingClientRect().top;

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


window.addEventListener(
    "scroll",
    updateActiveLink,
    { passive: true }
);


window.addEventListener(
    "load",
    updateActiveLink
);


// =====================================
// 5. CONTACT FORM
// =====================================

// Replace this placeholder with your real email address.

const CONTACT_EMAIL = "YOUR_EMAIL@example.com";


const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();


        // Check whether email has been configured

        if (
            CONTACT_EMAIL === "YOUR_EMAIL@example.com"
        ) {

            if (formStatus) {

                formStatus.textContent =
                    "Please configure your email address before using this form.";

            }

            return;

        }


        // Collect form information

        const formData = new FormData(contactForm);

        const name = formData.get("name");

        const senderEmail = formData.get("email");

        const subject = formData.get("subject");

        const message = formData.get("message");


        // Prepare email subject

        const emailSubject =
            encodeURIComponent(subject);


        // Prepare email message

        const emailBody = encodeURIComponent(

            `Name: ${name}\n` +
            `Sender Email: ${senderEmail}\n\n` +
            `Message:\n${message}`

        );


        // Create email link

        const mailtoLink =
            `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;


        if (formStatus) {

            formStatus.textContent =
                "Your email application will open with your message.";

        }


        // Open the user's email application

        window.location.href = mailtoLink;

    });

}


// =====================================
// 6. AUTOMATIC FOOTER YEAR
// =====================================

const yearElement = document.getElementById("current-year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


// =====================================
// 7. CONTENT VISIBILITY
// =====================================

// The page content is displayed normally.
// No GSAP animation is used to hide sections.
//
// This ensures that Skills, Services, Projects
// and Contact remain visible even if an external
// animation library fails to load.

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(
        ".skill-card, .service-box, .project-card, .contact form"
    ).forEach(element => {

        element.style.visibility = "visible";

        element.style.opacity = "1";

    });

});
