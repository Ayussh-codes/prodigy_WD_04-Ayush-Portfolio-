/* =========================================
   AYUSH KUMAR PORTFOLIO
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");


        const icon = menuBtn.querySelector("i");


        if (navLinks.classList.contains("active")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });


    /* Close menu when clicking navigation link */

    document
        .querySelectorAll(".nav-links a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");


                const icon =
                    menuBtn.querySelector("i");


                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            });

        });

}



/* =========================================
   BACK TO TOP BUTTON
========================================= */

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", () => {


    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}



/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");


window.addEventListener("scroll", () => {


    if (!header) return;


    if (window.scrollY > 50) {

        header.style.background =
            "rgba(7, 7, 11, 0.94)";

    } else {

        header.style.background =
            "rgba(7, 7, 11, 0.75)";

    }

});



/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(

    ".project-card, " +
    ".skill-card, " +
    ".focus-card, " +
    ".cert-card, " +
    ".achievement-card, " +
    ".timeline-item, " +
    ".contact-card"

);


const observer = new IntersectionObserver(

    (entries) => {


        entries.forEach((entry) => {


            if (entry.isIntersecting) {


                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";


                observer.unobserve(entry.target);

            }

        });


    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {


    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";


    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";


    observer.observe(element);

});



/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll("section[id]");


const navigationLinks =
    document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {


    let currentSection = "";


    sections.forEach(section => {


        const sectionTop =
            section.offsetTop - 150;


        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {


        link.classList.remove("active");


        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});



/* =========================================
   SMOOTH INTERNAL LINKS
========================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {


        anchor.addEventListener("click", function (event) {


            const targetId =
                this.getAttribute("href");


            if (
                targetId === "#" ||
                !document.querySelector(targetId)
            ) {

                return;

            }


            event.preventDefault();


            const target =
                document.querySelector(targetId);


            const headerHeight =
                document.querySelector(".header")
                    ?.offsetHeight || 0;


            const targetPosition =
                target.offsetTop - headerHeight;


            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });



/* =========================================
   CURRENT YEAR
========================================= */

const copyright =
    document.querySelector(".copyright");


if (copyright) {

    copyright.innerHTML =
        `© ${new Date().getFullYear()} Ayush Kumar. All rights reserved.`;

}



/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "%cAyush Kumar | Aspiring Software Development Engineer",
    "color:#8b5cf6;font-size:16px;font-weight:bold;"
);


console.log(
    "%cGitHub: github.com/Ayussh-codes",
    "color:#a78bfa;"
);


console.log(
    "%cLeetCode: leetcode.com/u/ayussh-kumar/",
    "color:#a78bfa;"
);