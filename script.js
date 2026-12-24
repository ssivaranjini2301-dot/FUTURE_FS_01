// Initialize EmailJS
emailjs.init({
    publicKey: "M4LkMb4p7ces8zleJ"
});

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form email sending
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
    }

    const templateParams = {
        from_name: document.getElementById("name").value.trim(),
        from_email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    try {
        await emailjs.send(
            "service_6epspkg",
            "template_fl80fa5",
            templateParams
        );

        alert("Thank you! Your message has been sent.");
        contactForm.reset();

    } catch (error) {
        console.error("EmailJS Error:", error);
        alert("Message could not be sent. Please try again.");
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message";
        }
    }
});
