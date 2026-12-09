const playBtn = document.getElementById("play-btn");
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const gameMap = document.getElementById("game-map");
const player = document.getElementById("player");
const buildings = document.querySelectorAll(".building");

const dialogueBox = document.getElementById("dialogue-box");
const dialogueTitle = document.getElementById("dialogue-title");
const dialogueContent = document.getElementById("dialogue-content");
const closeDialogue = document.getElementById("close-dialogue");

// موقع اللاعب بالنسبة المئوية داخل الخريطة
let playerX = 48;
let playerY = 48;
const stepSize = 2.5;
let currentLang = "en";
let activeSectionKey = null;

// بيانات أقسام البورتفوليو (إنجليزي وعربي)
const sectionsData = {
  en: {
    about: {
      title: "ABOUT ME | CHARACTER STATS",
      html: `
        <p><strong>Ajwan Alrahili</strong> — Computer Science graduate from Taibah University (2021–2026), based in Madinah, Saudi Arabia.</p>
        <p>Passionate about 3D graphics, game development, and data analysis, with hands-on work in custom WebGL rendering, OBJ model loading, and interactive dashboards.</p>
        <a href="Ajwan_CV.pdf" download class="cv-link">📄 Download CV (PDF)</a>
      `,
    },
    projects: {
      title: "QUESTS & PROJECTS",
      html: `
        <div class="item-card">
          <strong>🏆 AstroTalk — Graduation Project (Sep 2025 – May 2026)</strong>
          <p>Interactive 3D solar system learning web application. Engineered custom WebGL rendering components to load and render OBJ 3D scenes dynamically and implemented texture mapping. Won <strong>1st Place</strong> among 53 graduation projects at Makeen Exhibition.</p>
          <div class="tags">
            <span class="tag">WebGL</span>
            <span class="tag">OBJ Loader</span>
            <span class="tag">Texture Mapping</span>
            <span class="tag">1st Place - Makeen</span>
          </div>
        </div>

        <div class="item-card">
          <strong>📊 Data Analyst — Bootcamp Project (May 2025)</strong>
          <p>Hash Plus Platform bootcamp focused on data cleaning, preprocessing, trend analysis, and building interactive Power BI KPI dashboards.</p>
          <div class="tags">
            <span class="tag">Power BI</span>
            <span class="tag">Excel</span>
            <span class="tag">Data Analysis</span>
          </div>
        </div>
      `,
    },
    skills: {
      title: "SKILL TREE & TROPHIES",
      html: `
        <div class="item-card">
          <strong>🛠️ Tech Stack</strong>
          <div class="tags">
            <span class="tag">WebGL</span>
            <span class="tag">Unity (Basic)</span>
            <span class="tag">JavaScript</span>
            <span class="tag">HTML5 / CSS3</span>
            <span class="tag">Java</span>
            <span class="tag">MySQL</span>
            <span class="tag">Power BI</span>
            <span class="tag">Excel</span>
            <span class="tag">Git</span>
            <span class="tag">LaTeX / Overleaf</span>
          </div>
        </div>

        <div class="item-card">
          <strong>🏅 Certifications & Achievements</strong>
          <p>• 1st Place Winner – Makeen Exhibition (53 Graduation Projects)<br>
- First Step in Game Development: GDD – Digital Giving Initiative (Apr 2025)<br>
- Data Analysis Bootcamp – Hash Plus Platform (May 2025)<br>
- Building With AI Workshop – Hash Plus & GDG Taibah University (May 2025)<br>
- Scientific Presentation Methods Workshop – Taibah University (Feb 2025)</p>
        </div>
      `,
    },
    contact: {
      title: "PARTY INVITE | CONTACT",
      html: `
        <p>Let's team up on game development, 3D graphics, or entry-level tech roles!</p>
        <p>
          📧 Email: <strong>ajwanalrhyly021@gmail.com</strong><br>
          💼 LinkedIn: <a href="https://www.linkedin.com/in/ajwan-mohammed-486854365" target="_blank" rel="noopener noreferrer">linkedin.com</a><br>
          📱 Phone: <strong>0556632387</strong>
        </p>
      `,
    },
  },
  ar: {
    about: {
      title: "نبذة عني | بيانات الشخصية",
      html: `
        <p><strong>أجوان الرحيلي</strong> — خريجة علوم حاسب من جامعة طيبة (2021–2026)، ومقيمة في المدينة المنورة، المملكة العربية السعودية.</p>
        <p>شغوفة بالرسومات ثلاثية الأبعاد، وتطوير الألعاب، وتحليل البيانات، مع خبرة عملية في بناء مشاهد WebGL، وتحميل مجسمات OBJ، وتصميم لوحات المعلومات التفاعلية.</p>
        <a href="Ajwan_CV.pdf" download class="cv-link">📄 تحميل السيرة الذاتية (PDF)</a>
      `,
    },
    projects: {
      title: "المهام والمشاريع",
      html: `
        <div class="item-card">
          <strong>🏆 مشروع أسترو توك (AstroTalk) — مشروع التخرج (سبتمبر 2025 – مايو 2026)</strong>
          <p>تطبيق ويب تعليمي تفاعلي ثلاثي الأبعاد للمجموعة الشمسية. عملت على تطوير مكونات عرض WebGL لتحميل وعرض مشاهد OBJ ثلاثية الأبعاد وتطبيق الإكساءات (Texture Mapping)، وحقق المشروع <strong>المركز الأول</strong> بين 53 مشروع تخرج في معرض مكين.</p>
          <div class="tags">
            <span class="tag">WebGL</span>
            <span class="tag">OBJ Loader</span>
            <span class="tag">Texture Mapping</span>
            <span class="tag">المركز الأول - مكين</span>
          </div>
        </div>

        <div class="item-card">
          <strong>📊 محللة بيانات — مشروع معسكر تدريبي (مايو 2025)</strong>
          <p>مشروع ضمن معسكر منصة هاش بلس ركز على تنظيف البيانات ومعالجتها، وتحليل الاتجاهات، وبناء لوحات مؤشرات أداء تفاعلية باستخدام Power BI.</p>
          <div class="tags">
            <span class="tag">Power BI</span>
            <span class="tag">Excel</span>
            <span class="tag">تحليل البيانات</span>
          </div>
        </div>
      `,
    },
    skills: {
      title: "شجرة المهارات والإنجازات",
      html: `
        <div class="item-card">
          <strong>🛠️ التقنيات والأدوات</strong>
          <div class="tags">
            <span class="tag">WebGL</span>
            <span class="tag">Unity (أساسيات)</span>
            <span class="tag">JavaScript</span>
            <span class="tag">HTML5 / CSS3</span>
            <span class="tag">Java</span>
            <span class="tag">MySQL</span>
            <span class="tag">Power BI</span>
            <span class="tag">Excel</span>
            <span class="tag">Git</span>
            <span class="tag">LaTeX / Overleaf</span>
          </div>
        </div>

        <div class="item-card">
          <strong>🏅 الشهادات والإنجازات</strong>
          <p>• المركز الأول – معرض مكين (من بين 53 مشروع تخرج)<br>
- الخطوة الأولى في تطوير الألعاب: GDD – مبادرة العطاء الرقمي (أبريل 2025)<br>
- معسكر تحليل البيانات – منصة هاش بلس (مايو 2025)<br>
- ورشة البناء بالذكاء الاصطناعي – هاش بلس و GDG جامعة طيبة (مايو 2025)<br>
- ورشة أساليب العرض العلمي – جامعة طيبة (فبراير 2025)</p>
        </div>
      `,
    },
    contact: {
      title: "دعوة فريق | تواصل معي",
      html: `
        <p>يسعدني التعاون في تطوير الألعاب، الرسومات ثلاثية الأبعاد، أو الفرص الوظيفية للمبتدئين في المجال التقني!</p>
        <p>
          📧 البريد الإلكتروني: <strong>ajwanalrhyly021@gmail.com</strong><br>
          💼 لينكدإن: <a href="https://www.linkedin.com/in/ajwan-mohammed-486854365" target="_blank" rel="noopener noreferrer">linkedin.com</a><br>
          📱 الجوال: <strong>0556632387</strong>
        </p>
      `,
    },
  },
};

