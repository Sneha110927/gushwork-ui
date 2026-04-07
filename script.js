const stickyBar = document.getElementById("stickyBar");
const heroGrid = document.getElementById("heroGrid");
const stage = document.getElementById("carouselStage");
const mainImage = document.getElementById("mainImage");
const zoomPreview = document.getElementById("zoomPreview");
const zoomPreviewInner = document.getElementById("zoomPreviewInner");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbs = Array.from(document.querySelectorAll(".thumb"));

const faqItems = Array.from(document.querySelectorAll(".faq-item"));
const appsTrack = document.getElementById("applicationsTrack");
const appsPrevBtn = document.getElementById("appsPrevBtn");
const appsNextBtn = document.getElementById("appsNextBtn");

const images = [
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
];

let currentIndex = 0;
let appsIndex = 0;

function updateStickyBar() {
  if (!stickyBar || !heroGrid) return;

  const trigger = heroGrid.offsetTop + heroGrid.offsetHeight * 0.35;

  if (window.scrollY > trigger) {
    stickyBar.classList.add("is-visible");
  } else {
    stickyBar.classList.remove("is-visible");
  }
}

function updateCarousel(index) {
  if (!mainImage || !zoomPreviewInner) return;

  currentIndex = (index + images.length) % images.length;
  const nextImage = images[currentIndex];

  mainImage.src = nextImage;
  zoomPreviewInner.style.backgroundImage = `url(${nextImage})`;

  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle("is-active", idx === currentIndex);
  });
}

function showZoom() {
  if (!zoomPreview || window.innerWidth <= 1100) return;
  zoomPreview.classList.add("is-visible");
}

function hideZoom() {
  if (!zoomPreview) return;
  zoomPreview.classList.remove("is-visible");
}

function moveZoom(event) {
  if (!stage || !zoomPreviewInner || window.innerWidth <= 1100) return;

  const rect = stage.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;

  zoomPreviewInner.style.backgroundPosition = `${x}% ${y}%`;
}

function updateApplicationsSlider() {
  if (!appsTrack) return;

  const cards = Array.from(appsTrack.children);
  if (!cards.length) return;

  let visibleCards = 4;
  if (window.innerWidth <= 767) {
    visibleCards = 1;
  } else if (window.innerWidth <= 1100) {
    visibleCards = 2;
  }

  const maxIndex = Math.max(0, cards.length - visibleCards);
  appsIndex = Math.max(0, Math.min(appsIndex, maxIndex));

  const gap = parseFloat(getComputedStyle(appsTrack).gap || "0");
  const cardWidth = cards[0].getBoundingClientRect().width;
  const offset = appsIndex * (cardWidth + gap);

  appsTrack.style.transform = `translateX(-${offset}px)`;
}

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => updateCarousel(index));
});

if (prevBtn) {
  prevBtn.addEventListener("click", () => updateCarousel(currentIndex - 1));
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => updateCarousel(currentIndex + 1));
}

if (stage) {
  stage.addEventListener("mouseenter", showZoom);
  stage.addEventListener("mouseleave", hideZoom);
  stage.addEventListener("mousemove", moveZoom);
}

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  if (!question) return;

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    faqItems.forEach((faq) => {
      faq.classList.remove("is-open");
      const faqIcon = faq.querySelector(".faq-icon");
      if (faqIcon) faqIcon.textContent = "⌄";
    });

    if (!isOpen) {
      item.classList.add("is-open");
      if (icon) icon.textContent = "⌃";
    }
  });
});

if (appsPrevBtn) {
  appsPrevBtn.addEventListener("click", () => {
    appsIndex -= 1;
    updateApplicationsSlider();
  });
}

if (appsNextBtn) {
  appsNextBtn.addEventListener("click", () => {
    appsIndex += 1;
    updateApplicationsSlider();
  });
}

window.addEventListener("scroll", updateStickyBar, { passive: true });
window.addEventListener("resize", () => {
  updateStickyBar();
  updateApplicationsSlider();
});

updateCarousel(0);
updateStickyBar();
updateApplicationsSlider();