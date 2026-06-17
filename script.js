const header = document.querySelector(".site-header");
const riskSlider = document.querySelector("#riskSlider");
const riskScore = document.querySelector("#riskScore");
const riskLabel = document.querySelector("#riskLabel");
const riskRing = document.querySelector(".risk-ring");
const canvas = document.querySelector("#flowCanvas");

window.addEventListener("scroll", () => {
  const compact = window.scrollY > 24;
  header.style.background = compact
    ? "rgba(8, 18, 34, 0.92)"
    : "rgba(8, 18, 34, 0.78)";
});

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach((item) => {
      item.classList.remove("active");
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.remove("active");
    });

    button.classList.add("active");
    document.querySelector(`#${button.dataset.tab}`).classList.add("active");
  });
});

function updateRisk(value) {
  const score = Number(value);
  riskScore.textContent = score;
  riskRing.style.setProperty("--score", score);

  if (score >= 76) {
    riskLabel.textContent = "Low";
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#0f8f65 ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  } else if (score >= 52) {
    riskLabel.textContent = "Watch";
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#c0831e ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  } else {
    riskLabel.textContent = "High";
    riskRing.style.background =
      `radial-gradient(circle, #081222 58%, transparent 60%),
      conic-gradient(#e14d4d ${score}%, rgba(255, 255, 255, 0.12) 0)`;
  }
}

if (riskSlider && riskScore && riskLabel && riskRing) {
  riskSlider.addEventListener("input", (event) => updateRisk(event.target.value));
  updateRisk(riskSlider.value);
}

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
    formStatus.textContent = `${name}, your ${type} request is ready for review.`;
    contactForm.reset();
  });
}

function startFlowCanvas() {
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const nodes = [
    { x: 0.12, y: 0.28, label: "Gateway" },
    { x: 0.34, y: 0.56, label: "KYC" },
    { x: 0.56, y: 0.34, label: "Risk" },
    { x: 0.76, y: 0.62, label: "Ledger" },
    { x: 0.9, y: 0.3, label: "Audit" },
  ];
  const packets = Array.from({ length: 26 }, (_, index) => ({
    progress: index / 26,
    speed: 0.0018 + Math.random() * 0.0026,
    path: index % (nodes.length - 1),
    size: 2 + Math.random() * 3,
  }));

  function draw() {
    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);

    context.lineWidth = 1.5;
    for (let index = 0; index < nodes.length - 1; index += 1) {
      const start = nodes[index];
      const end = nodes[index + 1];
      const startX = start.x * width;
      const startY = start.y * height;
      const endX = end.x * width;
      const endY = end.y * height;

      const gradient = context.createLinearGradient(startX, startY, endX, endY);
      gradient.addColorStop(0, "rgba(14, 165, 233, 0.2)");
      gradient.addColorStop(1, "rgba(15, 143, 101, 0.52)");
      context.strokeStyle = gradient;
      context.beginPath();
      context.moveTo(startX, startY);
      context.bezierCurveTo(
        startX + 90,
        startY - 70,
        endX - 90,
        endY + 70,
        endX,
        endY
      );
      context.stroke();
    }

    nodes.forEach((node) => {
      const x = node.x * width;
      const y = node.y * height;

      context.beginPath();
      context.fillStyle = "rgba(141, 245, 200, 0.14)";
      context.arc(x, y, 26, 0, Math.PI * 2);
      context.fill();

      context.beginPath();
      context.fillStyle = "#8df5c8";
      context.arc(x, y, 7, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "rgba(255, 255, 255, 0.74)";
      context.font = "700 12px Inter, Arial";
      context.fillText(node.label, x - 22, y + 42);
    });

    packets.forEach((packet) => {
      packet.progress += packet.speed;
      if (packet.progress > 1) {
        packet.progress = 0;
        packet.path = (packet.path + 1) % (nodes.length - 1);
      }

      const start = nodes[packet.path];
      const end = nodes[packet.path + 1];
      const x = (start.x + (end.x - start.x) * packet.progress) * width;
      const y =
        (start.y + (end.y - start.y) * packet.progress) * height +
        Math.sin(packet.progress * Math.PI) * -44;

      context.beginPath();
      context.fillStyle = "rgba(14, 165, 233, 0.95)";
      context.shadowColor = "rgba(14, 165, 233, 0.9)";
      context.shadowBlur = 14;
      context.arc(x, y, packet.size, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

startFlowCanvas();
