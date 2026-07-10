// ================================
// Mobile Navigation Toggle
// ================================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ================================
// Close Menu After Clicking Link
// ================================

const links = document.querySelectorAll("#nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ================================
// Contact Form Validation
// ================================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const message = form.querySelector("textarea");

    if(
        name.value.trim()==="" ||
        email.value.trim()==="" ||
        message.value.trim()===""
    ){
        alert("Please fill all fields.");
        return;
    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        alert("Please enter a valid email.");
        return;
    }

    alert("Message Sent Successfully!");

    form.reset();

});

// ================================
// Scroll Animation
// ================================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

},
{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.6s ease";

    observer.observe(card);

});

// ================================
// Hero Button Action
// ================================

const heroButton = document.querySelector(".hero button");

heroButton.addEventListener("click",()=>{

    document
    .getElementById("features")
    .scrollIntoView({
        behavior:"smooth"
    });

});

// ================================
// Active Navigation on Scroll
// ================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){
            link.classList.add("active");
        }

    });

});

// ================================
// Footer Year
// ================================

const footer = document.querySelector("footer p");

footer.innerHTML =
`© ${new Date().getFullYear()} DecodeLabs Internship Project. All Rights Reserved.`;