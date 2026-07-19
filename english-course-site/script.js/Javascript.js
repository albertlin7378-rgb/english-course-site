console.log("English course site loaded");

// Form validation
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    const status = document.getElementById("formStatus");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop actual submission

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const course = document.getElementById("course").value;

        if (!name || !email || !phone || !course) {
            status.textContent = "Please fill in all required fields.";
            status.style.color = "red";
            return;
        }

        status.textContent = "Form submitted successfully (not sent).";
        status.style.color = "#1e3a8a";
    });
});

// Contact form validation
document.addEventListener("DOMContentLoaded", () => {
    const cform = document.getElementById("contactForm");
    const cstatus = document.getElementById("contactStatus");

    if (!cform) return;

    cform.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("cname").value.trim();
        const email = document.getElementById("cemail").value.trim();
        const message = document.getElementById("cmessage").value.trim();

        if (!name || !email || !message) {
            cstatus.textContent = "Please fill in all required fields.";
            cstatus.style.color = "red";
            return;
        }

        cstatus.textContent = "Message sent successfully (not actually sent).";
        cstatus.style.color = "#1e3a8a";
    });
});
