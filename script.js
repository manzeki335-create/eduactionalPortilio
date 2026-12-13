/* =====================================
   ZEKI PORTFOLIO - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
    1. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");

            const icon = menuToggle.querySelector("i");
            if (icon) {
                if (navMenu.classList.contains("open")) {
                    icon.classList.replace("fa-bars", "fa-xmark");
                    menuToggle.setAttribute("aria-label", "Close menu");
                } else {
                    icon.classList.replace("fa-xmark", "fa-bars");
                    menuToggle.setAttribute("aria-label", "Open menu");
                }
            }
        });
    }


    /* =====================================
    2. CLOSE MOBILE MENU AFTER CLICKING
    ===================================== */

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu) {
                navMenu.classList.remove("open");
            }

            const icon = menuToggle?.querySelector("i");
            if (icon) {
                icon.classList.replace("fa-xmark", "fa-bars");
            }

            menuToggle?.setAttribute("aria-label", "Open menu");
        });
    });


    /* =====================================
    3. AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================
    4. SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }


    /* =====================================
    5. HEADER SCROLL EFFECT
    ===================================== */

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 20);
        }
    }, { passive: true });


    /* =====================================
    6. PORTRAIT DEPTH EFFECT
    ===================================== */

    const portrait = document.querySelector(".image-border");
    const hero = document.querySelector(".hero");

    if (portrait && hero && window.matchMedia("(pointer: fine)").matches) {
        hero.addEventListener("mousemove", (event) => {
            const rect = hero.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            portrait.style.transform =
                `rotate(2deg) translate(${x * 8}px, ${y * 8}px)`;
        });

        hero.addEventListener("mouseleave", () => {
            portrait.style.transform = "rotate(2deg)";
        });
    }


    /* =====================================
    7. ACTIVE NAVIGATION LINK
    ===================================== */

    // Active links are set by the HTML of each separate page.


    /* =====================================
    8. BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        }, { passive: true });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* =====================================
    9. EMAILJS CONTACT FORM
    ===================================== */

    const EMAILJS_PUBLIC_KEY = "ZJ63DsVFZEg9r1brO";
    const EMAILJS_SERVICE_ID = "service_47wgnxo";
    const EMAILJS_TEMPLATE_ID = "template_r419cuv";

    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY
        });
    }

    const contactForm = document.getElementById("contactForm");
    const sendButton = document.getElementById("sendButton");
    const formStatus = document.getElementById("formStatus");

    if (contactForm && sendButton && formStatus) {
        contactForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (sendButton.disabled) return;

            if (typeof emailjs === "undefined") {
                formStatus.textContent =
                    "Email service could not load. Please check your internet connection and refresh.";
                formStatus.className = "error";
                formStatus.style.display = "block";
                return;
            }

            // Safely read form values
            const nameField = document.getElementById("name");
            const emailField = document.getElementById("email");
            const subjectField =
                document.getElementById("subject") ||
                document.getElementById("title");
            const messageField = document.getElementById("message");

            const name = nameField ? nameField.value.trim() : "";
            const email = emailField ? emailField.value.trim() : "";
            const subject = subjectField ? subjectField.value.trim() : "Portfolio Contact";
            const message = messageField ? messageField.value.trim() : "";

            // Validate required fields
            if (!name || !email || !message || (subjectField && !subject)) {
                formStatus.textContent = "Please complete all fields.";
                formStatus.className = "error";
                formStatus.style.display = "block";
                return;
            }

            // Disable send button
            sendButton.disabled = true;
            sendButton.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Sending...';

            formStatus.style.display = "none";
            formStatus.className = "";

            // Include standard aliases so EmailJS template variables always match
            const templateParams = {
                name: name,
                from_name: name,
                user_name: name,
                email: email,
                from_email: email,
                user_email: email,
                reply_to: email,
                title: subject,
                subject: subject,
                message: message,
                time: new Date().toLocaleString()
            };

            try {
                const response = await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    templateParams,
                    { publicKey: EMAILJS_PUBLIC_KEY }
                );

                console.log("Email sent successfully:", response);

                contactForm.reset();

                formStatus.innerHTML =
                    '<i class="fas fa-check-circle"></i> ' +
                    'Message Sent Successfully! Thank you for contacting me.';
                formStatus.className = "success";
                formStatus.style.display = "block";

            } catch (error) {
                console.error("EmailJS Error:", error);

                const errorMessage =
                    error?.text || error?.message || "Please try again.";

                formStatus.textContent =
                    "Message could not be sent: " + errorMessage;
                formStatus.className = "error";
                formStatus.style.display = "block";

            } finally {
                sendButton.disabled = false;
                sendButton.innerHTML =
                    'Send Message <i class="fas fa-paper-plane"></i>';
            }
        });
    }

});