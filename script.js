"use strict";
// The contact form uses email and contactEndpoint. Profile links are also in index.html and resume.html.
const CONFIG = {
  github: "chestermpalad-dev",
  email: "chestermpalad@gmail.com",
  linkedin: "https://www.linkedin.com/in/chestermikpalad-dev",
  upwork:
    "https://www.upwork.com/freelancers/~01937b68a94d32c110?mp_source=share",
  contactEndpoint: "", // Optional HTTPS form endpoint. Empty opens the visitor’s mail app.
  soundVolume: 0.13,
};
const ICONS = {
  book:'<path d="M12 6c-2-2-6-2.5-10-1v14c4-1.5 8-1 10 1 2-2 6-2.5 10-1V5c-4-1.5-8-1-10 1v14Z"/>',
  repeat:'<path d="M3 11a9 9 0 1 1 2.6 7M3 5v6h6"/>',
  skip:'<path d="M5 5v14l11-7zM19 5v14"/>',
  zap:'<path d="m14 2-11 12h8l-1 8 11-12h-8Z"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
  fit:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  folder:'<path d="M3 18V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 19h2"/>',
  upwork:'<path d="M2 6v6a3.5 3.5 0 1 0 7 0V6c2.3 6.5 5.5 10 9 10a4 4 0 1 0-4-4l-2 9" stroke-width="2.4"/>',
  previous:'<path d="M15 5l-7 7 7 7"/>',
  next:'<path d="M9 5l7 7-7 7"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  githubSolid:'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.2c-3.2.7-3.87-1.35-3.87-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.27-5.23-5.68 0-1.25.44-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.17a10.88 10.88 0 0 1 5.75 0c2.19-1.48 3.15-1.17 3.15-1.17.63 1.58.23 2.75.12 3.04a4.43 4.43 0 0 1 1.18 3.08c0 4.42-2.69 5.38-5.25 5.67.42.36.78 1.06.78 2.14v3.18c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .7Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon: '<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/>',
  "volume-off": '<path d="M11 5 6 9H3v6h3l5 4V5Zm5 4 5 6m0-6-5 6"/>',
  volume:
    '<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"/>',
  "arrow-up": '<path d="M12 19V5m-7 7 7-7 7 7"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h8"/>',
  sparkles:
    '<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3ZM5 2v4M3 4h4m12 14v4m-2-2h4"/>',
  map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  activity: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  layers:
    '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  graduation:
    '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 4 9 4 12 0v-5m4-2v7"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8 13-2 8 6-3 6 3-2-8"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  github:
    '<path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.2 4.8 4.8 0 0 0 18.9 1S17.7.7 15 2.5a13.4 13.4 0 0 0-6 0C6.3.7 5.1 1 5.1 1A4.8 4.8 0 0 0 5 5.2 5.2 5.2 0 0 0 3.7 8.8c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 9 18.1V22"/>',
  layout:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-12 0v11"/>',
  database:
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}
const stack = [
  {
    title: "Front-end development",
    icon: "layout",
    items: [
      ["HTML5", "H5", "#b94c24"],
      ["CSS3", "CSS", "#235ba5"],
      ["JavaScript", "JS", "#e8c92d", "#202020"],
      ["TypeScript", "TS", "#3178c6"],
      ["React.js", "⚛", "#265b69"],
      ["Tailwind CSS", "TW", "#187b90"],
      ["Next.js", "N", "#333"],
    ],
  },
  {
    title: "Back-end development",
    icon: "code",
    items: [
      ["Node.js", "N", "#427b39"],
      ["Express.js", "Ex", "#434843"],
      ["Python", "Py", "#32658e"],
      ["FastAPI", "FA", "#087d70"],
      ["REST APIs", "API", "#61518d"],
    ],
  },
  {
    title: "Databases",
    icon: "database",
    items: [
      ["MySQL", "My", "#346b85"],
      ["PostgreSQL", "PG", "#385a8a"],
      ["MariaDB", "Ma", "#815d49"],
      ["Supabase", "S", "#18835b"],
    ],
  },
  {
    title: "Tools & integrations",
    icon: "layers",
    items: [
      ["Figma", "Fi", "#ad4c7c"],
      ["Google APIs", "G", "#3064b6"],
      ["AssemblyAI", "AA", "#5555ad"],
      ["OpenAI API", "AI", "#385c50"],
    ],
  },
  {
    title: "Development & operations",
    icon: "activity",
    items: [
      ["Git", "Git", "#b94c32"],
      ["GitHub", "GH", "#404842"],
      ["Docker", "D", "#2275b6"],
      ["Linux", "Lx", "#705a26"],
      ["AWS", "AWS", "#875b1d"],
      ["Vercel", "▲", "#333"],
      ["GitHub Actions", "GA", "#315fa9"],
      ["PM2", "PM", "#536c8b"],
    ],
  },
];
const techLogoFiles = {
  "HTML5": "html.png",
  "CSS3": "css.png",
  "JavaScript": "javascript.png",
  "TypeScript": "typescript.png",
  "React.js": "react.png",
  "Tailwind CSS": "tailwind.png",
  "Next.js": "nextjs.png",
  "Node.js": "nodejs.png",
  "Express.js": "express.png",
  "Python": "python.png",
  "FastAPI": "fastapi.png",
  "REST APIs": "restapi.png",
  "MySQL": "mysql.png",
  "PostgreSQL": "postgresql.png",
  "MariaDB": "mariadb.png",
  "Supabase": "supabase.png",
  "Figma": "figma.png",
  "Google APIs": "googleapi.png",
  "AssemblyAI": "assemblyai.png",
  "OpenAI API": "openai.png",
  "Git": "git.png",
  "GitHub": "github.png",
  "Docker": "docker.png",
  "Linux": "linux.png",
  "AWS": "aws.png",
  "Vercel": "vercel.png",
  "GitHub Actions": "githubactions.png",
  "PM2": "pm2.png",
};

