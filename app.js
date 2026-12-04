// ==========================
// EMAILJS CONTACT FORM
// ==========================

// Initialize EmailJS
emailjs.init("McSCZPxdjgM0ztV7M");

// Select Form
const contactForm = document.getElementById("contact-form");
const submitBtn = contactForm.querySelector("button");

// Listen for submit
contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    // Save original button text
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending...";

    // Send Email
    emailjs.sendForm(
        "service_oo5yoid",
        "template_vciom2o",
        this
    )

    .then(() => {

        submitBtn.innerHTML = "Message Sent ✓";

        alert("🎉 Thank you!\n\nYour message has been sent successfully.\n\nI'll get back to you as soon as possible.");

        contactForm.reset();

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 2000);

    })

    .catch((error) => {

        console.error(error);

        alert("❌ Sorry!\n\nSomething went wrong.\nPlease try again.");

        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

    });

});

// ==========================
// MOBILE NAVIGATION
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuBtn.querySelector("i");

// Open & Close Menu
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
    } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }
});

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (
        !menuBtn.contains(e.target) &&
        !navLinks.contains(e.target)
    ) {
        navLinks.classList.remove("active");
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }
});

