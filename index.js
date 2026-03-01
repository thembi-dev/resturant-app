const blogData = [
    {
        title: "HTML Structure",
        text: "I mastered semantic HTML and clean document structure.",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159"
    },
    {
        title: "CSS Grid Power",
        text: "Grid helped me build powerful responsive layouts.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
        title: "JavaScript DOM",
        text: "Manipulating the DOM made my apps interactive.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c"
    },
    {
        title: "Responsive Design",
        text: "Mobile-first design improved my UI skills.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    },
    {
        title: "Media Queries",
        text: "Breakpoints gave me full layout control.",
        image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a"
    },
    {
        title: "Real Projects",
        text: "Building projects boosted my confidence.",
        image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29"
    }
];

const blogGrid = document.getElementById("blogGrid");

blogGrid.innerHTML = blogData.map(post => `
    <div class="card">
        <img src="${post.image}">
        <h3>${post.title}</h3>
        <p>${post.text}</p>
    </div>
`).join("");

/* NAVIGATION */
const links = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

links.forEach(link => {
    link.addEventListener("click", () => {
        const pageId = link.dataset.page;

        pages.forEach(p => p.classList.remove("active"));
        document.getElementById(pageId).classList.add("active");

        links.forEach(l => l.classList.remove("active-link"));
        link.classList.add("active-link");

        nav.style.display = "none";
        hamburger.classList.remove("active");
    });
});

/* HAMBURGER */
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
    nav.style.display =
        nav.style.display === "block" ? "none" : "block";
    hamburger.classList.toggle("active");
});

/* DARK MODE */
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});