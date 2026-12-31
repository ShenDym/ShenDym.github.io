// Fill these in. Anything left empty stays hidden on the page.
const ME = {
  name: "Shen Dynes",        // e.g. "Jordan Smith"
  email: "dynes.shen@gmail.com",       // e.g. "you@example.com" (this will be public)
  linkedin: "https://www.linkedin.com/in/shen-d-110537278/",    // full URL
  github: "https://github.com/ShenDym",      // full URL
  gpa: "3.13",         // e.g. "3.5"
  hasResume: false // set to true after uploading resume.pdf
};

if (ME.name) {
  document.querySelectorAll("[data-name]").forEach(el => el.textContent = ME.name);
  document.querySelector("[data-name-slug]").textContent = ME.name.toLowerCase().replace(/\s+/g, "-");
  document.title = `${ME.name} | Computer Systems Engineering`;
}
if (ME.gpa) {
  document.getElementById("gpa").textContent = ME.gpa;
  document.querySelectorAll("[data-gpa-row]").forEach(el => el.hidden = false);
}
if (ME.hasResume) document.getElementById("resume-btn").hidden = false;

document.querySelectorAll("[data-contact]").forEach(link => {
  const key = link.dataset.contact;
  if (!ME[key]) return;
  link.href = key === "email" ? `mailto:${ME[key]}` : ME[key];
  link.hidden = false;
  document.getElementById("contact-empty").hidden = true;
});

// ASCII name, one word per line. The font has capital letters only.
const ascii = document.getElementById("ascii");
const words = (ME.name || "Your Name").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().split(/\s+/).filter(Boolean);
words.forEach(word => {
  const pre = document.createElement("pre");
  pre.textContent = asciiWord(word).replace(/\s+$/, "");
  ascii.append(pre);
});
// Shrink the lettering until the longest word fits the screen
function fitName() {
  const cols = Math.max(...[...ascii.children].flatMap(p => p.textContent.split("\n").map(l => l.length)));
  ascii.style.fontSize = `${Math.min(15, ascii.clientWidth / (cols * 0.62))}px`;
}
fitName();
addEventListener("resize", fitName);

document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder shown until photo.jpg exists
const photo = document.getElementById("photo");
const noPhoto = () => { photo.hidden = true; document.getElementById("photo-missing").hidden = false; };
photo.addEventListener("error", noPhoto);
if (photo.complete && !photo.naturalWidth) noPhoto();

// Typing effect
const typed = document.getElementById("typed");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const text = typed.textContent;
  let i = 0;
  typed.textContent = "";
  const step = () => {
    typed.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, 40);
  };
  step();
}

// Project filters
const buttons = document.querySelectorAll("[data-filter]");
buttons.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
  document.querySelectorAll(".project").forEach(p => {
    p.hidden = filter !== "all" && !p.dataset.tags.split(" ").includes(filter);
  });
}));

// Highlight the tab for the section in view
const tabs = [...document.querySelectorAll(".links a")];
const sections = tabs.map(t => document.querySelector(t.getAttribute("href")));
function markTab() {
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = i; });
  if (atBottom) current = sections.length - 1;
  tabs.forEach((t, i) => t.setAttribute("aria-current", i === current));
}
addEventListener("scroll", markTab, { passive: true });
markTab();
