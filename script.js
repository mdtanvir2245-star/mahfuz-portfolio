/* =========================
   SELECT ELEMENTS
========================= */
const body = document.body;

const pageLoader = document.getElementById("pageLoader");
const mainHeader = document.getElementById("mainHeader");

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");
const menuOverlay = document.getElementById("menuOverlay");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

const customCursor = document.getElementById("customCursor");
const customCursorDot = document.getElementById("customCursorDot");

const counterNumbers = document.querySelectorAll("[data-count]");
const skillProgressBars = document.querySelectorAll(".skill-progress");

const serviceButtons = document.querySelectorAll(".service-btn");
const pricingButtons = document.querySelectorAll(".pricing-btn");

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");
const portfolioViewButtons = document.querySelectorAll(".portfolio-view-btn");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalOk = document.getElementById("modalOk");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const testimonialCards = document.querySelectorAll(".testimonial-card");
const prevTestimonial = document.getElementById("prevTestimonial");
const nextTestimonial = document.getElementById("nextTestimonial");
const testimonialDots = document.querySelectorAll(".dot");

const faqItems = document.querySelectorAll(".faq-item");
const faqQuestions = document.querySelectorAll(".faq-question");

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");

const toastMessage = document.getElementById("toastMessage");
const toastText = document.getElementById("toastText");

const currentYear = document.getElementById("currentYear");
const backToTop = document.getElementById("backToTop");

/* =========================
   PAGE LOADER
========================= */
window.addEventListener("load", function () {
    setTimeout(function () {
        if (pageLoader) {
            pageLoader.style.opacity = "0";
            pageLoader.style.visibility = "hidden";
        }
    }, 700);
});

/* =========================
   CURRENT YEAR
========================= */
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* =========================
   TOAST MESSAGE
========================= */
function showToast(message) {
    if (!toastMessage || !toastText) return;

    toastText.textContent = message;
    toastMessage.classList.add("show");

    setTimeout(function () {
        toastMessage.classList.remove("show");
    }, 2500);
}

/* =========================
   MOBILE MENU
========================= */
function openMobileMenu() {
    mobileMenu.classList.add("show");
    menuOverlay.classList.add("show");
    body.style.overflow = "hidden";
}

function closeMobileMenu() {
    mobileMenu.classList.remove("show");
    menuOverlay.classList.remove("show");
    body.style.overflow = "";
}

if (menuToggle) {
    menuToggle.addEventListener("click", openMobileMenu);
}

if (mobileClose) {
    mobileClose.addEventListener("click", closeMobileMenu);
}

if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMobileMenu);
}

mobileNavLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
});

/* =========================
   HEADER ON SCROLL
========================= */
window.addEventListener("scroll", function () {
    if (!mainHeader) return;

    if (window.scrollY > 80) {
        mainHeader.classList.add("scrolled");
    } else {
        mainHeader.classList.remove("scrolled");
    }
});

/* =========================
   ACTIVE NAV LINK
========================= */
function setActiveNavLink() {
    let currentSectionId = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 140;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSectionId = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSectionId) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", setActiveNavLink);

/* =========================
   THEME TOGGLE
========================= */
function setThemeIcon() {
    if (!themeIcon) return;

    if (body.classList.contains("light-theme")) {
        themeIcon.textContent = "☀";
    } else {
        themeIcon.textContent = "☾";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        body.classList.toggle("light-theme");
        setThemeIcon();

        if (body.classList.contains("light-theme")) {
            showToast("Light theme enabled");
        } else {
            showToast("Dark luxury theme enabled");
        }
    });
}

setThemeIcon();

/* =========================
   CUSTOM CURSOR
========================= */
function enableCustomCursor() {
    if (!customCursor || !customCursorDot) return;

    if (window.innerWidth < 900) return;

    customCursor.style.display = "block";
    customCursorDot.style.display = "block";

    document.addEventListener("mousemove", function (event) {
        customCursor.style.left = event.clientX - 17 + "px";
        customCursor.style.top = event.clientY - 17 + "px";

        customCursorDot.style.left = event.clientX - 3 + "px";
        customCursorDot.style.top = event.clientY - 3 + "px";
    });

    const clickableElements = document.querySelectorAll("a, button, input, textarea, select");

    clickableElements.forEach(function (element) {
        element.addEventListener("mouseenter", function () {
            customCursor.style.transform = "scale(1.7)";
        });

        element.addEventListener("mouseleave", function () {
            customCursor.style.transform = "scale(1)";
        });
    });
}

