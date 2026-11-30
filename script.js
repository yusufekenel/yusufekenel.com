// Yusuf Ekenel — portfolyo etkileşimleri
document.documentElement.classList.add("js");

// ===== Dil (TR / EN) =====
// Türkçe metinler doğrudan HTML'den okunur; burada yalnızca İngilizce karşılıklar durur.
const en = {
  "skip": "Skip to content",
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "cta.cv": "Download CV",
  "cta.projects": "See my work",
  "cta.contact": "Get in touch",

  "hero.eyebrow": "Management Information Systems · Iskenderun Technical University",
  "hero.title": "I build digital solutions that <em>connect space, data and people</em>.",
  "hero.lead": "Hi, I'm Yusuf. I develop augmented reality apps with Unity, measure interfaces with human-computer interaction methods, and I'm interested in cybersecurity and data analytics.",
  "hero.fact1": "indoor navigation",
  "hero.fact2k": "HCI",
  "hero.fact2": "usability audit",
  "hero.fact3": "tested on real devices",
  "hero.chip": "Open to internships and projects",

  "about.kicker": "01 — About",
  "about.title": "I combine technical knowledge with user experience.",
  "about.p1": "I'm a Management Information Systems student. I like to understand a problem from the user's point of view first, then turn it into a working, measurable product.",
  "about.p2": "In my recent projects I built an AR app that creates a digital twin of a library and guides people to shelves through the phone camera, and I audited a university website end to end with eye tracking and cognitive modelling.",
  "focus.ar.title": "AR & Unity",
  "focus.ar.text": "Digital twins, NavMesh route calculation and mobile AR experiences optimised for Android.",
  "focus.hci.title": "Human-Computer Interaction",
  "focus.hci.text": "Improving interfaces with data through heuristic evaluation, KLM, eye tracking and WCAG.",
  "focus.sec.title": "Cybersecurity",
  "focus.sec.text": "Network security and a defence-oriented mindset, backed by 290 hours of training and three certificates.",
  "focus.data.title": "Data & Digital Strategy",
  "focus.data.text": "Thinking about data analytics, consumer behaviour and digital marketing together.",

  "projects.kicker": "02 — Projects",
  "projects.title": "Selected work",
  "projects.sub": "Projects that start from a problem and end with a measurable result.",

  "case1.badge": "Augmented Reality",
  "case1.meta": "June 2026 · team of 2",
  "case1.videoCaption": "Demo: live guidance from the entrance to shelf 43-44 (51 s)",
  "case1.title": "AR Indoor Navigation for the ISTE Library",
  "case1.lead": "A Unity-based AR app that guides visitors to the shelf they are looking for through the phone camera, in a library where GPS doesn't work indoors.",
  "label.problem": "Problem",
  "label.solution": "Solution",
  "label.result": "Result",
  "case1.problem": "Finding a specific shelf in a growing library takes time, and GPS signal is lost inside the building.",
  "case1.solution": "The reading halls were scanned with Lidar/XGRID and turned into a digital twin on MultiSet. Unity NavMesh calculates the shortest route and arrows are drawn on the floor in the camera view.",
  "case1.result": "The Android APK was tested in the library on real devices; users reach the target shelf without losing tracking.",
  "case1.detailsTitle": "Engineering notes: problems and fixes",
  "case1.fix1a": "Model scale didn't match the real world",
  "case1.fix1b": "1 unit = 1 metre, 1:1 mapping",
  "case1.fix2a": "Arrows passed through shelves (Agent Radius 0.15)",
  "case1.fix2b": "Radius 0.35, NavMesh re-baked",
  "case1.fix3a": "Vulkan graphics API conflict",
  "case1.fix3b": "Switched to stable OpenGLES3",
  "case1.fix4a": "Build failed on a path with Turkish characters",
  "case1.fix4b": "ASCII root folder, cleared Gradle cache",
  "case1.fix5a": "No camera permission, endless \"Localizing…\"",
  "case1.fix5b": "Camera permission via custom AndroidManifest",

  "case2.chartTitle": "Time to reach the cafeteria menu (Task 1)",
  "case2.barKlm": "KLM ideal",
  "case2.barReal": "Real users",
  "unit.s": "s",
  "case2.chartNote": "About a 390% gap between the theoretical model and real performance.",
  "case2.stat1": "time to first fixation on the button (eye tracking)",
  "case2.stat2": "decision time per menu step (KLM: 1.35 s)",
  "case2.stat3": "personas · task scenarios",
  "case2.stat4": "recommended minimum contrast ratio",
  "case2.badge": "UX Research",
  "case2.meta": "May 2026 · team of 4",
  "case2.title": "iste.edu.tr Usability & Design Audit",
  "case2.lead": "A report auditing the university's website against Human-Computer Interaction standards, using expert review, cognitive modelling and eye-tracking lab data.",
  "label.method": "Method",
  "label.findings": "Findings",
  "label.recommend": "Recommendations",
  "case2.method": "Shneiderman's 8 golden rules, Nielsen's 10 heuristics, Norman's interaction cycle, Gestalt/PARC and WCAG 2.1 review; time estimates with KLM and CogTool; eye tracking and think-aloud protocol.",
  "case2.findings": "Menus nested four levels deep, search without feedback, an announcement slider that can't be paused, missing breadcrumbs and links placed too close together on mobile.",
  "case2.recommend": "Limit menu depth to two levels, name units in the users' language, drop all-caps headings and raise contrast to at least 4.5:1.",
  "case2.tag1": "Heuristic evaluation",
  "case2.tag2": "Eye tracking",
  "case2.tag3": "Personas",

  "case3.shot1": "Sign in",
  "case3.shot2": "Student list",
  "case3.shot3": "Staff view",
  "case3.shot4": "Resolved notice",
  "case3.shotNote": "Screens were captured with the app's demo data; names and records are examples.",
  "case3.badge": "In development",
  "case3.meta": "Oct 2026 – ongoing · team of 7",
  "case3.title": "Campus Issue Reporting System",
  "case3.lead": "A mobile app where students report broken equipment, cleaning or security issues on campus with a photo and location, and staff claim and resolve them. I'm responsible for the mobile app in the team.",
  "label.built": "What I built",
  "label.process": "How we work",
  "label.status": "Status",
  "case3.built": "Sign-in with an encrypted session, creating reports with photo + GPS location, lists that load as you scroll, the Claim / Resolve flow and category filter for staff, and \"your report was resolved\" notifications.",
  "case3.process": "Every feature is built test-first, in pull requests of at most 300 lines that go through code review. The app has more than 200 automated tests plus accessibility checks.",
  "case3.status": "The app works end to end with demo data and has been tried on a real phone. Work on the server connection and the live environment is ongoing.",

  "nav.future": "Future",
  "future.kicker": "03 — Future",
  "future.title": "What's next?",
  "future.sub": "Ideas I want to bring to life. They haven't started yet; they show where I want to go.",
  "future.badgePlan": "Planned",
  "future.badgeSide": "Outside my career",
  "future.p1.meta": "Follow-up to the library project",
  "future.p1.title": "AR Wayfinding for Airports",
  "future.p1.text": "Taking the system I built for the library to large airports, so travellers can find their gate, check-in desk or spots like cafés and restrooms through the phone camera. Finding your way in huge terminals like Istanbul Airport is hard; the goal is to guide passengers to their gate on the shortest route.",
  "future.tagTwin": "Digital twin",
  "future.p2.meta": "Automation",
  "future.p2.title": "Smart On-Duty Pharmacy System",
  "future.p2.text": "Finding an on-duty pharmacy in Turkey can still be hard. I want to build an automation that combines IoT, AI and blockchain to keep on-duty information automatic and reliable, and shows people the nearest open pharmacy.",
  "future.tagIot": "Internet of Things",
  "future.tagAi": "AI",
  "future.tagAuto": "Automation",
  "future.p3.meta": "Business idea",
  "future.p3.title": "Highway Drive Coffee",
  "future.p3.text": "I also have a goal outside software: opening drive-thru coffee stops on some highway routes, where people can grab a coffee without leaving their car.",
  "future.tagBiz": "Entrepreneurship",
  "future.tagRetail": "Retail",
  "future.note": "Photos: <a href=\"https://unsplash.com/photos/1cpiF66YKZU\" target=\"_blank\" rel=\"noopener\">Rob Wilson</a>, <a href=\"https://unsplash.com/photos/OmeKfkZIThI\" target=\"_blank\" rel=\"noopener\">Maria Vasiliki Kassou</a> and <a href=\"https://unsplash.com/photos/9XYBGmatejg\" target=\"_blank\" rel=\"noopener\">Joshua Wilson</a> / Unsplash.",

  "nav.experience": "Experience",
  "exp.kicker": "04 — Experience",
  "exp.title": "Experience & certificates",
  "exp.eduTitle": "Education",
  "exp.edu.meta": "2023 – 2027 (expected graduation)",
  "exp.edu.title": "Iskenderun Technical University",
  "exp.edu.dept": "Management Information Systems, BSc",
  "exp.rolesTitle": "Roles",
  "exp.role2.meta": "Oct 2026 – present",
  "exp.role2.title": "Mobile App Lead",
  "exp.role2.org": "Campus Issue Reporting System · 7-person project team",
  "exp.role2.text": "I develop the Android app with Flutter and work with the team through pull requests and code review.",
  "exp.role1.meta": "About 2 years",
  "exp.role1.title": "Social Media Manager",
  "exp.role1.org": "ISTE Esports Club",
  "exp.role1.text": "I managed the club's social media accounts and created event and promotional content.",
  "exp.role1.video": "A sample of my work: a promo video for a club event (22 s).",
  "exp.certsTitle": "Certificates",
  "cert1.title": "Cyber Security Expertise Training",
  "cert1.meta": "OZZ Academy · ICCW · 170 hours · 2026",
  "cert2.title": "Türkiye Cyber Homeland Program",
  "cert2.meta": "Ministry of Industry and Technology · Development Agencies · 2026",
  "cert3.title": "Cyber Security & Computer Networks Training",
  "cert3.meta": "Mudanya University Continuing Education Center · 120 hours · 2025",
  "cert4.title": "Canva Training",
  "cert4.meta": "Etkin Kampüs · Participation · 2025",
  "exp.certHint": "Click a certificate to enlarge it. ID numbers have been hidden.",

  "skills.kicker": "05 — Skills",
  "skills.title": "Toolbox",
  "skills.g1": "Development",
  "skills.g2": "UX & Research",
  "skills.g3": "Data & Digital",
  "skills.g4": "Cybersecurity",
  "skills.g5": "Languages",
  "skills.lang1": "Arabic · C1",
  "skills.lang2": "English · A2",
  "skills.secStat": "290 hours of training · 3 certificates",
  "skills.t1": "Usability testing",
  "skills.t2": "Eye tracking",
  "skills.t3": "Personas & scenarios",
  "skills.t4": "Data analytics",
  "skills.t5": "Network security",
  "skills.t6": "Digital strategy",
  "skills.t7": "Computer networks",
  "skills.t8": "Cybersecurity practice",
  "skills.t9": "Defence-oriented mindset",
  "skills.t10": "Social media management",

  "contact.kicker": "06 — Contact",
  "contact.title": "Let's build something together.",
  "contact.text": "Write to me about an internship, a project or just an idea; I'll get back to you as soon as I can.",
  "footer.top": "Back to top ↑"
};

