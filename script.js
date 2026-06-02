// Greeting
const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good Morning!";
    } else if (hour < 18) {
        greeting.textContent = "Good Afternoon!";
    } else {
        greeting.textContent = "Good Evening!";
    }
}

// Typing Effect
const typing = document.getElementById("typing");

if (typing) {
    const text = "Deepika Sharma";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typing.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 150);
        }
    }

    typeEffect();
}

// Quote
const quoteElement = document.getElementById("quote");

if (quoteElement) {
    const quotes = [
        "Keep learning every day.",
        "Code. Learn. Build.",
        "Small progress is still progress.",
        "Dream big and work hard.",
        "Success comes from consistency."
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent = quotes[randomIndex];
}

// Count Projects
const projects = document.querySelectorAll(".projects-box");
const projectCount = document.getElementById("projectCount");

if (projectCount) {
    projectCount.textContent = projects.length;
}

// Back To Top Button
const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Highlight Active Navigation Link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });
}

// Skill Cards Hover
const skillCards = document.querySelectorAll(".tech-box, .soft-box");

skillCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-15px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });
});

// Skill Percentage Counter
const counters = document.querySelectorAll(".skill-percent");

counters.forEach(counter => {
    const updateCounter = () => {
        const target = Number(counter.dataset.target);
        const current = Number(counter.innerText);

        if (current < target) {
            counter.innerText = current + 1;
            setTimeout(updateCounter, 20);
        }
    };

    updateCounter();
});