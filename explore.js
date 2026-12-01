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

const welcomeDate = document.querySelector("#welcome-date");
const welcomeDatePreview = document.querySelector("#welcome-date-preview");

if (welcomeDate && welcomeDatePreview) {
  welcomeDate.addEventListener("change", () => {
    if (!welcomeDate.value) {
      welcomeDatePreview.textContent = "";
      return;
    }

    const [year, month, day] = welcomeDate.value.split("-").map(Number);
    const selectedDate = new Date(Date.UTC(year, month - 1, day));
    welcomeDatePreview.textContent =
      `Local preview: ${new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
      }).format(selectedDate)}. This does not change the official date.`;
  });
}

const experienceDialog = document.querySelector("#experience-detail-dialog");
const experienceButtons = document.querySelectorAll(".explore-experience-card .experience-card-cta");
const experienceCloseButton = document.querySelector(".experience-detail-close");
const experienceBackButton = document.querySelector(".experience-detail-back");
const detailCategory = document.querySelector("#experience-detail-category");
const detailTitle = document.querySelector("#experience-detail-title");
const detailDescription = document.querySelector("#experience-detail-description");
const detailHighlights = document.querySelector("#experience-detail-highlights");
const detailArtwork = document.querySelector("#experience-detail-art");
const detailGallery = document.querySelector("#experience-detail-gallery");
let experienceOpener = null;

experienceButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".explore-experience-card");
    const highlights = card.dataset.highlights.split("|");
    const cardArtwork = card.querySelector(".experience-card-visual");

    experienceOpener = button;
    detailCategory.textContent = card.dataset.category;
    detailTitle.textContent = card.querySelector("h3").textContent;
    detailDescription.textContent = card.dataset.detail;
    detailHighlights.replaceChildren(
      ...highlights.map(highlight => {
        const item = document.createElement("li");
        item.textContent = highlight;
        return item;
      })
    );

    detailArtwork.className =
      `experience-detail-art event-art ${card.dataset.art}`;
    detailArtwork.querySelector(".event-art-glyph").textContent =
      cardArtwork.querySelector(".event-art-glyph").textContent;
    detailArtwork.querySelector(".event-art-label").textContent =
      cardArtwork.querySelector(".event-art-label").textContent;

    detailGallery.replaceChildren(
      ...highlights.map(highlight => {
        const tile = document.createElement("figure");
        const icon = document.createElement("span");
        const caption = document.createElement("span");

        tile.className = `experience-gallery-tile event-art ${card.dataset.art}`;
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = cardArtwork.querySelector(".event-art-glyph").textContent;
        caption.textContent = highlight;
        tile.append(icon, caption);
        return tile;
      })
    );

    experienceDialog.showModal();
  });
});

function closeExperienceDialog() {
  if (experienceDialog.open) experienceDialog.close();
}

experienceCloseButton.addEventListener("click", closeExperienceDialog);
experienceBackButton.addEventListener("click", closeExperienceDialog);

experienceDialog.addEventListener("click", event => {
  if (event.target === experienceDialog) closeExperienceDialog();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && experienceDialog.open) {
    closeExperienceDialog();
  }
});

experienceDialog.addEventListener("close", () => {
  if (experienceOpener instanceof HTMLElement) experienceOpener.focus();
});
