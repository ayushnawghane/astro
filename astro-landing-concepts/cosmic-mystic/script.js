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

  // Holographic Sheen Interactive Nudge
  const heroCard = document.querySelector(".hero-tarot-card");
  
  if (heroCard) {
    let ticking = false;

    heroCard.addEventListener("mousemove", (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = heroCard.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          heroCard.style.setProperty("--foil-x", `${x}%`);
          heroCard.style.setProperty("--foil-y", `${y}%`);
          ticking = false;
        });
        ticking = true;
      }
    });

    // Reset when mouse leaves
    heroCard.addEventListener("mouseleave", () => {
      heroCard.style.setProperty("--foil-x", "50%");
      heroCard.style.setProperty("--foil-y", "50%");
    });
  }

  // Intersection Observer for Scroll Animations
  const scrollElements = document.querySelectorAll(".scroll-reveal");
  const fanContainer = document.querySelector(".cards-fan-container");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scrollElements.forEach(el => observer.observe(el));
  
  if (fanContainer) {
    observer.observe(fanContainer);
  }
});
