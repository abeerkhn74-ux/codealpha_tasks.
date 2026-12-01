
// ==================================
// 1. SELECT HTML ELEMENTS
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

// ==================================
// 2. IMAGE CATEGORY FILTERING
// ==================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Show matching images
        galleryItems.forEach(item => {

            const imageCategory = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === imageCategory
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});

// ==================================
// 3. CREATE IMAGE LIGHTBOX
// ==================================

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="close-lightbox" aria-label="Close">&times;</button>

    <button class="prev-image" aria-label="Previous image">&#10094;</button>

    <div class="lightbox-content">
        <img src="" alt="Expanded gallery image">
        <h3></h3>
        <p></p>
    </div>

    <button class="next-image" aria-label="Next image">&#10095;</button>
`;

document.body.appendChild(lightbox);

// ==================================
// 4. SELECT LIGHTBOX ELEMENTS
// ==================================

const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("h3");
const lightboxDescription = lightbox.querySelector("p");

const closeButton = lightbox.querySelector(".close-lightbox");
const nextButton = lightbox.querySelector(".next-image");
const prevButton = lightbox.querySelector(".prev-image");

let currentImageIndex = 0;
let visibleImages = [];

// ==================================
// 5. GET VISIBLE IMAGES
// ==================================

function updateVisibleImages() {

    visibleImages = Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    });

}

// ==================================
// 6. OPEN LIGHTBOX
// ==================================

function openLightbox(index) {

    updateVisibleImages();

    currentImageIndex = index;

    showImage();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}

// ==================================
// 7. DISPLAY SELECTED IMAGE
// ==================================

function showImage() {

    const selectedItem = visibleImages[currentImageIndex];

    const image = selectedItem.querySelector("img");

    const title = selectedItem.querySelector("h3");

    const category = selectedItem.querySelector("p");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = title.textContent;

    lightboxDescription.textContent = category.textContent;

}

// ==================================
// 8. IMAGE CLICK EVENTS
// ==================================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        const index = visibleImages.indexOf(item);

        openLightbox(index);

    });

});

// ==================================
// 9. NEXT IMAGE
// ==================================

nextButton.addEventListener("click", () => {

    currentImageIndex++;

    if (currentImageIndex >= visibleImages.length) {
        currentImageIndex = 0;
    }

    showImage();

});

// ==================================
// 10. PREVIOUS IMAGE
// ==================================

prevButton.addEventListener("click", () => {

    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = visibleImages.length - 1;
    }

    showImage();

});

// ==================================
// 11. CLOSE LIGHTBOX
// ==================================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

closeButton.addEventListener("click", closeLightbox);

// Close when clicking outside the image
lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// ==================================
// 12. KEYBOARD CONTROLS
// ==================================

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        prevButton.click();
    }

});

// ==================================
// IMAGE COUNTER
// ==================================

const imageCount = document.getElementById("imageCount");

function updateImageCount() {

    const visibleCount = Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    }).length;

    imageCount.textContent = visibleCount;

}

// Update count when a category is selected
filterButtons.forEach(button => {
    button.addEventListener("click", updateImageCount);
});

// Initial count
updateImageCount();


/* FRAME LOADING SCREEN */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 1900);
    }

});

/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".gallery-item, .about, .section-title"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

/* CUSTOM CURSOR */

const customCursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
    customCursor.style.left = e.clientX + "px";
    customCursor.style.top = e.clientY + "px";
});

// Enlarge cursor when hovering over clickable elements

const hoverElements = document.querySelectorAll(
    "a, button, .gallery-item"
);

hoverElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
        customCursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", () => {
        customCursor.classList.remove("hover");
    });
});

/* SCROLL PROGRESS BAR */

const scrollProgress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercentage =
        (scrollTop / documentHeight) * 100;

    scrollProgress.style.width = scrollPercentage + "%";

});

/* BACK TO TOP BUTTON */

const backToTop = document.querySelector(".back-to-top");

// Show button when scrolling down

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

// Scroll smoothly to the top when clicked

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* DARK / LIGHT MODE TOGGLE */

const themeToggle = document.querySelector(".theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("frame-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

// Switch theme when clicked
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("frame-theme", "light");
        themeToggle.textContent = "☾";
    } else {
        localStorage.setItem("frame-theme", "dark");
        themeToggle.textContent = "☀";
    }

});

/* MOBILE HAMBURGER MENU */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });

});