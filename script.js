/* Add your own images: save each one in the "images" folder using the file names below
   (or change the paths). If a file is missing, a placeholder is shown instead. */
const projects = [
  {
    cat: "Logo Design",
    title: "NVE Logo Design",
    image: "images/Logo 1st.png",
    desc: "Original logo design for NVE. A game controller combined with bold NVE letters. Blue swoosh for Speed and Connectivity, Orange swoosh for Energy and Excitement.",
  },
  {
    cat: "Poster Design - INTRAMS",
    title: "Intramurals Poster Design",
    image: "images/2nd.png",
    desc: "A poster design for our school Intramurals. Energetic, sporty, and bold layout to promote school spirit, teamwork, and competition. Features sports, school colors, and event details.",
  },
  {
    cat: "Mock-up Design",
    title: "NVE Mock-up Design",
    image: "images/3rd mock up.jpg",
    desc: "Realistic mock-up presentation of the NVE brand applied to real products like t-shirt, mug, business card, and packaging. Shows how the logo looks in real life.",
  },
  {
    cat: "Brand / Identity Logo",
    title: "NVE Brand Identity",
    image: "images/4th brand identity.jpg",
    desc: "Complete brand identity system for NVE. Includes logo variations, color palette, typography, and brand meaning. N = Innovation, V = Vision, E = Entertainment.",
  },
  {
    cat: "Brochure Design",
    title: "NVE Brand Logo Brochure",
    image: "images/5th brochure.png",
    desc: "A 6-panel brochure explaining the NVE brand. Includes About the Brand, Logo Concept, Controller Details, Colors & Symbols, and The NVE Idea.",
  },
  {
    cat: "Magazine Design - VOGUE",
    title: "NVE Vogue Magazine Cover",
    image: "images/6TH.png",
    desc: "A Vogue-style magazine cover design featuring me as the cover model. Professional fashion magazine layout with Vogue-style masthead, headlines, and cover story.",
  },
];

function placeholder(p, i) {
  const t = p.title.replace(/&/g, "&amp;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A1931"/><stop offset="1" stop-color="#16305a"/></linearGradient></defs>
  <rect width="1200" height="900" fill="url(#g)"/>
  <path d="M0 700 Q400 560 800 640 T1200 560 V900 H0Z" fill="#0066FF" opacity=".85"/>
  <path d="M0 780 Q420 660 820 730 T1200 680 V900 H0Z" fill="#FF8C00" opacity=".9"/>
  <text x="70" y="250" font-family="Poppins,Arial,sans-serif" font-weight="800" font-size="190" fill="#fff" opacity=".12">${String(i + 1).padStart(2, "0")}</text>
  <text x="70" y="390" font-family="Poppins,Arial,sans-serif" font-weight="800" font-size="64" fill="#fff">${t}</text>
  <text x="70" y="450" font-family="Poppins,Arial,sans-serif" font-weight="500" font-size="34" fill="#A9B8D2">Placeholder image. Replace with your design.</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const grid = document.getElementById("grid");
projects.forEach((p, i) => {
  p.ph = placeholder(p, i);
  p.src = p.image || p.ph;
  const b = document.createElement("button");
  b.className = "card";
  b.setAttribute("aria-label", "Open full image: " + p.title);
  b.innerHTML = `<img src="${p.src}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src=projects[${i}].ph">
    <div class="body"><div class="cat">${p.cat}</div><h3>${p.title}</h3><p>${p.desc.replace(/&/g, "&amp;")}</p><span class="open">View full image</span></div>`;
  b.addEventListener("click", () => openLB(p));
  grid.appendChild(b);
});

const lb = document.getElementById("lb"),
  lbimg = document.getElementById("lbimg");
let last = null;
function openLB(p) {
  last = document.activeElement;
  lbimg.onerror = () => {
    lbimg.onerror = null;
    lbimg.src = p.ph;
  };
  lbimg.src = p.src;
  lbimg.alt = p.title;
  document.getElementById("lbt").textContent = p.title;
  document.getElementById("lbd").textContent = p.desc;
  lb.classList.add("on");
  document.body.style.overflow = "hidden";
  document.getElementById("lbx").focus();
}
function closeLB() {
  lb.classList.remove("on");
  document.body.style.overflow = "";
  if (last) last.focus();
}
document.getElementById("lbx").addEventListener("click", closeLB);
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLB();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lb.classList.contains("on")) closeLB();
});

/* Page navigation: shows one page at a time (#home, #about, #projects, #style, #contact) */
const pages = ["home", "about", "projects", "style", "contact"];
function route() {
  let id = location.hash.slice(1);
  if (!pages.includes(id)) id = "home";
  pages.forEach((p) =>
    document.getElementById(p).classList.toggle("active", p === id),
  );
  document.querySelectorAll(".links a, .logo").forEach((a) => {
    if (a.getAttribute("href") === "#" + id)
      a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (lb.classList.contains("on")) closeLB();
  window.scrollTo({ top: 0, behavior: "instant" });
}
window.addEventListener("hashchange", route);
route();
