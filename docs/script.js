const BROWSER_GUIDES = {
  chrome: {
    title: "نصب کُدکش در گوگل کروم",
    subtitle: "نصب سریع به صورت Unpacked (Manifest V3)",
    extUrl: "chrome://extensions",
    note: "",
    steps: [
      "فایل ZIP آخرین نسخه را از بخش Releases دانلود کرده و در یک پوشه استخراج (Extract) کنید.",
      "در نوار آدرس گوگل کروم عبارت chrome://extensions را باز کنید.",
      "در گوشه بالا، گزینه Developer mode (حالت توسعه‌دهنده) را فعال کنید.",
      "روی دکمه Load unpacked کلیک کرده و پوشه استخراج‌شده کُدکش را انتخاب کنید."
    ]
  },
  edge: {
    title: "نصب کُدکش در مایکروسافت اج",
    subtitle: "پشتیبانی کامل از Manifest V3 کرومیوم",
    extUrl: "edge://extensions",
    note: "",
    steps: [
      "فایل ZIP آخرین نسخه کُدکش را دانلود و از حالت فشرده خارج کنید.",
      "آدرس edge://extensions را در مرورگر Edge باز کنید.",
      "گزینه Developer mode را در منوی سمت چپ یا پایین صفحه روشن کنید.",
      "روی Load unpacked بزنید و پوشه افزونه را انتخاب کنید."
    ]
  },
  opera: {
    title: "نصب کُدکش در اپرا",
    subtitle: "سازگار با هسته کرومیوم اپرا",
    extUrl: "opera://extensions",
    note: "",
    steps: [
      "فایل ZIP افزونه کُدکش را دریافت و در یک پوشه استخراج کنید.",
      "صفحه opera://extensions را باز کرده و Developer mode را فعال کنید.",
      "روی Load unpacked کلیک کرده و پوشه کُدکش را انتخاب کنید."
    ]
  },
  firefox: {
    title: "اجرای کُدکش در موزیلا فایرفاکس",
    subtitle: "راهنمای تست و بارگذاری موقت در Firefox",
    extUrl: "about:debugging#/runtime/this-firefox",
    note: "توجه: نسخه ۱.۰.۰ کدکش بر پایه Manifest V3 (Service Worker) برای مرورگرهای کرومیوم بهینه‌سازی شده است. در فایرفاکس ۱۲۸+ می‌توانید از مسیر موقت زیر بارگذاری کنید.",
    steps: [
      "فایل ZIP پروژه را دانلود و در یک پوشه استخراج کنید.",
      "در فایرفاکس آدرس about:debugging#/runtime/this-firefox را باز کنید.",
      "روی دکمه Load Temporary Add-on کلیک کرده و فایل manifest.json را انتخاب کنید."
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initDemoPopup();
  initFaqAccordion();
  initInstallModal();
});

function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("codekesh-site-theme");
  const initial = saved === "dark" || saved === "light" ? saved : "light";

  applyTheme(initial);

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("codekesh-site-theme", next);
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(theme === "dark"));
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initDemoPopup() {
  const powerBtn = document.getElementById("demoPowerBtn");
  const powerText = document.getElementById("demoPowerText");
  const scanBtn = document.getElementById("demoScanBtn");
  const triggerBtn = document.getElementById("demoTriggerOtp");
  const otpValue = document.getElementById("demoOtpValue");
  const copyOtpBtn = document.getElementById("demoCopyOtpBtn");
  const decBtn = document.getElementById("demoDecBtn");
  const incBtn = document.getElementById("demoIncBtn");
  const delayVal = document.getElementById("demoDelayVal");
  const toast = document.getElementById("demoToast");

  let toastTimer = null;
  let delaySeconds = 5;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 1800);
  }

  powerBtn?.addEventListener("click", () => {
    const isOn = powerBtn.classList.toggle("is-on");
    powerBtn.setAttribute("aria-pressed", String(isOn));
    powerText.textContent = isOn ? "افزونه روشن" : "افزونه خاموش";
    showToast(isOn ? "افزونه آماده ورود خودکار است" : "افزونه موقتاً متوقف شد");
  });

  function simulateScan() {
    const randomOtp = String(Math.floor(100000 + Math.random() * 900000));
    otpValue.textContent = randomOtp;
    showToast(`کد ${randomOtp} از آی‌گپ دریافت شد`);
  }

  scanBtn?.addEventListener("click", simulateScan);
  triggerBtn?.addEventListener("click", simulateScan);

  copyOtpBtn?.addEventListener("click", async () => {
    const code = otpValue.textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    copyOtpBtn.textContent = "کپی شد";
    showToast(`کد ${code} کپی شد`);
    setTimeout(() => {
      copyOtpBtn.textContent = "کپی";
    }, 1400);
  });

  document.querySelectorAll(".demo-checkbox").forEach((input) => {
    input.addEventListener("change", () => {
      showToast(`تنظیم «${input.dataset.setting}» ذخیره شد`);
    });
  });

  decBtn?.addEventListener("click", () => {
    delaySeconds = Math.max(1, delaySeconds - 1);
    delayVal.textContent = String(delaySeconds);
    showToast(`تاخیر ورود روی ${delaySeconds} ثانیه تنظیم شد`);
  });

  incBtn?.addEventListener("click", () => {
    delaySeconds = Math.min(60, delaySeconds + 1);
    delayVal.textContent = String(delaySeconds);
    showToast(`تاخیر ورود روی ${delaySeconds} ثانیه تنظیم شد`);
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });
}

function initInstallModal() {
  const modal = document.getElementById("installModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalNote = document.getElementById("modalCompatNote");
  const modalSteps = document.getElementById("modalSteps");
  const modalExtUrl = document.getElementById("modalExtUrl");
  const copyExtUrlBtn = document.getElementById("copyExtUrlBtn");

  if (!modal) return;

  let lastFocusedEl = null;

  function openBrowserModal(browserKey) {
    const guide = BROWSER_GUIDES[browserKey] || BROWSER_GUIDES.chrome;
    lastFocusedEl = document.activeElement;

    modalTitle.textContent = guide.title;
    modalSubtitle.textContent = guide.subtitle;
    modalExtUrl.textContent = guide.extUrl;

    if (guide.note) {
      modalNote.textContent = guide.note;
      modalNote.hidden = false;
    } else {
      modalNote.hidden = true;
    }

    modalSteps.innerHTML = "";
    guide.steps.forEach((stepText) => {
      const li = document.createElement("li");
      li.textContent = stepText;
      modalSteps.appendChild(li);
    });

    modal.hidden = false;
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-browser]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBrowserModal(btn.dataset.browser);
    });
  });

  document.querySelectorAll("[data-open-download]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBrowserModal(btn.dataset.openDownload || "chrome");
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  copyExtUrlBtn.addEventListener("click", async () => {
    const urlText = modalExtUrl.textContent.trim();
    try {
      await navigator.clipboard.writeText(urlText);
    } catch {
      // Ignore clipboard failure
    }
    copyExtUrlBtn.textContent = "کپی شد!";
    setTimeout(() => {
      copyExtUrlBtn.textContent = "کپی آدرس";
    }, 1500);
  });
}