// الانتقال من شاشة البداية إلى عالم اللعبة
playBtn.addEventListener("click", () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  updatePlayerPosition();
});

// تحديث مكان الشخصية على الخريطة
function updatePlayerPosition() {
  player.style.left = `${playerX}%`;
  player.style.top = `${playerY}%`;
  checkNearbyBuilding();
}

// فتح نافذة الحوار للقسم المختار
function openSection(sectionKey) {
  const data = sectionsData[currentLang]?.[sectionKey];
  if (!data) return;
  activeSectionKey = sectionKey;
  dialogueTitle.textContent = data.title;
  dialogueContent.innerHTML = data.html;
  dialogueBox.classList.remove("hidden");
}

// إغلاق نافذة الحوار
closeDialogue.addEventListener("click", () => {
  dialogueBox.classList.add("hidden");
  activeSectionKey = null;
});

// التحقق إذا اقترب اللاعب من مبنى
function checkNearbyBuilding() {
  const playerRect = player.getBoundingClientRect();
  const pCenterX = playerRect.left + playerRect.width / 2;
  const pCenterY = playerRect.top + playerRect.height / 2;

  buildings.forEach((building) => {
    const bRect = building.getBoundingClientRect();
    const bCenterX = bRect.left + bRect.width / 2;
    const bCenterY = bRect.top + bRect.height / 2;

    const distance = Math.hypot(pCenterX - bCenterX, pCenterY - bCenterY);
    if (distance < 95 && dialogueBox.classList.contains("hidden")) {
      openSection(building.dataset.section);
    }
  });
}

