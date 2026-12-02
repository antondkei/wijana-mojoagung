// Reveal Animations
document.addEventListener("DOMContentLoaded", function () {
  // Pengaturan deteksi: elemen akan memicu animasi saat 15% bagiannya sudah terlihat di layar
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Tambahkan class is-visible untuk memicu CSS
        entry.target.classList.add("is-visible");

        // Hentikan observasi setelah animasi berjalan sekali agar tidak berulang-ulang mengganggu mata
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Cari semua elemen yang memiliki class reveal atau stagger-group
  const revealElements = document.querySelectorAll(".reveal, .stagger-group");
  revealElements.forEach(el => observer.observe(el));
});

// CInematic Reveal Animations
document.addEventListener("DOMContentLoaded", function () {
  // Pengaturan deteksi: elemen akan memicu animasi saat 15% bagiannya sudah terlihat di layar
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Tambahkan class is-visible untuk memicu CSS
        entry.target.classList.add("is-visible");

        // Hentikan observasi setelah animasi berjalan sekali agar tidak berulang-ulang mengganggu mata
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Cari semua elemen yang memiliki class reveal atau stagger-group
  const revealElements = document.querySelectorAll(".cine-reveal, .cine-stagger-group");
  revealElements.forEach(el => observer.observe(el));
});

// Bounce Animations

// =========================================
// TK BOUNCE REVEAL ANIMATIONS
// =========================================

document.addEventListener("DOMContentLoaded", function () {

  const tkWrapper = document.querySelector("#wimo");

  // Jalankan hanya jika halaman TK ditemukan
  if (!tkWrapper) return;

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);

      }

    });

  }, observerOptions);

  // Hanya elemen Bounce Reveal di dalam #wimo
  const bounceElements = tkWrapper.querySelectorAll(
    ".reveal-bounce, .stagger-bounce"
  );

  bounceElements.forEach(el => observer.observe(el));

});


/* =========================================
   TUITION LEVEL TABS
========================================= */


document.addEventListener("DOMContentLoaded", function () {
  const tuitionPage = document.querySelector(".tuition-page");
  if (!tuitionPage) return;

  const tabs = tuitionPage.querySelectorAll(".tuition-tab");
  const panels = tuitionPage.querySelectorAll(".tuition-tab-panel");

  function activateTab(selectedTab, moveFocus = false) {
    const targetLevel = selectedTab.dataset.level;

    tabs.forEach(tab => {
      const isActive = tab === selectedTab;

      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    panels.forEach(panel => {
      const isActive = panel.id === `panel-${targetLevel}`;

      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);
    });

    if (moveFocus) selectedTab.focus();
  }

  function activateFromURL() {
    const level = window.location.hash.replace("#", "").toLowerCase();

    const selectedTab =
      tuitionPage.querySelector(`.tuition-tab[data-level="${level}"]`) ||
      tuitionPage.querySelector('.tuition-tab[data-level="sd"]');

    if (selectedTab) activateTab(selectedTab);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      activateTab(tab);

      const newURL = `#${tab.dataset.level}`;

      if (window.location.hash !== newURL) {
        history.pushState(null, "", newURL);
      }
    });

    tab.addEventListener("keydown", event => {
      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });

  // Membaca jenjang dari URL saat halaman pertama kali dibuka
  activateFromURL();

  // Mendukung tombol Back dan Forward pada browser
  window.addEventListener("popstate", activateFromURL);
});

/* =====================================================
   SD IMAGE SKELETON CONTROLLER
   Lightweight + Smooth Decode Reveal
===================================================== */

(function () {
  const containers = document.querySelectorAll('#wimo .sd-image-loading');
  if (!containers.length) return;

  function revealImage(container, img) {
    if (typeof img.decode === 'function') {
      img.decode()
        .catch(function () { })
        .finally(function () {
          container.classList.add('is-loaded');
        });
    } else {
      container.classList.add('is-loaded');
    }
  }

  function handleError(container) {
    container.classList.add('is-error');
  }

  containers.forEach(function (container) {
    const img = container.querySelector('img');
    if (!img) return;

    if (img.complete) {
      if (img.naturalWidth > 0) {
        revealImage(container, img);
      } else {
        handleError(container);
      }
      return;
    }

    img.addEventListener('load', function () {
      revealImage(container, img);
    }, { once: true });

    img.addEventListener('error', function () {
      handleError(container);
    }, { once: true });
  });
})();
