const header = document.querySelector(".site-header");
const heroImage = document.querySelector(".hero-image");
const riskSlider = document.querySelector("#riskSlider");
const riskScore = document.querySelector("#riskScore");
const riskLabel = document.querySelector("#riskLabel");
const riskRing = document.querySelector(".risk-ring");

if (header) {
  let isScrolling = false;
  window.addEventListener("scroll", () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Header background logic
        const compact = scrollY > 24;
        if (compact) {
          header.classList.add("compact");
        } else {
          header.classList.remove("compact");
        }

        // Hero image parallax effect
        if (heroImage) {
          heroImage.style.transform = `translateY(${scrollY * 0.4}px)`;
        }

        isScrolling = false;
      });
      isScrolling = true;
    }
  });
}

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.remove("active");
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    document.querySelector(`#${button.dataset.tab}`).classList.add("active");
  });
});

let lastRiskCategory = "";

function playRiskAlert() {
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(220, context.currentTime); // Low-mid frequency alert
  oscillator.connect(gain);
  gain.connect(context.destination);

  gain.gain.setValueAtTime(0, context.currentTime);
  gain.gain.linearRampToValueAtTime(0.1, context.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);

  oscillator.start();
  oscillator.stop(context.currentTime + 0.5);
}

function updateRisk(value) {
  const score = Number(value);
  riskScore.textContent = score;
  riskRing.style.setProperty("--score", score);
  const flowContainer = document.querySelector(".advanced-animated-flow");

  let currentCategory = "";

  if (score >= 76) {
    currentCategory = "Low";
    flowContainer?.classList.remove("risk-high");
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#0f8f65 ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  } else if (score >= 52) {
    currentCategory = "Watch";
    flowContainer?.classList.remove("risk-high");
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#c0831e ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  } else {
    currentCategory = "High";
    flowContainer?.classList.add("risk-high");
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#e14d4d ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  }

  riskLabel.textContent = currentCategory;

  // Only play sound if we just entered the High category
  if (currentCategory === "High" && lastRiskCategory !== "High") {
    playRiskAlert();
  }
  lastRiskCategory = currentCategory;

  // Trigger the compliance check!
  runComplianceCheck(score);
}

if (riskSlider && riskScore && riskLabel && riskRing) {
  riskSlider.addEventListener("input", (event) => updateRisk(event.target.value));
  updateRisk(riskSlider.value);
}

const runComplianceCheck = (currentRiskScore) => {
  const gateList = document.querySelector("#gateList");
  if (!gateList) return;

  const gateItems = gateList.querySelectorAll(".gate-item");
  const gateStatusLabels = {
    checking: "Checking...",
    passed: "Passed",
    failed: "Failed",
  };

  let delay = 0;
  gateItems.forEach((item) => {
    const statusEl = item.querySelector(".gate-status");
    setTimeout(() => {
      item.dataset.status = "checking";
      if (statusEl) statusEl.textContent = gateStatusLabels.checking;

      let passes = true;
      if (currentRiskScore < 52) passes = Math.random() > 0.4;
      else if (currentRiskScore < 76) passes = Math.random() > 0.15;

      setTimeout(() => {
        const finalStatus = passes ? "passed" : "failed";
        item.dataset.status = finalStatus;
        if (statusEl) statusEl.textContent = gateStatusLabels[finalStatus];
      }, 800 + Math.random() * 400);
    }, delay);
    delay += 150;
  });
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

document
  .querySelectorAll(".card, .ops-panel, .security-panel, .split-section, .cta, .project-card, .contact-form, .contact-panel")
  .forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const type = formData.get("type");
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    // Simulate processing delay for better UX
    setTimeout(() => {
      formStatus.textContent = `${name}, your ${type} request is ready for review.`;
      contactForm.reset();
      if (submitBtn) submitBtn.disabled = false;
    }, 400);
  });
}

// --- PREMIUM UI EFFECTS ---

// 1. Animated Number Counters on Scroll
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-target"));
        const decimals = parseInt(el.getAttribute("data-decimals")) || 0;
        const duration = 2000; // 2 seconds animation
        const step = target / (duration / 16); // approx 60fps
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            el.textContent = current.toFixed(decimals);
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target.toFixed(decimals);
          }
        };
        updateCounter();
        observer.unobserve(el); // Only animate once
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".counter").forEach((c) => counterObserver.observe(c));

// 2. Terminal Typewriter Effect
document.querySelectorAll(".typewriter").forEach((el) => {
  const text = el.getAttribute("data-text");
  
  const startTyping = () => {
    el.textContent = "";
    let i = 0;
    const type = () => {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, 40 + Math.random() * 80); // random typing delay
      } else {
        setTimeout(startTyping, 4000); // Wait 4 seconds, then repeat
      }
    };
    type();
  };
  setTimeout(startTyping, 800); // Delay start slightly after load
});

// 3. Mouse Hover Spotlight Effect for Cards
const style = document.createElement("style");
style.innerHTML = `
  .card, .project-card, .ops-panel { position: relative; overflow: hidden; }
  .card::before, .project-card::before, .ops-panel::before { 
    content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0; 
    background: radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(14, 165, 233, 0.08), transparent 40%); 
    z-index: 0; pointer-events: none; transition: opacity 0.3s; opacity: 0; 
  }
  .card:hover::before, .project-card:hover::before, .ops-panel:hover::before { opacity: 1; }
  .card > *, .project-card > *, .ops-panel > * { position: relative; z-index: 1; }

  /* Typewriter Cursor Blink Effect */
  .typewriter::after {
    content: "_";
    animation: blink 1s step-end infinite;
  }
  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
`;
document.head.appendChild(style);

document.querySelectorAll(".card, .project-card, .ops-panel").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// --- SCROLL TO TOP BUTTON ---
const scrollTopBtn = document.querySelector("#scrollTopBtn");

if (scrollTopBtn) {
  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  }, { passive: true }); // Use passive listener for performance

  // Scroll to top on click
  scrollTopBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent default anchor behavior
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// --- 3D TILT EFFECT FOR BUTTONS ---
document.querySelectorAll(".button").forEach(button => {
  const maxTilt = 15; // Max tilt in degrees

  button.addEventListener("mousemove", (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltY = ((x - centerX) / centerX) * maxTilt;
    const tiltX = -((y - centerY) / centerY) * maxTilt;

    button.style.transition = 'transform 50ms ease'; // Fast transition while moving
    button.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.05, 1.05, 1.05) translateY(-2px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transition = 'transform 300ms ease'; // Slower transition on leave
    button.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1) translateY(0)';
  });
});