enableCustomCursor();

/* =========================
   COUNTER ANIMATION
========================= */
let counterStarted = false;

function startCounters() {
    if (counterStarted) return;

    const heroStats = document.querySelector(".hero-stats");
    if (!heroStats) return;

    const statsPosition = heroStats.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 120;

    if (statsPosition < screenPosition) {
        counterStarted = true;

        counterNumbers.forEach(function (counter) {
            const target = Number(counter.getAttribute("data-count"));
            let count = 0;
            const speed = Math.ceil(target / 80);

            const updateCounter = setInterval(function () {
                count += speed;

                if (count >= target) {
                    counter.textContent = target + "+";
                    clearInterval(updateCounter);
                } else {
                    counter.textContent = count;
                }
            }, 25);
        });
    }
}

window.addEventListener("scroll", startCounters);
window.addEventListener("load", startCounters);

/* =========================
   SKILL BAR ANIMATION
========================= */
let skillsStarted = false;

function animateSkills() {
    if (skillsStarted) return;

    const skillsSection = document.querySelector(".skills-section");
    if (!skillsSection) return;

    const sectionPosition = skillsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 120;

    if (sectionPosition < screenPosition) {
        skillsStarted = true;

        skillProgressBars.forEach(function (bar) {
            const width = bar.getAttribute("data-width");
            bar.style.width = width + "%";
        });
    }
}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

/* =========================
   SERVICE BUTTONS
========================= */
serviceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const serviceName = button.getAttribute("data-service");
        showToast(serviceName + " selected");

        const contactSection = document.getElementById("contact");

        setTimeout(function () {
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        }, 500);
    });
});

/* =========================
   PORTFOLIO FILTER
========================= */
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filterValue = button.getAttribute("data-filter");

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        portfolioCards.forEach(function (card) {
            const cardCategory = card.getAttribute("data-category");

            if (filterValue === "all" || filterValue === cardCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        showToast("Showing " + filterValue + " projects");
    });
});

/* =========================
   PROJECT MODAL
========================= */
function openProjectModal(projectName) {
    if (!projectModal || !modalTitle || !modalText) return;

    modalTitle.textContent = projectName;

    modalText.textContent =
        projectName +
        " is a premium portfolio project with a luxury visual style, responsive layout, clean section design, and beginner-friendly front-end structure.";

    projectModal.classList.add("show");
    body.style.overflow = "hidden";
}

function closeProjectModal() {
    if (!projectModal) return;

    projectModal.classList.remove("show");
    body.style.overflow = "";
}

portfolioViewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const projectName = button.getAttribute("data-project");
        openProjectModal(projectName);
    });
});

if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
}

if (modalOk) {
    modalOk.addEventListener("click", closeProjectModal);
}

if (projectModal) {
    projectModal.addEventListener("click", function (event) {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });
}

/* =========================
   TESTIMONIAL SLIDER
========================= */
let currentTestimonial = 0;

function showTestimonial(index) {
    if (testimonialCards.length === 0) return;

    testimonialCards.forEach(function (card) {
        card.classList.remove("active");
    });

    testimonialDots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    testimonialCards[index].classList.add("active");

    if (testimonialDots[index]) {
        testimonialDots[index].classList.add("active");
    }
}

function nextTestimonialSlide() {
    currentTestimonial++;

    if (currentTestimonial >= testimonialCards.length) {
        currentTestimonial = 0;
    }

    showTestimonial(currentTestimonial);
}

function prevTestimonialSlide() {
    currentTestimonial--;

    if (currentTestimonial < 0) {
        currentTestimonial = testimonialCards.length - 1;
    }

    showTestimonial(currentTestimonial);
}

if (nextTestimonial) {
    nextTestimonial.addEventListener("click", nextTestimonialSlide);
}

if (prevTestimonial) {
    prevTestimonial.addEventListener("click", prevTestimonialSlide);
}

testimonialDots.forEach(function (dot) {
    dot.addEventListener("click", function () {
        currentTestimonial = Number(dot.getAttribute("data-slide"));
        showTestimonial(currentTestimonial);
    });
});

setInterval(nextTestimonialSlide, 5000);