const LANG_KEY = "ye-lang";
const langBtn = document.getElementById("langBtn");
const i18nNodes = document.querySelectorAll("[data-i18n]");
const tr = {};

i18nNodes.forEach((node) => {
  const key = node.dataset.i18n;
  if (!(key in tr)) tr[key] = node.innerHTML;
});

function applyLang(lang) {
  const dict = lang === "en" ? en : tr;
  i18nNodes.forEach((node) => {
    const value = dict[node.dataset.i18n];
    if (value !== undefined) node.innerHTML = value;
  });
  document.documentElement.lang = lang;
  langBtn.textContent = lang === "en" ? "TR" : "EN";
  langBtn.setAttribute("aria-label", lang === "en" ? "Türkçeye geç" : "Switch to English");
  document.title = lang === "en" ? "Yusuf Ekenel | Portfolio" : "Yusuf Ekenel | Portfolyo";
}

function readLang() {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch (e) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    // Depolama kapalıysa dil yalnızca bu oturumda geçerli olur.
  }
}

let currentLang = readLang() === "en" ? "en" : "tr";
if (currentLang === "en") applyLang("en");

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "tr" ? "en" : "tr";
  applyLang(currentLang);
  saveLang(currentLang);
});

// ===== Mobil menü =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ===== Kaydırınca üst çubuk =====
const topbar = document.getElementById("topbar");
function onScroll() {
  topbar.classList.toggle("scrolled", window.scrollY > 12);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ===== Görünür olunca beliren öğeler =====
const revealNodes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

// ===== Menüde etkin bölüm =====
const navLinks = [...nav.querySelectorAll("a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  // Son bölüm kısa olduğu için sayfanın sonuna gelince onu etkin yap.
  window.addEventListener(
    "scroll",
    () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (!atBottom) return;
      navLinks.forEach((link, index) => link.classList.toggle("active", index === navLinks.length - 1));
    },
    { passive: true }
  );
}

// ===== Sertifika büyütme =====
const certDialog = document.getElementById("certDialog");
const certDialogImg = document.getElementById("certDialogImg");

document.querySelectorAll("[data-cert]").forEach((card) => {
  card.addEventListener("click", () => {
    certDialogImg.src = card.dataset.cert;
    certDialogImg.alt = card.querySelector("strong").textContent;
    if (typeof certDialog.showModal === "function") {
      certDialog.showModal();
    } else {
      window.open(card.dataset.cert, "_blank", "noopener");
    }
  });
});

document.getElementById("certClose").addEventListener("click", () => certDialog.close());
certDialog.addEventListener("click", (event) => {
  if (event.target === certDialog) certDialog.close();
});

// ===== Yıl =====
document.getElementById("year").textContent = new Date().getFullYear();
