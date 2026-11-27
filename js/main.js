/**
 * Portfolio — DAMASSOH Houéssè Berthilde
 * Interactions : navigation active, menu mobile, filtre des expériences,
 * animations d'apparition discrètes et assistance à la prise de contact.
 */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 1. État du header au défilement
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  // 2. Menu mobile
  const toggleMobileMenu = (forceClose = false) => {
    if (!mobileBtn || !mobileDrawer) return;
    const isOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
  };

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => toggleMobileMenu());
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  // 3. Suivi de la section active dans la navigation
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 4. Révélation discrète au défilement
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Filtrage des expériences par type de structure
  const filterBtns = document.querySelectorAll(".filter-btn");
  const experienceCards = document.querySelectorAll(".experience-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle("active", isCurrent);
        item.setAttribute("aria-selected", String(isCurrent));
      });

      experienceCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // 6. Copie rapide de l'adresse email
  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.textContent;
        btn.textContent = "Copié";
        setTimeout(() => {
          btn.textContent = original;
        }, 2000);
      } catch {
        btn.textContent = text;
      }
    });
  });

  // 7. Formulaire de contact (préparation mailto sans backend)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("messageSubject").value.trim();
      const message = document.getElementById("messageBody").value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Merci de renseigner tous les champs avant l’envoi.";
        return;
      }

      const mailtoBody = `Nom / Organisation : ${name}\nEmail : ${email}\n\n${message}`;
      const mailtoUrl = `mailto:berthilde@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      formStatus.textContent = "Ouverture de votre messagerie pour envoyer le message à berthilde@gmail.com…";
      window.location.href = mailtoUrl;
    });
  }

  // Combined ReactiveGrid + Fibre Arc Background Animation
  const bgCanvas = document.getElementById("bgCanvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (bgCanvas && !prefersReducedMotion) {
    const ctx = bgCanvas.getContext("2d");
    const cellSize = 48;
    const gridRadius = 165;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let intensities = new Float32Array(0);
    const mouse = { x: -9999, y: -9999, active: false, normX: 0.5, normY: 0.5, targetX: 0.5, targetY: 0.5 };

    const arcs = [
      { y1: 0.18, cy1: 0.62, cy2: -0.08, y2: 0.42, speed: 0.0022, offset: 0.0, len: 0.24, width: 1.6, alpha: 0.65 },
      { y1: 0.82, cy1: 0.22, cy2: 0.92, y2: 0.25, speed: 0.0017, offset: 0.35, len: 0.28, width: 1.4, alpha: 0.52 },
      { y1: 0.05, cy1: 0.48, cy2: 0.34, y2: 0.88, speed: 0.0014, offset: 0.68, len: 0.22, width: 1.2, alpha: 0.45 },
      { y1: 0.62, cy1: 0.12, cy2: 0.78, y2: 0.54, speed: 0.0025, offset: 0.18, len: 0.20, width: 1.8, alpha: 0.72 },
      { y1: 0.38, cy1: 0.85, cy2: 0.15, y2: 0.72, speed: 0.0019, offset: 0.52, len: 0.26, width: 1.1, alpha: 0.40 },
      { y1: 0.92, cy1: 0.52, cy2: 0.18, y2: 0.08, speed: 0.0015, offset: 0.84, len: 0.24, width: 1.5, alpha: 0.55 }
    ];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      bgCanvas.width = width * dpr;
      bgCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;
      intensities = new Float32Array(cols * rows);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
        mouse.targetX = e.clientX / Math.max(width, 1);
        mouse.targetY = e.clientY / Math.max(height, 1);
      },
      { passive: true }
    );

    window.addEventListener("mouseleave", () => {
      mouse.active = false;
    });

    const cubicPoint = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return {
        x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
        y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
      };
    };

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Layer 1: ReactiveGrid
      ctx.strokeStyle = "rgba(245, 242, 235, 0.024)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      const ambientX = width * 0.68 + Math.cos(tick * 0.7) * (width * 0.16);
      const ambientY = height * 0.38 + Math.sin(tick * 0.5) * (height * 0.14);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cx = c * cellSize + cellSize * 0.5;
          const cy = r * cellSize + cellSize * 0.5;

          let target = 0;
          if (mouse.active) {
            const dist = Math.hypot(mouse.x - cx, mouse.y - cy);
            if (dist < gridRadius) {
              target = Math.pow(1 - dist / gridRadius, 1.6);
            }
          }

          const adist = Math.hypot(ambientX - cx, ambientY - cy);
          if (adist < 135) {
            target = Math.max(target, (1 - adist / 135) * 0.22);
          }

          intensities[idx] += (target - intensities[idx]) * (target > intensities[idx] ? 0.22 : 0.055);
          const val = intensities[idx];

          if (val > 0.012) {
            const x = c * cellSize;
            const y = r * cellSize;
            ctx.fillStyle = `rgba(200, 155, 43, ${(val * 0.11).toFixed(4)})`;
            ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

            ctx.strokeStyle = `rgba(200, 155, 43, ${(val * 0.30).toFixed(4)})`;
            ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);

            ctx.fillStyle = `rgba(217, 172, 56, ${(val * 0.58).toFixed(4)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.4 + val * 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Layer 2: Fibre Arc
      mouse.normX += (mouse.targetX - mouse.normX) * 0.04;
      mouse.normY += (mouse.targetY - mouse.normY) * 0.04;
      const shiftX = (mouse.normX - 0.5) * 40;
      const shiftY = (mouse.normY - 0.5) * 35;

      arcs.forEach((arc) => {
        arc.offset = (arc.offset + arc.speed) % 1;

        const p0 = { x: -width * 0.08, y: height * arc.y1 };
        const p1 = { x: width * 0.32 + shiftX, y: height * arc.cy1 + shiftY };
        const p2 = { x: width * 0.68 - shiftX, y: height * arc.cy2 - shiftY };
        const p3 = { x: width * 1.08, y: height * arc.y2 };

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.strokeStyle = "rgba(245, 242, 235, 0.028)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const steps = 26;
        const startT = arc.offset - arc.len;
        for (let i = 0; i < steps; i++) {
          const t0 = startT + (i / steps) * arc.len;
          const t1 = startT + ((i + 1) / steps) * arc.len;
          if (t1 < 0 || t0 > 1) continue;

          const a = cubicPoint(p0, p1, p2, p3, Math.max(0, Math.min(1, t0)));
          const b = cubicPoint(p0, p1, p2, p3, Math.max(0, Math.min(1, t1)));

          const fade = Math.sin((i / steps) * Math.PI);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(217, 172, 56, ${(fade * arc.alpha).toFixed(3)})`;
          ctx.lineWidth = arc.width + fade * 1.1;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      });

      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);
  }
});