/* =========================
   PRICING BUTTONS
========================= */
pricingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const plan = button.getAttribute("data-plan");
        const budgetSelect = document.getElementById("budget");
        const contactSection = document.getElementById("contact");

        showToast(plan + " plan selected");

        if (budgetSelect) {
            if (plan === "Starter") {
                budgetSelect.value = "starter";
            }

            if (plan === "Premium") {
                budgetSelect.value = "premium";
            }

            if (plan === "Elite") {
                budgetSelect.value = "elite";
            }
        }

        setTimeout(function () {
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        }, 500);
    });
});

/* =========================
   FAQ ACCORDION
========================= */
faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const currentItem = question.parentElement;

        faqItems.forEach(function (item) {
            if (item !== currentItem) {
                item.classList.remove("active");
                const icon = item.querySelector("span");
                if (icon) icon.textContent = "+";
            }
        });

        currentItem.classList.toggle("active");

        const icon = question.querySelector("span");

        if (icon) {
            if (currentItem.classList.contains("active")) {
                icon.textContent = "−";
            } else {
                icon.textContent = "+";
            }
        }
    });
});

/* =========================
   FORM VALIDATION HELPERS
========================= */
function showError(input, message) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector(".error-message");

    if (errorMessage) {
        errorMessage.textContent = message;
    }

    input.style.borderColor = "#ff6b6b";
}

function clearError(input) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector(".error-message");

    if (errorMessage) {
        errorMessage.textContent = "";
    }

    input.style.borderColor = "";
}

function isEmailValid(email) {
    return email.includes("@") && email.includes(".");
}

/* =========================
   CONTACT FORM
========================= */
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const subjectInput = document.getElementById("subject");
        const budgetInput = document.getElementById("budget");
        const messageInput = document.getElementById("message");

        let formIsValid = true;

        if (nameInput.value.trim() === "") {
            showError(nameInput, "Please enter your name");
            formIsValid = false;
        } else {
            clearError(nameInput);
        }

        if (emailInput.value.trim() === "") {
            showError(emailInput, "Please enter your email");
            formIsValid = false;
        } else if (!isEmailValid(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email");
            formIsValid = false;
        } else {
            clearError(emailInput);
        }

        if (subjectInput.value.trim() === "") {
            showError(subjectInput, "Please enter a subject");
            formIsValid = false;
        } else {
            clearError(subjectInput);
        }

        if (budgetInput.value === "") {
            showError(budgetInput, "Please select your budget");
            formIsValid = false;
        } else {
            clearError(budgetInput);
        }

        if (messageInput.value.trim() === "") {
            showError(messageInput, "Please write your message");
            formIsValid = false;
        } else {
            clearError(messageInput);
        }

        if (formIsValid) {
            formSuccess.classList.add("show");
            showToast("Message prepared successfully");
            contactForm.reset();

            setTimeout(function () {
                formSuccess.classList.remove("show");
            }, 3500);
        } else {
            showToast("Please fill all required fields");
        }
    });
}

/* =========================
   CLEAR FORM ERROR WHEN TYPING
========================= */
const formFields = document.querySelectorAll("#contactForm input, #contactForm textarea, #contactForm select");

formFields.forEach(function (field) {
    field.addEventListener("input", function () {
        clearError(field);
    });
});

/* =========================
   NEWSLETTER FORM
========================= */
if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailValue = newsletterEmail.value.trim();

        if (emailValue === "") {
            showToast("Please enter your email");
            return;
        }

        if (!isEmailValid(emailValue)) {
            showToast("Please enter a valid email");
            return;
        }

        showToast("Thank you for subscribing");
        newsletterForm.reset();
    });
}

/* =========================
   BACK TO TOP
========================= */
if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* =========================
   DOWNLOAD CV BUTTON
========================= */
const downloadCvBtn = document.querySelector(".download-cv-btn");

if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", function (event) {
        event.preventDefault();
        showToast("CV download will be added soon");
    });
}

/* =========================
   KEYBOARD SUPPORT
========================= */
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMobileMenu();
        closeProjectModal();
    }

    if (event.key === "ArrowRight") {
        nextTestimonialSlide();
    }

    if (event.key === "ArrowLeft") {
        prevTestimonialSlide();
    }
});

/* =========================
   SIMPLE SCROLL REVEAL
========================= */
const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .portfolio-card, .process-card, .pricing-card, .timeline-item, .contact-card"
);

function revealOnScroll() {
    revealElements.forEach(function (element) {
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = window.innerHeight - 100;

        if (elementTop < revealPoint) {
            element.classList.add("revealed");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);