document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navbar = document.querySelector(".navbar");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      navbar.classList.toggle("menu-open");
    });

    // Close menu when link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        navbar.classList.remove("menu-open");
      });
    });
  }

  // Constellation Line Draw-on
  const lines = document.querySelectorAll(".constellation-line");
  const stars = document.querySelectorAll(".star-point");

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    lines.forEach((line, index) => {
      const length = line.getTotalLength();
      line.style.strokeDasharray = length;
      line.style.strokeDashoffset = length;
      line.style.transition = "none";
      
      // Force repaint
      line.getBoundingClientRect();
      
      // Animate
      line.style.transition = `stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)`;
      line.style.transitionDelay = `${index * 80}ms`;
      line.style.strokeDashoffset = "0";
    });

    // Fade in stars after lines finish
    setTimeout(() => {
      stars.forEach((star, index) => {
        const targetOpacity = star.classList.contains("star-bright") ? "0.9" : (star.classList.contains("star-dim") ? "0.35" : "0.7");
        star.style.transition = `opacity 0.8s ease`;
        star.style.transitionDelay = `${index * 25}ms`;
        star.style.opacity = targetOpacity;
      });
    }, (lines.length * 80) + 400);
  } else {
    // Instant values for reduced motion
    lines.forEach(line => {
      line.style.strokeDasharray = "none";
      line.style.strokeDashoffset = "0";
    });
    stars.forEach(star => {
      star.style.opacity = star.classList.contains("star-bright") ? "0.9" : (star.classList.contains("star-dim") ? "0.35" : "0.7");
    });
  }

  // Scroll Reveal Observer
  const scrollElements = document.querySelectorAll(".scroll-reveal");

  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <=
      (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };

  const displayScrollElement = (element) => {
    element.classList.add("active");
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.15)) {
        displayScrollElement(el);
      }
    });
  };

  window.addEventListener("scroll", () => {
    handleScrollAnimation();
  });

  // Trigger once on load
  handleScrollAnimation();
});