// الضغط المباشر على المباني بالماوس أو الجوال
buildings.forEach((building) => {
  building.addEventListener("click", () => {
    openSection(building.dataset.section);
  });
});

// الحركة بأسهم الكيبورد
window.addEventListener("keydown", (e) => {
  if (!gameScreen.classList.contains("active")) return;

  if (e.key === "Escape") {
    dialogueBox.classList.add("hidden");
    activeSectionKey = null;
    return;
  }

  if (!dialogueBox.classList.contains("hidden")) return;

  switch (e.key) {
    case "ArrowUp":
    case "w":
    case "W":
      playerY = Math.max(12, playerY - stepSize);
      break;
    case "ArrowDown":
    case "s":
    case "S":
      playerY = Math.min(86, playerY + stepSize);
      break;
    case "ArrowLeft":
    case "a":
    case "A":
      playerX = Math.max(8, playerX - stepSize);
      break;
    case "ArrowRight":
    case "d":
    case "D":
      playerX = Math.min(92, playerX + stepSize);
      break;
    default:
      return;
  }

  e.preventDefault();
  updatePlayerPosition();
});

function movePlayer(direction) {
  if (!gameScreen.classList.contains("active")) return;
  if (!dialogueBox.classList.contains("hidden")) return;

  if (direction === "up") playerY = Math.max(12, playerY - stepSize);
  if (direction === "down") playerY = Math.min(86, playerY + stepSize);
  if (direction === "left") playerX = Math.max(8, playerX - stepSize);
  if (direction === "right") playerX = Math.min(92, playerX + stepSize);

  updatePlayerPosition();
}

document.querySelectorAll(".ctrl-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    movePlayer(btn.dataset.dir);
  });
});

// التبديل بين العربية والإنجليزية
const langButtons = document.querySelectorAll(".lang-toggle");

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";

    langButtons.forEach((b) => {
      b.textContent = currentLang === "en" ? "🌐 عربي" : "🌐 EN";
    });

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.body.style.fontFamily =
      currentLang === "ar"
        ? "'Cairo', sans-serif"
        : "'Press Start 2P', monospace";

    document.querySelectorAll("[data-en]").forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    // إذا كانت نافذة الحوار مفتوحة، حدّث محتواها للغة الجديدة مباشرة
    if (activeSectionKey && !dialogueBox.classList.contains("hidden")) {
      openSection(activeSectionKey);
    }
  });
});
