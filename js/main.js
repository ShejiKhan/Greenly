"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      header.classList.toggle("is-open");
    });
    header.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        header.classList.remove("is-open");
      }
    });
  }

  var form = document.getElementById("newsletter-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        if (typeof alert !== "undefined") alert("Thanks for subscribing! We'll be in touch.");
        input.value = "";
      }
    });
  }

  // Scroll-triggered animations: add .in-view when section enters viewport
  var sections = document.querySelectorAll(".scroll-animate");
  if (sections.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.1 }
    );
    sections.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Back to top button: show after scroll (throttled), scroll to top on click
  var backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    var scrollThreshold = 300;
    var ticking = false;
    var lastVisible = false;
    function updateBackToTop() {
      var visible = window.scrollY > scrollThreshold;
      if (visible !== lastVisible) {
        lastVisible = visible;
        backToTop.classList.toggle("visible", visible);
      }
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBackToTop);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
