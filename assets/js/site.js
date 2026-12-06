(function () {
  const THEME_KEY = "giihan_theme";
  const LANG_KEY = "giihan_lang";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.textContent = theme === "light" ? "Dark" : "Light";
    });
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "ko");
    localStorage.setItem(LANG_KEY, lang);
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = lang === "en" ? "KR" : "EN";
    });
    document.querySelectorAll("[data-ko][data-en]").forEach((el) => {
      const val = el.getAttribute(lang === "en" ? "data-en" : "data-ko");
      if (val !== null) {
        if (el.hasAttribute("data-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });
    window.dispatchEvent(new CustomEvent("giihan:langchange", { detail: { lang } }));
  }

  function showToast(msg) {
    let toast = document.getElementById("giihan-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "giihan-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  window.giihanSite = {
    getLang: () => localStorage.getItem(LANG_KEY) || "ko",
    showToast,
  };

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    const savedLang = localStorage.getItem(LANG_KEY) || "ko";
    applyTheme(savedTheme);
    applyLang(savedLang);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "dark";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    });

    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-lang") || "ko";
        applyLang(cur === "ko" ? "en" : "ko");
      });
    });

    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-copy-email") || "giuliano0313@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
          const lang = document.documentElement.getAttribute("data-lang") || "ko";
          showToast(lang === "en" ? `Copied: ${email}` : `이메일이 복사되었습니다: ${email}`);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  });
})();
