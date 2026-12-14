// =============================
// PACIFIC DENTAL
// WEBSITE INTERACTIONS
// =============================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});


// HEADER SCROLL EFFECT

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});


// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealElements.forEach(element => {

  observer.observe(element);

});


// CURRENT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// APPOINTMENT FORM DEMO

const appointmentForm =
  document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", (event) => {

  event.preventDefault();

  if (!appointmentForm.checkValidity()) {

    appointmentForm.reportValidity();
    return;

  }

  alert(
    "Thank you! This is a website demo. Appointment submission is not connected yet."
  );

  appointmentForm.reset();

});