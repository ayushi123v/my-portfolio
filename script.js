// // Mobile Menu Toggle
// const navToggle = document.getElementById("nav-toggle");
// const navLinks = document.querySelector(".nav-links");

// navToggle.addEventListener("click", () => {
//   navLinks.classList.toggle("open");
// });

// // Dynamic Year
// document.getElementById("year").textContent = new Date().getFullYear();

// // Contact Form Submit Logic
// const form = document.getElementById("contact-form");
// const msg = document.getElementById("form-msg");

// form.addEventListener("submit", function (e) {
//   e.preventDefault(); // Stop default refresh

//   const first = document.getElementById("first-name").value.trim();
//   const last = document.getElementById("last-name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const message = document.getElementById("message").value.trim();

//   if (!first || !last || !email || !message) {
//     msg.textContent = "⚠️ All fields are required!";
//     msg.style.color = "red";
//     return;
//   }

//   // Simulate success (since no backend)
//   msg.textContent = "✅ Message sent successfully!";
//   msg.style.color = "green";

//   form.reset();
// });


const toggle = document.getElementById("nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
