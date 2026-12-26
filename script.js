document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  //test mdec
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy email buttons with toast feedback
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Interactive profile card preview
  const photoBox = document.getElementById("demoPhotoBox");
  const nextSlideBtn = document.getElementById("nextSlideBtn");
  const promptEl = document.getElementById("demoPrompt");
  if (photoBox && nextSlideBtn && promptEl) {
    const slides = [
      {
        bg: "linear-gradient(155deg, #a33a52 0%, #7b0d2b 58%, #3c0615 100%)",
        prompt:
          "Weekend street-food explorer who loves Sunday morning walks, good cinema, and honest conversations.",
      },
      {
        bg: "linear-gradient(155deg, #8e3b46 0%, #5c162e 55%, #2b0915 100%)",
        prompt:
          "Looking for someone kind, grounded, and excited to build something genuine together.",
      },
      {
        bg: "linear-gradient(155deg, #b88b52 0%, #7b0d2b 65%, #3d0817 100%)",
        prompt:
          "Coffee over cocktails, family dinners, and spontaneous coastal drives whenever the schedule clears.",
      },
    ];
    let idx = 0;
    const bars = photoBox.querySelectorAll(".story-bars .bar");

    nextSlideBtn.addEventListener("click", () => {
      idx = (idx + 1) % slides.length;
      photoBox.style.background = slides[idx].bg;
      promptEl.textContent = slides[idx].prompt;
      bars.forEach((bar, i) => {
        bar.classList.toggle("active", i === idx);
      });
    });
  }
});
