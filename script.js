import { initHeader } from "./components/scripts/headerdomndropdown.js";
import { initClickEffect } from "./components/scripts/clickeffect.js";
import { initAnimations } from "./components/scripts/animation.js";
import { initScrollEffect } from "./components/scripts/scrolleffect.js";
import { initWindowPopup } from "./components/scripts/windowpopupa.js";

// Version control for cache / reload
const version = '2.8';  // update version when making changes
const storedVersion = localStorage.getItem('site_version');

if (storedVersion !== version) {
  localStorage.setItem('site_version', version);
  window.location.reload(true);  // force reload to get new files
}

// Initialize headers directly since HTML is already in index.html
initHeader();

initWindowPopup();

function initHeaderImageCarousel() {
  const carousel = document.querySelector("[data-header-carousel]");
  if (!carousel) return;

  const images = [...carousel.querySelectorAll(".headerbkimg")];
  if (images.length < 2) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    images.forEach((image, imageIndex) => {
      image.classList.toggle("is-active", imageIndex === currentIndex);
    });
  };

  if (!reduceMotion) {
    window.setInterval(() => showImage(currentIndex + 1), 6000);
  }
}

initHeaderImageCarousel();

function initAvailabilityDate() {
  const dateElement = document.getElementById("availability-date");
  if (!dateElement) return;

  const today = new Date();
  dateElement.textContent = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(today);
  dateElement.dateTime = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
}

initAvailabilityDate();

function initPackageFinder() {
  const finder = document.getElementById("package-finder");
  if (!finder) return;

  const steps = finder.querySelectorAll(".package-step");
  const result = finder.querySelector(".package-result");
  const resultTitle = finder.querySelector(".package-result-title");
  const resultDescription = finder.querySelector(".package-result-description");
  const resultMeta = finder.querySelector(".package-result-meta");
  const resultFeatures = finder.querySelector(".package-result-features");
  const resultLink = finder.querySelector(".package-result-link");
  const customLink = finder.querySelector(".package-custom-link");
  let learningRoute = "";
  let selectedRecommendation = null;
  const conditionsModal = finder.querySelector(".package-conditions-modal");
  const conditionsBody = finder.querySelector(".package-conditions-body");

  const recommendations = {
    "standard-beginner": {
      title: "Essentials: Road-Ready Foundations",
      description: "Essential training covering fundamental driving skills and basic road navigation techniques.",
      meta: "£450 / 10 hours",
      features: [
        "Ideal for learners who are trained but not fully test-ready",
        "Includes test route practice",
        "Includes mock driving tests",
        "Includes manoeuvre training"
      ],
      conditions: [
        "The £75 introductory offer applies to the first 3 hours only.",
        "It must be booked and paid for with a standard 10-hour block booking.",
        "It is available to brand-new GreenPass School of Motoring students only.",
        "It cannot be combined with another discount or promotional code."
      ],
      link: "components/pages/forums/intensivescourse2.html#refreshercoursesec"
    },
    "standard-experienced": {
      title: "Pro Training: Build Test Confidence",
      description: "A complete road-readiness programme combining skill refinement, independent driving and focused test preparation.",
      meta: "£870 / 20 hours",
      features: [
        "For learners who can drive but need structured improvement",
        "Covers busy junctions, roundabouts and independent driving",
        "Includes focused test-route preparation",
        "Includes mock test feedback and progress guidance"
      ],
      conditions: [
        "Lessons are booked in advance and subject to instructor availability.",
        "The 20-hour package is intended for learners with some previous driving experience.",
        "Your instructor will confirm the final lesson schedule after an assessment."
      ],
      link: "components/pages/forums/intensivescourse3.html#twentyhour"
    },
    "intensive-beginner": {
      title: "VIP Master: Complete Fast-Track Support",
      description: "Our most comprehensive fast-track programme for learners who want dedicated support from their first lesson to test day.",
      meta: "£1200 / 30 hours",
      features: [
        "Designed for beginners who want a concentrated learning plan",
        "Full coverage of core skills, road awareness and manoeuvres",
        "Includes mock driving tests and detailed feedback",
        "Intensive support across approximately 7–15 days"
      ],
      conditions: [
        "The course schedule is agreed with the instructor before payment.",
        "The 30-hour programme is normally completed over approximately 7–15 days.",
        "Progress depends on safe performance and the learner's individual development."
      ],
      link: "components/pages/forums/intensivescourse4.html#thirtyhour"
    },
    "intensive-experienced": {
      title: "Quick Start: Focused Skills Refresh",
      description: "A compact refresher programme for experienced learners who want targeted practice before their next driving milestone.",
      meta: "£235 / 5 hours",
      features: [
        "Best for test-ready learners needing a final assessment",
        "Refreshes key driving skills and road routines",
        "Includes targeted manoeuvre and test-route practice",
        "Usually completed over 1–2 days"
      ],
      conditions: [
        "The 5-hour package is normally completed over 1–2 days.",
        "It is designed for experienced or nearly test-ready learners.",
        "The final lesson plan is confirmed after reviewing your current driving level."
      ],
      link: "components/pages/forums/intensivescourse1.html#examsuccesssec"
    }
  };

  const showStep = (stepNumber) => {
    steps.forEach((step) => {
      step.hidden = Number(step.dataset.step) !== stepNumber;
    });
    result.hidden = true;
  };

  finder.querySelectorAll("[data-choice]").forEach((choice) => {
    choice.addEventListener("click", () => {
      if (choice.closest("[data-step='1']")) {
        learningRoute = choice.dataset.choice;
        showStep(2);
        return;
      }

      const recommendation = recommendations[`${learningRoute}-${choice.dataset.choice}`];
      if (!recommendation) return;

      selectedRecommendation = recommendation;
      steps.forEach((step) => {
        step.hidden = true;
      });
      resultTitle.textContent = recommendation.title;
      resultDescription.textContent = recommendation.description;
      resultMeta.textContent = recommendation.meta;
      resultFeatures.replaceChildren();
      recommendation.features.forEach((feature) => {
        const item = document.createElement("li");
        item.textContent = feature;
        resultFeatures.appendChild(item);
      });
      resultLink.href = recommendation.link;
      customLink.href = `https://wa.me/447746243128?text=${encodeURIComponent(
        `Hello! I would like a custom driving lesson package. I chose ${learningRoute} learning and ${choice.dataset.choice} experience.`
      )}`;
      result.hidden = false;
    });
  });

  const closeConditionsModal = () => {
    conditionsModal.hidden = true;
    conditionsModal.setAttribute("aria-hidden", "true");
  };

  finder.querySelector(".package-conditions-link").addEventListener("click", () => {
    if (!selectedRecommendation) return;
    conditionsBody.replaceChildren();
    const list = document.createElement("ul");
    selectedRecommendation.conditions.forEach((condition) => {
      const item = document.createElement("li");
      item.textContent = condition;
      list.appendChild(item);
    });
    conditionsBody.appendChild(list);
    conditionsModal.hidden = false;
    conditionsModal.setAttribute("aria-hidden", "false");
  });
  finder.querySelector(".package-conditions-close").addEventListener("click", closeConditionsModal);
  finder.querySelector(".package-conditions-understood").addEventListener("click", closeConditionsModal);
  conditionsModal.addEventListener("click", (event) => {
    if (event.target === conditionsModal) closeConditionsModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !conditionsModal.hidden) closeConditionsModal();
  });

  finder.querySelector(".package-back").addEventListener("click", () => showStep(1));
  finder.querySelector(".package-restart").addEventListener("click", () => {
    learningRoute = "";
    selectedRecommendation = null;
    closeConditionsModal();
    showStep(1);
  });
}

