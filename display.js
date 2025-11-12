const everythingContainer = document.querySelector(".everything-container");

const displayedProduct = document.querySelector(".displayed-image");
const thumbnailContainers = document.querySelectorAll(".thumbnail-container");

const lightboxCarousel = document.getElementById("carousel-lightbox");
const lightboxThumbnailContainers = document.querySelectorAll(
  ".lightbox-thumbnail-container"
);
const lightboxCarouselItems = document.querySelectorAll(
  ".lightbox .carousel-item"
);

const overlay = document.querySelector(".overlay");
const lightbox = document.querySelector(".lightbox");
const closeLightbox = document.getElementById("close-lightbox");



// HOVER EFFECT ON LIGHTBOX CAROUSEL'S NEXT AND PREVIOUS ICONS

const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");

const nextLightbox = document.querySelector(".next-lightbox");
const prevLightbox = document.querySelector(".prev-lightbox");

lightboxPrev.addEventListener("mouseenter", () => {
  prevLightbox.style.filter =
    "invert(52%) sepia(96%) saturate(1024%) hue-rotate(347deg) brightness(1.1)";
});

lightboxPrev.addEventListener("mouseleave", () => {
  prevLightbox.style.filter = "none";
});

lightboxNext.addEventListener("mouseenter", () => {
  nextLightbox.style.filter =
    "invert(52%) sepia(96%) saturate(1024%) hue-rotate(347deg) brightness(1.1)";
});

lightboxNext.addEventListener("mouseleave", () => {
  nextLightbox.style.filter = "none";
});

// HANDLE HOVER EFFECT FOR CLOSE BUTTON

function thumbnailClicked(container, index) {
  displayedProduct.innerHTML = `<img src="./images/image-product-${
    index + 1
  }.jpg" alt="product image number ${index + 1}">`;

  thumbnailContainers.forEach((container) => {
    container.classList.remove("active");
  });
  container.classList.add("active");
}

thumbnailContainers.forEach((container, index) => {
  container.addEventListener("click", () => thumbnailClicked(container, index));
});

// LIGHTBOX THUMBNAILS

function lightboxThumbnailClicked(container, index) {
  lightboxThumbnailContainers.forEach((container) => {
    container.classList.remove("active");
  });

  lightboxCarouselItems.forEach((carousel) => {
    carousel.classList.remove("active");
  });

  lightboxCarouselItems[index].classList.add("active");
  container.classList.add("active");
}

lightboxThumbnailContainers.forEach((container, index) => {
  container.addEventListener("click", () =>
    lightboxThumbnailClicked(container, index)
  );
});

// LIGHTBOX CAROUSEL

lightboxCarousel.addEventListener("slid.bs.carousel", () => {
  const activeIndex = [...lightboxCarouselItems].findIndex((item) =>
    item.classList.contains("active")
  );

  lightboxThumbnailContainers.forEach((thumbnail) =>
    thumbnail.classList.remove("active")
  );

  if (lightboxThumbnailContainers[activeIndex]) {
    lightboxThumbnailContainers[activeIndex].classList.add("active");
  }
});

displayedProduct.addEventListener("click", () => {
  overlay.classList.add("active");
  lightbox.classList.add("active");
  thumbnailContainers.forEach((container, index) => {
    if (container.classList.contains("active")) {
      lightboxThumbnailContainers.forEach((lightboxContainer) => {
        lightboxContainer.classList.remove("active");
      });
      lightboxCarouselItems.forEach((lightboxCarousel) => {
        lightboxCarousel.classList.remove("active");
      });
      lightboxThumbnailContainers[index].classList.add("active");
      lightboxCarouselItems[index].classList.add("active");
    }
  });

  document.querySelectorAll(".nav-link").forEach((navLink) => {
    navLink.style.color = "rgba(29, 32, 37, 0.67)";
  });

  document.querySelector(".desktop-navbar").classList.add("border-dark");
  document.querySelector(".desktop-navbar").classList.add("border-opacity-10");

  document.querySelector(".cart-container").innerHTML =
    '<svg width="22" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M20.925 3.641H3.863L3.61.816A.896.896 0 0 0 2.717 0H.897a.896.896 0 1 0 0 1.792h1l1.031 11.483c.073.828.52 1.726 1.291 2.336C2.83 17.385 4.099 20 6.359 20c1.875 0 3.197-1.87 2.554-3.642h4.905c-.642 1.77.677 3.642 2.555 3.642a2.72 2.72 0 0 0 2.717-2.717 2.72 2.72 0 0 0-2.717-2.717H6.365c-.681 0-1.274-.41-1.53-1.009l14.321-.842a.896.896 0 0 0 .817-.677l1.821-7.283a.897.897 0 0 0-.87-1.114ZM6.358 18.208a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm10.015 0a.926.926 0 0 1 0-1.85.926.926 0 0 1 0 1.85Zm2.021-7.243-13.8.81-.57-6.341h15.753l-1.383 5.53Z" fill="#000000" fill-rule="nonzero"/></svg>';
});

closeLightbox.addEventListener("click", () => {
  overlay.classList.remove("active");
  lightbox.classList.remove("active");
  document.querySelector(".cart-container").innerHTML =
    '<img src="./images/icon-cart.svg" alt="icon of a cart" id="cart"/>';
});


function handleResize() {
  if (window.innerWidth <= 576) {
    lightbox.classList.remove("active");
    overlay.classList.remove("active");
  }
}

window.addEventListener("resize", handleResize);

handleResize();
