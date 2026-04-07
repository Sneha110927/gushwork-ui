const stickyBar = document.getElementById("stickyBar");
const heroGrid = document.getElementById("heroGrid");
const stage = document.getElementById("carouselStage");
const mainImage = document.getElementById("mainImage");
const zoomPreview = document.getElementById("zoomPreview");
const zoomPreviewInner = document.getElementById("zoomPreviewInner");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbs = Array.from(document.querySelectorAll(".thumb"));

const images = [
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
  "assets/product-main.png",
];

let currentIndex = 0;

function updateStickyBar() {
  const trigger = heroGrid.offsetTop + heroGrid.offsetHeight * 0.35;
  if (window.scrollY > trigger) {
    stickyBar.classList.add("is-visible");
  } else {
    stickyBar.classList.remove("is-visible");
  }
}

function updateCarousel(index) {
  currentIndex = (index + images.length) % images.length;
  mainImage.src = images[currentIndex];
  zoomPreviewInner.style.backgroundImage = `url(${images[currentIndex]})`;

  thumbs.forEach((thumb, idx) => {
    thumb.classList.toggle("is-active", idx === currentIndex);
  });
}

function showZoom() {
  if (window.innerWidth <= 1100) return;
  zoomPreview.classList.add("is-visible");
}

function hideZoom() {
  zoomPreview.classList.remove("is-visible");
}

function moveZoom(event) {
  const rect = stage.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  zoomPreviewInner.style.backgroundPosition = `${x}% ${y}%`;
}

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => updateCarousel(index));
});

prevBtn.addEventListener("click", () => updateCarousel(currentIndex - 1));
nextBtn.addEventListener("click", () => updateCarousel(currentIndex + 1));

stage.addEventListener("mouseenter", showZoom);
stage.addEventListener("mouseleave", hideZoom);
stage.addEventListener("mousemove", moveZoom);

window.addEventListener("scroll", updateStickyBar, { passive: true });
window.addEventListener("resize", updateStickyBar);

updateCarousel(0);
updateStickyBar();
