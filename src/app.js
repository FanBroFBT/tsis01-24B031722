(function () {
  "use strict";

  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "tsis01-rollan-lang";
  var dictionaries = {};
  var currentLang = "en";

  function fetchDictionary(lang) {
    return fetch("i18n/" + lang + ".json")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Failed to load dictionary for " + lang);
        }
        return response.json();
      });
  }

  function applyDictionary(lang) {
    var dict = dictionaries[lang];
    if (!dict) {
      return;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-current", isActive ? "true" : "false");
    });

    currentLang = lang;

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* localStorage may be unavailable (private mode); ignore quietly */
    }
  }

  function setLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      return;
    }

    if (dictionaries[lang]) {
      applyDictionary(lang);
      return;
    }

    fetchDictionary(lang)
      .then(function (dict) {
        dictionaries[lang] = dict;
        applyDictionary(lang);
      })
      .catch(function (err) {
        console.error(err);
      });
  }

  function getInitialLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LANGS.indexOf(stored) !== -1) {
        return stored;
      }
    } catch (err) {
      /* ignore */
    }

    var browserLang = (navigator.language || "en").slice(0, 2);
    return SUPPORTED_LANGS.indexOf(browserLang) !== -1 ? browserLang : "en";
  }

  function setupLanguageSwitch() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function setupMobileMenu() {
    var toggle = document.querySelector('[data-testid="menu"]');
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupLanguageSwitch();
    setupMobileMenu();
    setLanguage(getInitialLanguage());
  });
})();
