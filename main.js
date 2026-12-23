(function () {
  const root = document.documentElement;
  const nav = document.querySelector(".site-nav");
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const themeBtn = document.querySelector(".theme-btn");
  const heroCopy = document.querySelector(".hero-copy");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light appearance" : "Switch to dark appearance"
      );
    }
  }

  setTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function onScroll() {
    if (nav) {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    }

    if (!reduceMotion && heroCopy) {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      heroCopy.style.opacity = String(1 - progress * 0.82);
      heroCopy.style.transform = "translateY(" + progress * 36 + "px) scale(" + (1 - progress * 0.05) + ")";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const observed = document.querySelectorAll(".reveal, .shot");
  if (reduceMotion) {
    observed.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.22, rootMargin: "0px 0px -8% 0px" }
  );

  observed.forEach(function (el) {
    observer.observe(el);
  });
})();
