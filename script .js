// EDIT YOUR DETAILS HERE. Empty values show a "coming soon" message.
const LINKS = { email: "fathimasimha2002@gmail.com", github: "https://github.com/simhasimha", linkedin: "https://www.linkedin.com/in/fathima-simha-6a7b47430", youtube: "", cv: "assets/cv.pdf" }; // cv e.g. "assets/cv.pdf"
const PROJECTS = [
  // title, description, image, tags, github, demo
  ["Book Exchange Platform", "P2P book exchange for ATI students", "book", [], "", ""],
  ["SoftERP", "Simple ERP solution", "erp", [], "https://github.com/simhasimha/ERP", ""],
  ["TOME", "Office tracker system", "tome", ["Next.js", "Go", "PostgreSQL"], "https://github.com/Rumeasiyan/tome", ""],
  ["TALLYTAG", "Smart attendance system", "tally", [], "https://github.com/Rumeasiyan/tallytag", ""],
  ["Paperless", "Digital letter management", "paper", [], "", ""],
  ["VOXY", "AI powered multilingual meeting transcription system", "voxy", ["Rust", "Tauri 2", "Svelte", "TypeScript"], "https://github.com/yashharie/VOXY-AI-Powered-Multilingual-Meeting-Transcription-System", ""],
  ["Arc Core", "Collaborative learning and quiz platform with scoring and leaderboards (in development)", "arc", ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL"], "https://github.com/yashharie/arc-core-final", ""]
];
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);

function toast(msg) {
  $("#toast").textContent = msg;
  $("#toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").classList.remove("show"), 2500);
}
function connect(a, url, label) {
  if (url) {
    a.href = url;
    if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  } else {
    a.tabIndex = 0;
    a.onclick = () => toast(label + " coming soon");
    a.onkeydown = e => { if (e.key === "Enter") a.onclick(); };
  }
}

const icons = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
$("#skillList").innerHTML = Object.entries({
  Frontend: [["HTML","html5"],["CSS","css3"],["JavaScript","javascript"],["TypeScript","typescript"],["React","react"],["Next.js","nextjs"],["Tailwind CSS","tailwindcss"],["Bootstrap","bootstrap"]],
  Backend: [["Node.js","nodejs"],["Express.js","express"],["PHP","php"],["Laravel","laravel"],["Python","python"],["Go","go"],["Rust","rust"]],
  Database: [["PostgreSQL","postgresql"],["MySQL","mysql"]],
  Tools: [["Git","git"],["GitHub","github"],["VS Code","vscode"],["Postman","postman"]]
}).map(([group, list]) => `<h4>${group}</h4>` + list.map(([name, id]) => `<div><img src="${icons}${id}/${id}-original.svg" alt="" ${["github","nextjs","rust","express"].includes(id) ? 'style="filter:invert(1)"' : ""}>${name}</div>`).join("")).join("");

PROJECTS.forEach(([title, text, img, tags, github, demo]) => {
  const el = document.createElement("article");
  el.className = "project";
  el.innerHTML = `<img src="assets/${img}.${["voxy","arc"].includes(img) ? "svg" : "jpg"}" alt="${title}"><div><h4>${title}</h4><p>${text}</p>
    <div class="tags">${(tags.length ? tags : ["Tech stack to be added"]).map(t => `<span class="tag">${t}</span>`).join("")}</div>
    <p class="links"><a><i class="bi bi-github"></i> GitHub</a><a><i class="bi bi-box-arrow-up-right"></i> Live demo</a></p></div>`;
  const [g, d] = el.querySelectorAll(".links a");
  connect(g, github, "GitHub link");
  connect(d, demo, "Live demo");
  $("#projectList").append(el);
});

$$(".social").forEach(box => {
  [["github","github"],["linkedin","linkedin"],["youtube","youtube"],["email","envelope-fill"]].forEach(([key, icon]) => {
    const a = document.createElement("a");
    a.innerHTML = `<i class="bi bi-${icon}"></i>`;
    a.setAttribute("aria-label", key);
    connect(a, key === "email" && LINKS.email ? "mailto:" + LINKS.email : LINKS[key], key + " link");
    box.append(a);
  });
});
connect($('[data-link="cv"]'), LINKS.cv, "CV");
if (LINKS.cv) $('[data-link="cv"]').download = "Fathima_Simha_CV.pdf";
$("#email").textContent = LINKS.email || "your.email@example.com";

// Opens the visitor's email app. For direct sending, use a form service or a Laravel route.
$("#form").onsubmit = e => {
  e.preventDefault();
  if (!LINKS.email) return toast("Message not sent: no email address has been added yet");
  const f = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}`;
};

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$$("nav a").forEach(a => a.addEventListener("click", () => $("nav").classList.remove("open")));

function onScroll() {
  $("header").classList.toggle("scrolled", scrollY > 20);
  let current = "home";
  $$("section[id]").forEach(s => { if (s.getBoundingClientRect().top < 160) current = s.id; });
  $$('nav a[href^="#"]').forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const observer = new IntersectionObserver(items => items.forEach(i => { if (i.isIntersecting) i.target.classList.add("show"); }), { threshold: .1 });
$$(".reveal").forEach(el => observer.observe(el));

for (let i = 0; i < 40; i++) {
  const s = document.createElement("i");
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s`;
  $("#stars").append(s);
}

const roles = ["Full Stack Developer", "Web Developer", "Laravel Developer"];
let r = 0, n = roles[0].length, step = -1;
function type() {
  n += step;
  $("#typed").textContent = roles[r].slice(0, n);
  let wait = 80;
  if (n === 0) { step = 1; r = (r + 1) % roles.length; }
  if (n === roles[r].length) { step = -1; wait = 1800; }
  setTimeout(type, wait);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(type, 1800);
$("#year").textContent = new Date().getFullYear();
