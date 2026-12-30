/* JEC site — navigation, pending-document notices, small UI helpers (no dependencies) */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var hasMenu = document.querySelector(".has-menu");
  var navParent = document.querySelector(".nav-parent");
  var isMobile = function () { return window.matchMedia("(max-width: 960px)").matches; };

  /* --- mobile menu --- */
  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* --- "학술지 JECM" mega menu --- */
  if (hasMenu && navParent) {
    function openMenu() {
      hasMenu.classList.add("open");
      navParent.setAttribute("aria-expanded", "true");
    }
    function closeMenu() {
      hasMenu.classList.remove("open");
      hasMenu.dataset.pinned = "0";
      navParent.setAttribute("aria-expanded", "false");
    }
    navParent.addEventListener("click", function (e) {
      e.preventDefault();
      if (hasMenu.classList.contains("open")) {
        /* hover-opened on desktop: first click pins the menu, next click closes it */
        if (!isMobile() && hasMenu.dataset.pinned !== "1") {
          hasMenu.dataset.pinned = "1";
        } else {
          closeMenu();
        }
      } else {
        openMenu();
        hasMenu.dataset.pinned = "1";
      }
    });
    document.addEventListener("click", function (e) {
      if (!hasMenu.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMenu();
        if (header && header.classList.contains("nav-open")) {
          header.classList.remove("nav-open");
          if (navToggle) navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
    /* desktop: hover opens the menu; pointerleave closes it unless pinned */
    hasMenu.addEventListener("mouseenter", function () {
      if (!isMobile()) openMenu();
    });
    hasMenu.addEventListener("mouseleave", function () {
      if (!isMobile() && hasMenu.dataset.pinned !== "1") closeMenu();
    });
    /* keyboard focus inside the menu keeps it open on desktop */
    hasMenu.addEventListener("focusin", function () {
      if (!isMobile()) openMenu();
    });
    hasMenu.addEventListener("focusout", function (e) {
      if (!isMobile() && !hasMenu.contains(e.relatedTarget) && hasMenu.dataset.pinned !== "1") closeMenu();
    });
  }

  /* --- close mobile menu when a link is chosen --- */
  document.querySelectorAll(".nav-list a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (header && header.classList.contains("nav-open")) {
        header.classList.remove("nav-open");
        if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      }
      if (hasMenu) {
        hasMenu.classList.remove("open");
        hasMenu.dataset.pinned = "0";
        if (navParent) navParent.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* --- pending document links -> toast --- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }
  document.querySelectorAll("[data-pending]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var msg = el.getAttribute("data-pending-msg") ||
        "문서 준비 중입니다. 창간 규정 세트가 완성되면 이 페이지에서 바로 내려받을 수 있습니다.";
      showToast(msg);
    });
  });

  /* --- in-page anchor highlight for notice targets --- */
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.classList.add("is-target");
  }
})();
