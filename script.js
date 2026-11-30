
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const navigationOverlay = document.querySelector(".nav-overlay");

function setNavigationOpen(isOpen) {
  navigation.classList.toggle("active", isOpen);
  navigationOverlay.hidden = !isOpen;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  document.body.classList.toggle("menu-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setNavigationOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigationOverlay.addEventListener("click", () => setNavigationOpen(false));

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setNavigationOpen(false);
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100 && menuButton.getAttribute("aria-expanded") === "true") {
    setNavigationOpen(false);
  }
});

const primaryLinks = navigation.querySelectorAll('a[href^="#"]');
const observedSections = Array.from(primaryLinks)
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter((section, index, sections) => section && sections.indexOf(section) === index);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const activeEntry = entries
      .filter(entry => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

    if (!activeEntry) return;

    primaryLinks.forEach(link => {
      if (
        link.getAttribute("href") === `#${activeEntry.target.id}` &&
        !link.hasAttribute("data-nav-alias")
      ) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, {
    rootMargin: "-25% 0px -60% 0px",
    threshold: [0, 0.2, 0.5]
  });

  observedSections.forEach(section => sectionObserver.observe(section));
}

// Carnival countdown: 29 December 2026
const eventDate = new Date("December 29, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    document.querySelector(".countdown-box > p").textContent =
      "THE CARNIVAL CELEBRATION IS HERE!";

    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Reveal animation while scrolling
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

const galleryDialog = document.querySelector("#gallery-lightbox");
const galleryTriggers = document.querySelectorAll(
  ".gallery-trigger, .gallery-view-button"
);
const galleryCloseButton = document.querySelector(".gallery-lightbox-close");
let galleryOpener = null;

if (galleryDialog && galleryCloseButton && galleryTriggers.length > 0) {
  galleryTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      galleryOpener = trigger;
      galleryDialog.showModal();
    });
  });

  galleryCloseButton.addEventListener("click", () => galleryDialog.close());

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && galleryDialog.open) {
      galleryDialog.close();
    }
  });

  galleryDialog.addEventListener("click", event => {
    if (event.target === galleryDialog) galleryDialog.close();
  });

  galleryDialog.addEventListener("close", () => {
    if (galleryOpener instanceof HTMLElement) galleryOpener.focus();
  });
}

const newsletterForm = document.querySelector(".newsletter-form");
const newsletterStatus = document.querySelector(".newsletter-status");

if (newsletterForm && newsletterStatus) {
  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();
    newsletterStatus.textContent =
      "Your email is valid, but newsletter signup is not connected yet.";
  });
}
