// 🔒 PASSWORD
function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password === "sakhi") { // change later
        document.getElementById("lockScreen").style.display = "none";

        setTimeout(() => {
            const music = document.getElementById("bgMusic");
            if (music) {
                music.play().catch(() => {});
            }
        }, 300);

        typeEffect();
    } else {
        alert("Wrong password 😅");
    }
}

// ⌨️ TYPING
const text = "Hey... I made something for you ❤️";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typingText").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

// 📜 SCROLL ANIMATION
const sections = document.querySelectorAll('.fade');

function revealSections() {
    const trigger = window.innerHeight * 0.85;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < trigger) {
            section.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealSections);

// ⬇️ NEXT
function nextSection() {
    window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
    });
}

// 💌 SECRET
function showSecret() {
    document.getElementById("secretMsg").style.display = "block";
    document.getElementById("replayBtn").style.display = "inline-block";
}

// 🔁 REPLAY
function replay() {
    window.scrollTo({ top: 0, behavior: "smooth" });

    document.getElementById("secretMsg").style.display = "none";
    document.getElementById("replayBtn").style.display = "none";

    index = 0;
    document.getElementById("typingText").innerHTML = "";
    typeEffect();
}