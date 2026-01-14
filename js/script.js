document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let index = 0;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));
    slides[i].classList.add("active");
    dots[i].classList.add("active");
  }

  if (nextBtn && prevBtn) {
    nextBtn.onclick = () => {
      index = (index + 1) % slides.length;
      showSlide(index);
    };

    prevBtn.onclick = () => {
      index = (index - 1 + slides.length) % slides.length;
      showSlide(index);
    };
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      showSlide(i);
    });
  });

  setInterval(() => {
    if (nextBtn) nextBtn.click();
  }, 4000);
});

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const backdrop = document.querySelector(".backdrop");

  if (hamburger && navLinks && backdrop) {
    hamburger.onclick = () => {
      navLinks.classList.toggle("open");
      backdrop.classList.toggle("show");
    };

    backdrop.onclick = () => {
      navLinks.classList.remove("open");
      backdrop.classList.remove("show");
    };
  }
});

const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

scrollBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(d => {
  d.addEventListener('click', e => {
    e.stopPropagation();
    d.classList.toggle('open');
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openAccessibility");
  const closeBtn = document.getElementById("closeAccessibility");
  const modal = document.getElementById("accessibilityModal");
  const backdrop = document.querySelector(".backdrop");

  // Tombol
  const btnZoomIn = document.getElementById("zoomIn");
  const btnZoomOut = document.getElementById("zoomOut");
  const btnCursor = document.getElementById("cursorBig");
  const btnInvert = document.getElementById("invert");
  const btnContrast = document.getElementById("contrast");
  const btnBright = document.getElementById("brightness");
  const btnGray = document.getElementById("grayscale");
  const btnReset = document.getElementById("reset");

  // State zoom (root font-size via data-zoom)
  const html = document.documentElement;
  let zoomLevels = [80, 90, 100, 110, 120];
  let zoomIndex = zoomLevels.indexOf(100);

  function openModal() {
    modal.classList.add("show");
    backdrop.classList.add("show", "modal-backdrop");
    modal.setAttribute("aria-hidden", "false");
    // Fokus pertama tombol
    btnZoomIn.focus();
  }
  function closeModal() {
    modal.classList.remove("show");
    backdrop.classList.remove("modal-backdrop");
    // Jika backdrop dipakai juga untuk nav, tetap toggle show sesuai nav
    backdrop.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    openBtn.focus();
  }

  // Open/Close
  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", () => {
    if (modal.classList.contains("show")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) closeModal();
  });

  // Actions
  btnZoomIn?.addEventListener("click", () => {
    if (zoomIndex < zoomLevels.length - 1) zoomIndex++;
    html.setAttribute("data-zoom", String(zoomLevels[zoomIndex]));
  });
  btnZoomOut?.addEventListener("click", () => {
    if (zoomIndex > 0) zoomIndex--;
    html.setAttribute("data-zoom", String(zoomLevels[zoomIndex]));
  });

  btnCursor?.addEventListener("click", () => {
    html.classList.toggle("acc-cursor");
  });
  btnInvert?.addEventListener("click", () => {
    html.classList.toggle("acc-invert");
  });
  btnContrast?.addEventListener("click", () => {
    html.classList.toggle("acc-contrast");
  });
  btnBright?.addEventListener("click", () => {
    html.classList.toggle("acc-bright");
  });
  btnGray?.addEventListener("click", () => {
    html.classList.toggle("acc-gray");
  });

  btnReset?.addEventListener("click", () => {
    html.removeAttribute("data-zoom");
    html.classList.remove("acc-cursor","acc-invert","acc-contrast","acc-bright","acc-gray");
    zoomIndex = zoomLevels.indexOf(100);
  });
});