// Greeting
const greeting = document.getElementById("greeting")

if (greeting) {
    const hour = new Date().getHours()

    if (hour < 12) {
        greeting.textContent = "Good Morning!"
    } else if (hour < 18) {
        greeting.textContent = "Good Afternoon!"
    } else {
        greeting.textContent = "Good Evening!"
    }
}

// Typing Effect
const typing = document.getElementById("typing")

if (typing) {
    const text = "Deepika Sharma"
    let index = 0

    function typeEffect() {
        if (index < text.length) {
            typing.textContent += text.charAt(index)
            index++;
            setTimeout(typeEffect, 150);
        }
    }

    typeEffect();
}

// Quote
const quoteElement = document.getElementById("quote")

if (quoteElement) {
    const quotes = [
        "Keep coding until your dreams compile.",
        "Code. Learn. Build.",
        "Code with passion and purpose.",
        "Coding is not just a skill, it's a superpower.",
        "Success comes from consistency."
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length)
    quoteElement.textContent = quotes[randomIndex]
}

// Count Projects
const projects = document.querySelectorAll(".projects-box")
const projectCount = document.getElementById("projectCount")

if (projectCount) {
    projectCount.textContent = projects.length
}

// Back To Top Button
const topBtn = document.getElementById("topBtn");

if (topBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block"
        } else {
            topBtn.style.display = "none"
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    })
}

// Highlight Active Navigation Link
const sections = document.querySelectorAll("section")
const navLinks = document.querySelectorAll(".navbar a")

if (sections.length > 0 && navLinks.length > 0) {
    window.addEventListener("scroll", () => {
        let current = ""

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id")
            }
        })
        navLinks.forEach(link => {
            link.classList.remove("active")

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active")
            }
        })
    })
}

// Skill Cards Hover
const skillCards = document.querySelectorAll(".tech-box, .soft-box")

skillCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-15px)"
    })

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)"
    })
})

// Skill Percentage Counter
const counters = document.querySelectorAll(".skill-percent")

counters.forEach(counter => {
    const updateCounter = () => {
        const target = Number(counter.dataset.target)
        const current = Number(counter.innerText)

        if (current < target) {
            counter.innerText = current + 1
            setTimeout(updateCounter, 20)
        }
    };

    updateCounter();
});
const themeBtn =
document.getElementById("themeBtn")

if(themeBtn){

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light")

})

}
const recommendBtn = document.getElementById("recommendBtn");
const recommendResult = document.getElementById("recommendResult");
const errorMessage = document.getElementById("errorMessage");

if (recommendBtn) {
    recommendBtn.addEventListener("click", () => {
        const skill = document.getElementById("skillSelect").value
        const level = document.getElementById("levelSelect").value

        errorMessage.textContent = ""
        recommendResult.textContent = ""

        if (skill === "" || level === "") {
            errorMessage.textContent = "Please select both skill and level."
            return;
        }

        let projectIdea = ""

        if (skill === "html" && level === "beginner") {
            projectIdea = "Build a responsive landing page using HTML, CSS, Flexbox, and Grid."
        } else if (skill === "html" && level === "intermediate") {
            projectIdea = "Build a multi-page personal portfolio with animations and responsive design.";
        } else if (skill === "html" && level === "advanced") {
            projectIdea = "Build a fully responsive business website with advanced CSS animations.";
        } else if (skill === "javascript" && level === "beginner") {
            projectIdea = "Build a calculator, quiz app, or color changer using JavaScript.";
        } else if (skill === "javascript" && level === "intermediate") {
            projectIdea = "Build a weather app, task manager, or expense tracker with form validation.";
        } else if (skill === "javascript" && level === "advanced") {
            projectIdea = "Build an interactive dashboard with filters, charts, and local storage.";
        } else if (skill === "react" && level === "beginner") {
            projectIdea = "Build a simple React profile card or counter app.";
        } else if (skill === "react" && level === "intermediate") {
            projectIdea = "Build a movie search app or recipe finder using React components.";
        } else if (skill === "react" && level === "advanced") {
            projectIdea = "Build a full portfolio website using React with routing and API data.";
        } else if (skill === "backend" && level === "beginner") {
            projectIdea = "Build a basic Node.js server with simple routes."
        } else if (skill === "backend" && level === "intermediate") {
            projectIdea = "Build a REST API using Node.js, Express, and MongoDB."
        } else if (skill === "backend" && level === "advanced") {
            projectIdea = "Build a full-stack app with authentication, database, and deployment."
        }

        recommendResult.innerHTML = `
            <h3>Your Project Idea:</h3>
            <p>${projectIdea}</p>
        `;
    });
}

const contactForm = document.getElementById("contactForm")
const formMessage = document.getElementById("formMessage")

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault()

        const name = document.getElementById("name").value.trim()
        const email = document.getElementById("email").value.trim()
        const message = document.getElementById("message").value.trim()

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill in all fields."
            formMessage.style.color = "red"
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formMessage.textContent = "Please enter a valid email address."
            formMessage.style.color = "red"
            return;
        }

        formMessage.textContent = `Thank you, ${name}! Your message has been received.`
        formMessage.style.color = "green"

        contactForm.reset()
    })
}