renderIcons();
const root = document.documentElement,
  themeButton = document.getElementById("theme-toggle");
function applyTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.innerHTML = icon(dark ? "sun" : "moon");
  themeButton.setAttribute(
    "aria-label",
    `Switch to ${dark ? "light" : "dark"} theme`,
  );
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#0b0c0e"
    : "#ffffff";
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (e) {}
}
applyTheme(root.dataset.theme === "light" ? "light" : "dark");
themeButton.addEventListener("click", () =>
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark"),
);
const menu = document.getElementById("menu-toggle"),
  nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.innerHTML = icon(open ? "close" : "menu");
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus({preventScroll:true});
  }
});
const motion = matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("click",event=>{
  const path=event.composedPath();
  if(!path.includes(menu) && !path.includes(nav) && nav.classList.contains("open")) setMenu(false);
});
matchMedia("(max-width:790px)").addEventListener("change",()=>setMenu(false));
const navLinks=Array.from(nav.querySelectorAll("a"));
const sections=navLinks.map(link=>document.querySelector(link.hash));
let navFrame=0, current=-1;
function highlightNav(){
  navFrame=0;
  let selected=0;
  sections.forEach((s,i)=>{ if(s.getBoundingClientRect().top<=window.innerHeight*.32) selected=i; });
  if(scrollY + innerHeight >= document.documentElement.scrollHeight - 3) selected=sections.length-1;
  if(selected===current)return;
  current=selected;
  navLinks.forEach((a,i)=>i===selected?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
}
function queueNavHighlight() {
  if (!navFrame) navFrame=requestAnimationFrame(highlightNav);
}
for(const type of ["scroll","resize","pageshow","scrollend"])addEventListener(type,queueNavHighlight,{passive:true});
if ("ResizeObserver" in window) {
  const sectionObserver = new ResizeObserver(queueNavHighlight);
  sections.forEach(s=>sectionObserver.observe(s));
}
highlightNav();
let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
// Original synthesized ambient sound. No audio files, streaming or third-party music.
// Off on every visit; audio only starts after a deliberate visitor click.
let audio,
  master,
  notes = [],
  soundOn = false,
  soundBusy = false;
const soundButton = document.getElementById("sound-toggle");
async function startSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) throw new Error("Audio is unsupported");
  if (!audio || audio.state === "closed") {
    audio = new AudioContext();
    master = audio.createGain();
    master.gain.value = 0;
    master.connect(audio.destination);
    const lowpass = audio.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 700;
    lowpass.Q.value = 0.35;
    lowpass.connect(master);
    const frequencies = [130.813, 196, 261.626, 329.628];
    frequencies.forEach((f, i) => {
      const osc = audio.createOscillator();
      const level = audio.createGain();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      level.gain.value = 0.12 / (1 + i * 0.25);
      const lfo = audio.createOscillator();
      const depth = audio.createGain();
      lfo.frequency.value = 0.11 + i * 0.035;
      depth.gain.value = 0.035;
      lfo.connect(depth);
      depth.connect(level.gain);
      osc.connect(level);
      level.connect(lowpass);
      osc.start();
      lfo.start();
      notes.push(osc, lfo);
    });
  }
  await audio.resume();
  master.gain.cancelScheduledValues(audio.currentTime);
  master.gain.setTargetAtTime(CONFIG.soundVolume, audio.currentTime, 0.2);
}
function paintSound() {
  soundButton.innerHTML = icon(soundOn ? "volume" : "volume-off");
  soundButton.setAttribute("aria-pressed", String(soundOn));
  soundButton.setAttribute(
    "aria-label",
    soundOn ? "Disable sound" : "Enable sound",
  );
}
async function disableSound() {
  soundOn = false;
  paintSound();
  if (audio && master) {
    master.gain.setValueAtTime(0, audio.currentTime);
    await audio.suspend().catch(() => {});
  }
}
soundButton.addEventListener("click", async () => {
  if (soundBusy) return;
  soundBusy = true;
  try {
    if (soundOn) {
      await disableSound();
      toast("Ambient sound off");
    } else {
      await startSound();
      soundOn = true;
      paintSound();
      toast("Ambient sound on");
    }
  } catch (e) {
    await disableSound();
    toast("Sound is unavailable in this browser");
  } finally {
    soundBusy = false;
  }
});
document.addEventListener("visibilitychange", () => {
  if (!audio || !soundOn) return;
  if (document.hidden) audio.suspend().catch(() => {});
  else audio.resume().catch(() => disableSound());
});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('copy-email').addEventListener('click',async()=>{
  try {await navigator.clipboard.writeText(CONFIG.email);toast('Email address copied');}
  catch{
    const range=document.createRange();range.selectNodeContents(document.querySelector('.email-row a'));
    const s=getSelection();s.removeAllRanges();s.addRange(range);
    toast('Email selected. Use Copy to save it.');
  }
});
(() => {
  const CONTACT_ENDPOINT=CONFIG.contactEndpoint;
  if (CONTACT_ENDPOINT) document.querySelector('#contact-form button').textContent='Send message';
const form = document.getElementById("contact-form"),
  status = document.getElementById("form-status");
const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email);
let endpoint = null;
try {
  const u = new URL(CONTACT_ENDPOINT);
  if (u.protocol === "https:") endpoint = u.href;
} catch {}
status.textContent = endpoint
  ? "Your message will be submitted directly."
  : hasEmail
    ? "Opens your email app with a prepared message."
    : "Contact email not configured yet. Please use GitHub for now.";
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (endpoint) {
    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Send failed");
      status.textContent = "Message sent successfully.";
      form.reset();
    } catch {
      status.textContent =
        "Unable to send. Please try again or contact me via GitHub.";
    } finally {
      submit.disabled = false;
    }
    return;
  }
  if (!hasEmail) {
    status.textContent = "Email not configured. Please contact me via GitHub.";
    return;
  }
  const subject = String(data.get("subject")).replace(/[\r\n]/g, " ");
  const message = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  status.textContent =
    "Your email app should open. Review and send the message there.";
});

})();
