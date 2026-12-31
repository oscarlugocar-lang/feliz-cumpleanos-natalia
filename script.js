(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Hilo sutil de progreso de lectura
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("readingProgress");
  const updateReadingProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
  };
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress, { passive: true });
  updateReadingProgress();

  /* ------------------------------------------------------------------------
     2. Aparición editorial suave al desplazarse
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     3. Notas de papel dobladas (desplegar / guardar cada deseo)
     ------------------------------------------------------------------------ */
  const wishButtons = document.querySelectorAll(".folded-note");
  wishButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
      const statusEl = btn.querySelector(".folded-note__status");
      if (statusEl) {
        statusEl.textContent = isOpen ? "Abierta" : "Abrir nota";
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Regalo animado con ramo de flores ("Te quiero mucho")
     ------------------------------------------------------------------------ */
  const giftStage = document.getElementById("giftStage");
  const giftTriggerBtn = document.getElementById("giftTriggerBtn");
  const giftPrompt = document.getElementById("giftPrompt");
  const replayGiftBtn = document.getElementById("replayGiftBtn");

  const openGiftBox = () => {
    if (!giftStage || !giftTriggerBtn) return;
    const alreadyOpen = giftStage.classList.contains("is-opened");
    if (alreadyOpen) return;

    giftStage.classList.add("is-opened");
    giftTriggerBtn.setAttribute("aria-expanded", "true");
    if (giftPrompt) {
      giftPrompt.textContent = "Un ramo hecho para ti que nunca pierde su color.";
    }
    if (replayGiftBtn) {
      replayGiftBtn.hidden = false;
    }
    if (!prefersReducedMotion) {
      launchPaperPetals(52);
    }
  };

  if (giftTriggerBtn && giftStage) {
    giftTriggerBtn.addEventListener("click", openGiftBox);
  }

  if (replayGiftBtn && giftStage && giftTriggerBtn) {
    replayGiftBtn.addEventListener("click", () => {
      giftStage.classList.remove("is-opened");
      giftTriggerBtn.setAttribute("aria-expanded", "false");
      if (giftPrompt) {
        giftPrompt.textContent =
          "Toca la caja para desatar el lazo y descubrir lo que guarda adentro.";
      }
      replayGiftBtn.hidden = true;
      // Volver a abrir suavemente para disfrutar la animación completa
      window.setTimeout(() => {
        openGiftBox();
      }, 420);
    });
  }

  /* ------------------------------------------------------------------------
     5. Velita de cumpleaños interactiva ("Pide un deseo y sopla la vela")
     ------------------------------------------------------------------------ */
  const candleStage = document.getElementById("candleStage");
  const candleBtn = document.getElementById("candleBtn");
  const candleBtnLabel = document.getElementById("candleBtnLabel");
  const wishBlessing = document.getElementById("wishBlessing");
  const relightCandleBtn = document.getElementById("relightCandleBtn");

  const setCandleBlown = (blown) => {
    if (!candleStage || !candleBtn) return;
    candleStage.classList.toggle("is-blown", blown);
    candleBtn.setAttribute("aria-pressed", String(blown));
    if (candleBtnLabel) {
      candleBtnLabel.textContent = blown
        ? "Vela soplada — deseo en camino"
        : "Tocar para soplar la vela";
    }
    if (wishBlessing) {
      wishBlessing.hidden = !blown;
    }
    if (blown && !prefersReducedMotion) {
      launchPaperPetals(28);
    }
  };

  if (candleBtn && candleStage) {
    candleBtn.addEventListener("click", () => {
      const isBlown = candleStage.classList.contains("is-blown");
      if (!isBlown) {
        setCandleBlown(true);
      }
    });
  }

  if (relightCandleBtn) {
    relightCandleBtn.addEventListener("click", () => {
      setCandleBlown(false);
    });
  }

  /* ------------------------------------------------------------------------
     6. Sello de lacre y posdata secreta + delicada lluvia de papel dorado
     ------------------------------------------------------------------------ */
  const waxSealBtn = document.getElementById("waxSealBtn");
  const waxSealLabel = document.getElementById("waxSealLabel");
  const postscriptCard = document.getElementById("postscriptCard");
  let sealCelebrated = false;

  if (waxSealBtn && postscriptCard) {
    waxSealBtn.addEventListener("click", () => {
      const willOpen = postscriptCard.hidden;
      postscriptCard.hidden = !willOpen;
      waxSealBtn.classList.toggle("is-opened", willOpen);
      waxSealBtn.setAttribute("aria-expanded", String(willOpen));

      if (waxSealLabel) {
        waxSealLabel.textContent = willOpen
          ? "Sello abierto — guardar posdata"
          : "Toca el sello de lacre para abrir la posdata";
      }

      if (willOpen && !sealCelebrated && !prefersReducedMotion) {
        sealCelebrated = true;
        launchPaperPetals(42);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Visor limpio para ver la fotografía en grande
     ------------------------------------------------------------------------ */
  const openLightboxBtn = document.getElementById("openLightboxBtn");
  const photoLightbox = document.getElementById("photoLightbox");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  const closeLightbox = () => {
    if (!photoLightbox || photoLightbox.hidden) return;
    photoLightbox.hidden = true;
    document.body.style.overflow = "";
    if (openLightboxBtn) openLightboxBtn.focus();
  };

  if (openLightboxBtn && photoLightbox) {
    openLightboxBtn.addEventListener("click", () => {
      photoLightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeLightboxBtn) closeLightboxBtn.focus();
    });
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     8. Animación poética de pétalos / papel dorado
     ------------------------------------------------------------------------ */
  let activePetalFrame = 0;

  function launchPaperPetals(count = 42) {
    const canvas = document.getElementById("petalCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (activePetalFrame) {
      cancelAnimationFrame(activePetalFrame);
      activePetalFrame = 0;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = [
      "rgba(194, 135, 64, 0.72)",
      "rgba(158, 62, 59, 0.62)",
      "rgba(221, 178, 121, 0.75)",
      "rgba(141, 154, 126, 0.58)",
      "rgba(235, 211, 184, 0.8)"
    ];

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.45,
      size: 4 + Math.random() * 6,
      speedY: 0.9 + Math.random() * 1.4,
      driftX: (Math.random() - 0.5) * 0.8,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.025,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.95
    }));

    const startTime = performance.now();
    const duration = 5600;

    const frame = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const fade = elapsed > duration - 1400 ? Math.max(0, (duration - elapsed) / 1400) : 1;

      particles.forEach((p) => {
        p.swayPhase += p.swaySpeed;
        p.x += p.driftX + Math.sin(p.swayPhase) * 0.65;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity * fade;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (elapsed < duration) {
        activePetalFrame = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        activePetalFrame = 0;
      }
    };

    activePetalFrame = requestAnimationFrame(frame);
  }
})();
