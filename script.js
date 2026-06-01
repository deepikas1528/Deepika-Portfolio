// Typewriter Effect (index.html)

const typingElement = document.getElementById("typing");

if (typingElement) {

    const text = "Deepika Sharma";
    let index = 0;

    function typeWriter() {

        if (index < text.length) {

            typingElement.innerHTML += text.charAt(index);
            index++;

            setTimeout(typeWriter, 150);
        }
    }

    typeWriter();
}

// Greeting Message

const greetingElement = document.getElementById("greeting");

if (greetingElement) {

    const hour = new Date().getHours();

    let greeting = "";

    if (hour < 12) {
        greeting = "Good Morning!";
    }
    else if (hour < 18) {
        greeting = "Good Afternoon!";
    }
    else {
        greeting = "Good Evening!";
    }

    greetingElement.innerHTML = greeting;
}

// Back To Top Button

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// Skills Interaction

const skills = document.querySelectorAll(".tech-box");

skills.forEach(skill => {

    skill.addEventListener("click", () => {

        alert("Skill: " + skill.innerText);

    });

});

// Project Counter

const projectCount = document.getElementById("projectCount");

if (projectCount) {

    const projects =
        document.querySelectorAll(".projects-box");

    projectCount.innerHTML = projects.length;
}