
// ================================
// PixelNest Creative - script.js
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // Create Mobile Menu Button
    // ===========================

    const header = document.querySelector("header div");
    const nav = document.querySelector("nav");

    const menuBtn = document.createElement("button");
    menuBtn.innerHTML = "☰";
    menuBtn.classList.add("menu-btn");

    header.insertBefore(menuBtn, nav);

    // ===========================
    // Mobile Navigation
    // ===========================

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }
    });

    // Close menu after clicking a link

    document.querySelectorAll("nav a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");
            menuBtn.innerHTML = "☰";

        });

    });

    // ===========================
    // Sticky Header Shadow
    // ===========================

    window.addEventListener("scroll", () => {

        const header = document.querySelector("header");

        if (window.scrollY > 40) {

            header.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";

        } else {

            header.style.boxShadow = "none";

        }

    });

    // ===========================
    // Smooth Scrolling
    // ===========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth",
                    block:"start"

                });

            }

        });

    });

    // ===========================
    // Reveal Sections on Scroll
    // ===========================

    const sections = document.querySelectorAll("section");

    const reveal = () => {

        const trigger = window.innerHeight * 0.85;

        sections.forEach(section => {

            const top = section.getBoundingClientRect().top;

            if(top < trigger){

                section.classList.add("show");

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);

    // ===========================
    // Active Navigation
    // ===========================

    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if(pageYOffset >= sectionTop){

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active-link");

            if(link.getAttribute("href") === "#" + current){

                link.classList.add("active-link");

            }

        });

    });

    // ===========================
    // Scroll to Top Button
    // ===========================

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.className = "top-btn";

    document.body.appendChild(topBtn);

    window.addEventListener("scroll", () => {

        if(window.scrollY > 400){

            topBtn.style.display = "block";

        }else{

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

});