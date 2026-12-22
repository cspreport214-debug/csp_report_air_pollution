// =========================================
// 1. LOGO & PROJECT DATA
// =========================================
const logoPath = "images/logo.jpg";

document.querySelectorAll(".nav-logo-img, .hero-logo-img, .footer-logo-img").forEach((img) => {
  img.src = logoPath;
});

const teamMembers = [
  { name: "CH.Uday Teja Reddy", role: "Field Survey & Data" },
  { name: "D.Vamsi Krishna", role: "Community Outreach" },
  { name: "D.Penchala Reddy", role: "Research & Analysis" },
  { name: "D.Chandu", role: "Web & Documentation" }
];

const insightsTopics = [
  { icon: "😷", title: "PM2.5", text: "Fine particles enter the lungs and bloodstream and are among the most harmful pollutants." },
  { icon: "🚗", title: "Vehicles", text: "Traffic exhaust is a major source of NO₂, CO and particulate matter." },
  { icon: "🔥", title: "Burning", text: "Open burning of waste and crop residue adds smoke and toxic gases." },
  { icon: "🏭", title: "Industry", text: "Factories and power plants release SO₂ and other pollutants if uncontrolled." },
  { icon: "🫁", title: "Health", text: "Linked to asthma, heart disease and reduced lung function, especially in children." },
  { icon: "🌳", title: "Solutions", text: "Trees, public transport, clean fuel and no open burning make a real difference." }
];

const progressWeeks = [
  { week: "Week 1–2", desc: "Topic selection, planning, and background research on air pollution." },
  { week: "Week 3–4", desc: "Field visits in Thamminapatnam and observing power plant emissions." },
  { week: "Week 5–6", desc: "Visiting Meenakshi Energy Limited and conducting community awareness sessions." },
  { week: "Week 7–8", desc: "Analysing survey findings, documenting results, and publishing this website." }
];

// Replace these filenames with your actual photos inside the images/ folder
const galleryPhotos = [
  {
    title: "Awareness session in kovur",
    desc: "Sharing an air pollution awareness poster with a local resident · 21 Oct 2026",
    img: "images/photo1.jpg"
  },
  {
    title: "Observing industries",
    desc: "Our team near the chimneys, kovur · 11 Oct 2026",
    img: "images/photo2.jpg"
  },
  {
    title: "kalyani industies",
    desc: "Team with plant staff at the main gate · 21 Oct 2026",
    img: "images/photo3.jpg"
  },
  {
    title: "Smoke from power plant ",
    desc: " emissions observed during our survey · 23 Oct 2026",
    img: "images/photo4.jpg"
  },
  {
    title: "Project discussion at college",
    desc: "Our team  at kalyani industries",
    img: "images/photo5.jpg"
  }
];

const conclusionCards = [
  { icon: "✅", border: "border-teal", iconClass: "icon-teal", title: "Key Achievement", text: "Raised community awareness about the sources and health risks of air pollution." },
  { icon: "📊", border: "border-orange", iconClass: "icon-orange", title: "What We Learned", text: "Real-world observation helps connect classroom knowledge to environmental health." },
  { icon: "🌱", border: "border-pink", iconClass: "icon-pink", title: "Way Forward", text: "Planting trees, reducing open burning, and promoting clean energy protect future generations." }
];

// =========================================
// 2. SPA NAVIGATION & BUTTON ACTIONS
// =========================================
const sections = document.querySelectorAll(".page-section");
const navButtons = document.querySelectorAll(".nav-btn");
const footerButtons = document.querySelectorAll(".footer-btn");
const jumpButtons = document.querySelectorAll(".action-jump");

function showSection(sectionId) {
  sections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === sectionId);
  });
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
  window.location.hash = sectionId;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (sectionId === "insights") {
    animateCounters();
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(btn.dataset.section);
  });
});

footerButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(btn.dataset.section);
  });
});

jumpButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    showSection(btn.dataset.target);
  });
});

document.getElementById("logoBtn").addEventListener("click", (e) => {
  e.preventDefault();
  showSection("home");
});

window.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash.replace("#", "");
  if (hash && document.getElementById(hash)) {
    showSection(hash);
  }
});

// =========================================
// 3. INSIGHTS: COUNTER ANIMATION & AQI SCALE
// =========================================
let countersAnimated = false;
function animateCounters() {
  if (countersAnimated) return;
  countersAnimated = true;

  document.querySelectorAll(".stat-num").forEach((el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = current + suffix;
      }
    }, 35);
  });
}

const aqiNote = document.getElementById("aqiNote");
document.querySelectorAll(".aqi-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    aqiNote.textContent = `${pill.textContent}: ${pill.dataset.info}`;
  });
});

// =========================================
// 4. RENDER TEAM, INSIGHTS, PROGRESS & CONCLUSION
// =========================================
const teamGrid = document.getElementById("teamGrid");
teamMembers.forEach((m) => {
  teamGrid.innerHTML += `
    <div class="card">
      <div class="card-icon">👤</div>
      <h3>${m.name}</h3>
      <p>${m.role}</p>
    </div>
  `;
});

const insightsGrid = document.getElementById("insightsGrid");
insightsTopics.forEach((t) => {
  insightsGrid.innerHTML += `
    <div class="card">
      <div class="card-icon">${t.icon}</div>
      <h3>${t.title}</h3>
      <p>${t.text}</p>
    </div>
  `;
});

const progressTimeline = document.getElementById("progressTimeline");
progressWeeks.forEach((w) => {
  progressTimeline.innerHTML += `
    <div class="timeline-item">
      <h4>${w.week}</h4>
      <p>${w.desc}</p>
    </div>
  `;
});

const conclusionGrid = document.getElementById("conclusionGrid");
conclusionCards.forEach((c) => {
  conclusionGrid.innerHTML += `
    <div class="about-card ${c.border}">
      <div class="about-icon ${c.iconClass}">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
    </div>
  `;
});

// =========================================
// 5. RENDER GALLERY PHOTOS & LIGHTBOX ACTIONS
// =========================================
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
let currentPhotoIndex = 0;

galleryPhotos.forEach((photo, index) => {
  const card = document.createElement("div");
  card.className = "gallery-card";
  card.innerHTML = `
    <div class="gallery-img-wrapper">
      <img src="${photo.img}" alt="${photo.title}" loading="lazy" />
    </div>
    <div class="gallery-card-body">
      <h3>${photo.title}</h3>
      <p>${photo.desc}</p>
    </div>
  `;
  card.addEventListener("click", () => openLightbox(index));
  galleryGrid.appendChild(card);
});

function openLightbox(index) {
  currentPhotoIndex = index;
  const photo = galleryPhotos[index];
  lightboxImg.src = photo.img;
  lightboxImg.alt = photo.title;
  lightboxTitle.textContent = photo.title;
  lightboxDesc.textContent = photo.desc;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function showPrevPhoto() {
  openLightbox((currentPhotoIndex - 1 + galleryPhotos.length) % galleryPhotos.length);
}

function showNextPhoto() {
  openLightbox((currentPhotoIndex + 1) % galleryPhotos.length);
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("prevPhoto").addEventListener("click", showPrevPhoto);
document.getElementById("nextPhoto").addEventListener("click", showNextPhoto);

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPrevPhoto();
  if (e.key === "ArrowRight") showNextPhoto();
});
