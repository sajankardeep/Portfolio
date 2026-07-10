// ===============================
// Portfolio JavaScript
// ===============================

// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Navbar Shadow on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,171,240,0.3)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.3)";
    }

});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
".about-card,.skill-card,.education-card,.project-card,.experience-card,.certificate-card"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = ".7s";

});

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);



// Button Hover
const buttons = document.querySelectorAll(".btn,.btn2,.project-btn");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="scale(1.05)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="scale(1)";

    });

});

console.log("Portfolio Loaded Successfully 🚀");

// ======================================
// Dark Mode
// ======================================

const themeToggle = document.getElementById("theme-toggle");

// Load Saved Theme
if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");
    themeToggle.textContent="☀️";

}else{

    themeToggle.textContent="🌙";

}

// Toggle Theme
themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeToggle.textContent="☀️";
        localStorage.setItem("theme","dark");

    }else{

        themeToggle.textContent="🌙";
        localStorage.setItem("theme","light");

    }

});
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});
/* ==========================
   SCROLL ANIMATION
========================== */

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.15
});

hiddenElements.forEach((el)=>{
    observer.observe(el);
});

// ===============================
// EMAILJS CONTACT FORM
// ===============================

emailjs.init({
    publicKey:"okjhhhUvfxXtOWxnx",
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
        "service_nj8wd5d",
        "template_q1y0yn3",
        this
    )
    .then(function () {

        alert("✅ Message Sent Successfully!");

        contactForm.reset();

    })
    .catch(function (error) {

    console.log("FULL ERROR:", error);

    alert(error.text || JSON.stringify(error));

});
});