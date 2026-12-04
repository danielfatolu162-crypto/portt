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

