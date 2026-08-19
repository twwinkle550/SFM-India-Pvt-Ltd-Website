/* =========================================================
   SFM INDIA PVT. LTD.
   WEBSITE JAVASCRIPT
========================================================= */


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("mobile-open");

});


/* =========================================================
   COUNTER ANIMATION
========================================================= */

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let current = 0;

            const duration = 1500;

            const increment = target / (duration / 16);

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.textContent = Math.floor(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});


counters.forEach(counter => {

    observer.observe(counter);

});


/* =========================================================
   BOOKING FORM
========================================================= */

const bookingForm = document.getElementById("bookingForm");

const successMessage =
    document.getElementById("successMessage");


bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value.trim();


    if (!name || !phone || !service) {

        alert("Please fill in your name, phone number and service.");

        return;

    }


    /*
       Creates a WhatsApp enquiry.

       The company phone number is:
       9923567892
    */

    const whatsappNumber = "919923567892";


    const whatsappMessage =
        `Hello SFM India Pvt. Ltd.%0A%0A` +
        `I would like to enquire about your cleaning services.%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Service: ${encodeURIComponent(service)}%0A` +
        `Requirement: ${encodeURIComponent(message || "Not specified")}`;


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;


    successMessage.style.display = "block";


    /*
       Open WhatsApp after a short delay.
    */

    setTimeout(() => {

        window.open(whatsappURL, "_blank");

    }, 700);


    bookingForm.reset();

});


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetID = this.getAttribute("href");

        if (targetID === "#") return;

        const target = document.querySelector(targetID);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


/* =========================================================
   SERVICE CARD REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".service-card, .industry-card, .feature, .stat"
    );


const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.1
    }

);


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    revealObserver.observe(element);

});