initPackageFinder();

function initLearningCarousel() {
  const carousel = document.querySelector("[data-learning-carousel]");
  if (!carousel) return;

  const carouselSection = carousel.closest(".learning-carousel-section");
  const slides = [...carousel.querySelectorAll("[data-slide]")];
  const dots = [...carouselSection.querySelectorAll("[data-slide-to]")];
  const previous = carouselSection.querySelector("[data-carousel-prev]");
  const next = carouselSection.querySelector("[data-carousel-next]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const track = carousel.querySelector(".learning-carousel-track");
  let currentIndex = 0;
  let timer;

  const updateTrackHeight = () => {
    if (window.matchMedia("(max-width: 700px)").matches) {
      const activeSlide = slides[currentIndex];
      track.style.height = `${activeSlide.offsetHeight}px`;
    } else {
      track.style.height = "";
    }
  };

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === currentIndex);
      slide.setAttribute("aria-hidden", slideIndex === currentIndex ? "false" : "true");
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    updateTrackHeight();
  };

  const stopAutoPlay = () => {
    window.clearInterval(timer);
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    if (!reduceMotion) {
      timer = window.setInterval(() => showSlide(currentIndex + 1), 6000);
    }
  };

  previous.addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startAutoPlay();
  });
  next.addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startAutoPlay();
  });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideTo));
      startAutoPlay();
    });
  });
  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);
  carousel.addEventListener("focusin", stopAutoPlay);
  carousel.addEventListener("focusout", (event) => {
    if (!carousel.contains(event.relatedTarget)) startAutoPlay();
  });
  window.addEventListener("resize", updateTrackHeight);

  showSlide(0);
  startAutoPlay();
}

initLearningCarousel();

// Run animations after DOM is ready
initAnimations();

// Global effects
initClickEffect();
initScrollEffect();
