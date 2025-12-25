document.addEventListener("DOMContentLoaded", function () {
    const text = "Web Developer";
    const typeSpan = document.getElementById("typewriter");
    let index = 0;

    function typeLetterByLetter() {
        if (index < text.length) {
            typeSpan.textContent += text.charAt(index);
            index++;
            setTimeout(typeLetterByLetter, 150);
        }
    }

    typeLetterByLetter();
});

const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
    }
});


window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeBtn.textContent = "Light Mode";
    }
});


const topBtn = document.getElementById("topBtn");

window.onscroll = () => {
    if (document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
