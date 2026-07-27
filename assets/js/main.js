/* SSI Group — main.js
   Vanilla JS: navigation, scroll reveals, hero parallax, card tilt, gallery lightbox.
   All motion is transform/opacity only and respects prefers-reduced-motion. */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Dropdown menus (click/tap + keyboard; hover handled in CSS) ---------- */
  document.querySelectorAll(".site-nav li.has-sub > a").forEach(function (link) {
    link.addEventListener("click", function (e) {
      var li = link.parentElement;
      var isDesktopHover = finePointer.matches && !siteNav.classList.contains("open");
      // On touch / mobile panel: first activation opens the submenu instead of navigating.
      if (!isDesktopHover && !li.classList.contains("open")) {
        e.preventDefault();
        document.querySelectorAll(".site-nav li.has-sub.open").forEach(function (other) {
          if (other !== li) {
            other.classList.remove("open");
            other.querySelector("a").setAttribute("aria-expanded", "false");
          }
        });
        li.classList.add("open");
        link.setAttribute("aria-expanded", "true");
      }
    });
    link.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        var li = link.parentElement;
        li.classList.add("open");
        link.setAttribute("aria-expanded", "true");
        var first = li.querySelector(".sub-menu a");
        if (first) first.focus();
      }
      if (e.key === "Escape") {
        link.parentElement.classList.remove("open");
        link.setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-nav") && !e.target.closest(".nav-toggle")) {
      document.querySelectorAll(".site-nav li.has-sub.open").forEach(function (li) {
        li.classList.remove("open");
        li.querySelector("a").setAttribute("aria-expanded", "false");
      });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".site-nav li.has-sub.open").forEach(function (li) {
        li.classList.remove("open");
        li.querySelector("a").setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window && !reducedMotion.matches) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Hero parallax (transform-only, rAF-throttled) ---------- */
  var parallaxImgs = document.querySelectorAll(".parallax-img");
  if (parallaxImgs.length && !reducedMotion.matches) {
    var ticking = false;
    var updateParallax = function () {
      ticking = false;
      parallaxImgs.forEach(function (img) {
        var rect = img.closest(".dev-hero, .billboard, .page-band, header, section").getBoundingClientRect();
        var progress = Math.max(-1, Math.min(1, rect.top / Math.max(1, window.innerHeight)));
        img.style.transform = "translateY(" + (-progress * 26).toFixed(1) + "px)";
      });
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* ---------- 3D tilt on billboard cards ---------- */
  if (finePointer.matches && !reducedMotion.matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      var raf = null;
      card.style.perspective = "1200px";
      card.addEventListener("pointermove", function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = "rotateX(" + (-y * 3.2).toFixed(2) + "deg) rotateY(" + (x * 3.2).toFixed(2) + "deg)";
        });
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
    });
  }

  /* ---------- Galleries + shared lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector(".lightbox__img");
    var lbCaption = lightbox.querySelector(".lightbox__caption");
    var currentSet = [];
    var currentIndex = 0;
    var lastTrigger = null;

    var show = function (i) {
      currentIndex = (i + currentSet.length) % currentSet.length;
      var item = currentSet[currentIndex];
      lbImg.src = item.full;
      lbImg.alt = item.alt;
      lbCaption.textContent = currentIndex + 1 + " / " + currentSet.length;
      // Preload neighbours for snappy arrows.
      [currentIndex + 1, currentIndex - 1].forEach(function (n) {
        var it = currentSet[(n + currentSet.length) % currentSet.length];
        if (it && !it._pre) {
          it._pre = new Image();
          it._pre.src = it.full;
        }
      });
    };

    var openLightbox = function (set, index, trigger) {
      currentSet = set;
      lastTrigger = trigger || null;
      show(index);
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    };
    var closeLightbox = function () {
      if (typeof lightbox.close === "function" && lightbox.open) {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
      }
    };
    lightbox.addEventListener("close", function () {
      lbImg.src = "";
      if (lastTrigger) lastTrigger.focus();
    });
    lightbox.querySelector(".lightbox__btn--close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lightbox__btn--prev").addEventListener("click", function () {
      show(currentIndex - 1);
    });
    lightbox.querySelector(".lightbox__btn--next").addEventListener("click", function () {
      show(currentIndex + 1);
    });
    lightbox.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(currentIndex - 1);
      if (e.key === "ArrowRight") show(currentIndex + 1);
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("lightbox__stage")) closeLightbox();
    });

    var buildSet = function (gallery) {
      return Array.prototype.map.call(gallery.querySelectorAll("[data-full]"), function (el) {
        return { full: el.getAttribute("data-full"), alt: el.querySelector("img") ? el.querySelector("img").alt : "" };
      });
    };

    document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
      var set = buildSet(gallery);
      gallery.querySelectorAll("[data-full]").forEach(function (el, i) {
        el.addEventListener("click", function () {
          openLightbox(set, i, el);
        });
      });
    });

    /* Hero featured image + thumb strip (Imbali complex gallery) */
    document.querySelectorAll("[data-hero-gallery]").forEach(function (hero) {
      var featured = hero.querySelector(".dev-hero__featured");
      var buttons = hero.querySelectorAll(".hero-thumbs button");
      var set = Array.prototype.map.call(buttons, function (b) {
        return { full: b.getAttribute("data-full"), alt: b.getAttribute("data-alt") || "" };
      });
      var idx = 0;
      buttons.forEach(function (b, i) {
        b.addEventListener("click", function () {
          idx = i;
          featured.src = b.getAttribute("data-full");
          featured.alt = b.getAttribute("data-alt") || "";
          buttons.forEach(function (o) {
            o.removeAttribute("aria-current");
          });
          b.setAttribute("aria-current", "true");
        });
      });
      var featBtn = hero.querySelector(".dev-hero__zoom");
      if (featBtn) {
        featBtn.addEventListener("click", function () {
          openLightbox(set, idx, featBtn);
        });
      }
    });
  }
})();
