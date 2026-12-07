(() => {
  "use strict";

  const scenes = [
    {
      phase: "01 / ПЕРВЫЙ ЭТАП",
      kicker: "01 — БЕРЕЖНАЯ МОЙКА",
      title: "Чистота<br><em>с самого начала.</em>",
      text: "Удаляем дорожную плёнку и поверхностные загрязнения, чтобы подготовить кузов к точной диагностике. Никакой спешки — только деликатный подход.",
      label: "ПРЕДВАРИТЕЛЬНАЯ МОЙКА"
    },
    {
      phase: "02 / ДИАГНОСТИКА ПОКРЫТИЯ",
      kicker: "02 — ТОЧНОСТЬ И КОНТРОЛЬ",
      title: "Сначала анализ.<br><em>Затем результат.</em>",
      text: "Измеряем толщину лакокрасочного покрытия и оцениваем состояние поверхности. Так мы выбираем подходящий способ коррекции для каждого участка.",
      label: "ДИАГНОСТИКА И ПОДГОТОВКА"
    },
    {
      phase: "03 / КОРРЕКЦИЯ ЛАКА",
      kicker: "03 — УВЕРЕННОЕ ДВИЖЕНИЕ",
      title: "Уверенное<br><em>движение.</em>",
      text: "Аккуратная машинная полировка помогает уменьшить видимость мелких дефектов и вернуть лаку чистоту отражения.",
      label: "ДЕЛИКАТНАЯ ПОЛИРОВКА"
    },
    {
      phase: "04 / ФИНИШНАЯ ОБРАБОТКА",
      kicker: "04 — ГЛУБИНА БЛЕСКА",
      title: "Глубокий блеск.<br><em>Чистое отражение.</em>",
      text: "Последовательно доводим поверхность, уделяя внимание равномерности блеска и внешнему виду каждой панели.",
      label: "ФИНИШНАЯ ПОЛИРОВКА"
    },
    {
      phase: "05 / КОНТРОЛЬ КАЧЕСТВА",
      kicker: "05 — ПРОВЕРКА ПОД СВЕТОМ",
      title: "Ни одна деталь<br><em>не останется без внимания.</em>",
      text: "Проверяем результат при направленном освещении, чтобы оценить качество обработки под разными углами.",
      label: "ФИНАЛЬНАЯ ПРОВЕРКА"
    },
    {
      phase: "06 / РЕЗУЛЬТАТ BETA",
      kicker: "06 — АВТОМОБИЛЬ ГОТОВ",
      title: "Совершенство,<br><em>которое заметно.</em>",
      text: "Финальный осмотр завершён. Автомобиль готов вернуться на дорогу — чистый, ухоженный и с выразительным блеском.",
      label: "РЕЗУЛЬТАТ BETA"
    }
  ];

  const $ = selector => document.querySelector(selector);
  const experience = $(".experience");
  const caption = $(".scene-caption");
  const refs = {
    number: $("#step-number"),
    kicker: $("#step-kicker"),
    title: $("#step-title"),
    text: $("#step-text"),
    label: $("#step-label"),
    phase: $("#scene-phase"),
    fill: $("#progress-fill")
  };

  const videos = [$("#process-video"), $("#process-video-next")].filter(Boolean);
  const clips = [
    // Fresh cinematic Pexels footage, selected to keep the six-step story visually varied.
    { scene: 0, src: "https://www.pexels.com/download/video/4863266/" },
    { scene: 1, src: "https://www.pexels.com/download/video/6157864/" },
    { scene: 2, src: "https://www.pexels.com/download/video/6157904/" },
    { scene: 3, src: "https://www.pexels.com/download/video/6158133/" },
    { scene: 4, src: "https://www.pexels.com/download/video/6872093/" },
    { scene: 5, src: "https://www.pexels.com/download/video/6161372/" }
  ];

  let activeVideoIndex = -1;
  let activeClipScene = -1;
  let pendingClipScene = -1;
  let scrollFrame = 0;
  let currentScene = -1;

  function clearFadeTimer(video) {
    if (video && video._noirFadeTimer) {
      window.clearTimeout(video._noirFadeTimer);
      video._noirFadeTimer = 0;
    }
  }

  function activateVideo(video, index, sceneIndex) {
    if (pendingClipScene !== sceneIndex || video.dataset.scene !== String(sceneIndex)) return;

    // A video can become the target again during a fast reverse scroll.
    // Cancel its old fade-out callback before making it visible.
    clearFadeTimer(video);
    video.classList.add("is-active");

    const previousIndex = activeVideoIndex;
    const previous = previousIndex >= 0 ? videos[previousIndex] : null;
    activeVideoIndex = index;
    activeClipScene = sceneIndex;
    pendingClipScene = -1;

    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {
        // Muted inline playback is attempted automatically; the poster gradient remains as fallback.
      });
    }

    if (previous && previous !== video) {
      clearFadeTimer(previous);
      previous._noirFadeTimer = window.setTimeout(() => {
        if (activeVideoIndex === previousIndex) {
          previous._noirFadeTimer = 0;
          return;
        }
        previous.classList.remove("is-active");
        previous.pause();
        previous._noirFadeTimer = 0;
      }, 450);
    }
  }

  // Phones load only the current scene clip on demand to preserve the video portfolio
  // without downloading or decoding two full-screen videos at once.
  const mobilePerformanceMode = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;

  function setupVideo(video, index) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("muted", "");
    video.loop = true;
    // iOS Safari may defer a dynamically assigned video source indefinitely with preload="none".
    // Allow the selected clip to buffer while retaining lazy, one-scene-at-a-time loading.
    video.preload = "auto";

    video.addEventListener("canplay", () => {
      activateVideo(video, index, Number(video.dataset.scene));
    });

    video.addEventListener("error", () => {
      if (video.dataset.retry !== "1" &&
          video.dataset.scene === String(pendingClipScene)) {
        video.dataset.retry = "1";
        const base = video.dataset.baseSrc || video.src;
        video.src = base + (base.includes("?") ? "&" : "?") + "retry=1";
        video.load();
      } else if (video.dataset.scene === String(pendingClipScene)) {
        pendingClipScene = -1;
      }
      // The previously active video is deliberately left on screen.
    });
  }

  videos.forEach(setupVideo);

  function requestClip(sceneIndex) {
    const clip = clips.find(item => item.scene === sceneIndex);
    if (!clip || !videos.length) return;

    if (sceneIndex === activeClipScene || sceneIndex === pendingClipScene) return;

    // Alternate video elements on every device: keep the previous frame visible
    // until the next clip is ready, then cross-fade without a blank interval.
    const targetIndex = activeVideoIndex === 0 ? 1 : 0;
    const target = videos[targetIndex];
    if (!target) return;

    clearFadeTimer(target);
    pendingClipScene = sceneIndex;
    target.pause();
    target.classList.remove("is-active");
    target.dataset.scene = String(sceneIndex);
    target.dataset.retry = "0";
    target.dataset.baseSrc = clip.src;
    target.src = clip.src;
    target.load();
  }

  function render(progress) {
    const safeProgress = Math.max(0, Math.min(0.999999, progress));
    const sceneIndex = Math.min(scenes.length - 1, Math.floor(safeProgress * scenes.length));

    if (refs.fill) refs.fill.style.width = (safeProgress * 100) + "%";
    requestClip(sceneIndex);

    // Stage six intentionally keeps the last successfully loaded clip visible.
    // This avoids a blank flash while the final title is on screen.
    if (sceneIndex === currentScene) return;
    currentScene = sceneIndex;

    const scene = scenes[sceneIndex];
    if (!scene) return;
    if (caption) {
      caption.classList.add("is-updating");
      caption.classList.remove("is-scene-enter");
      // Restart the short text reveal for each chapter without affecting video loading.
      void caption.offsetWidth;
      caption.classList.add("is-scene-enter");
    }

    if (refs.number) refs.number.textContent = String(sceneIndex + 1).padStart(2, "0");
    if (refs.kicker) refs.kicker.textContent = scene.kicker;
    if (refs.title) refs.title.innerHTML = scene.title;
    if (refs.text) refs.text.textContent = scene.text;
    if (refs.label) refs.label.textContent = scene.label;
    if (refs.phase) refs.phase.textContent = scene.phase;

    requestAnimationFrame(() => {
      if (caption) caption.classList.remove("is-updating");
    });
  }

  function measureProgress() {
    if (!experience) return 0;
    const rect = experience.getBoundingClientRect();
    const scrollableDistance = Math.max(1, experience.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -rect.top / scrollableDistance));
  }

  function onScrollOrResize() {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = 0;
      const quickService = document.querySelector("#quick-service");
  const quickCar = document.querySelector("#quick-car");
  const quickSummary = document.querySelector("#quick-summary");
  function updateQuickSummary() {
    if (quickSummary) quickSummary.textContent = "Выбрано: " + (quickService?.value || "Детейлинг") + " · " + (quickCar?.value || "Седан / хэтчбек");
  }
  quickService?.addEventListener("change", updateQuickSummary);
  quickCar?.addEventListener("change", updateQuickSummary);
  updateQuickSummary();

  render(measureProgress());
    });
  }

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  window.addEventListener("pageshow", onScrollOrResize);

  render(measureProgress());
  window.addEventListener("load", onScrollOrResize, { once: true });

  // Premium service selector and booking preview (no external submission connected yet).
  const servicesTrigger = document.querySelector(".services-orb");
  document.querySelectorAll("[data-open-services]").forEach(button => button.addEventListener("click", () => servicesTrigger?.click()));
  const servicesDrawer = document.querySelector("#services-drawer");
  const servicesOverlay = document.querySelector("#services-overlay");
  const servicesClose = document.querySelector(".services-close");
  const serviceGroups = Array.from(document.querySelectorAll(".service-group"));
  const serviceOptions = Array.from(document.querySelectorAll(".service-option"));
  const selectedServiceLabel = document.querySelector("#selected-service");
  const bookingServiceLabel = document.querySelector("#booking-service");
  const bookingSubservices = document.querySelector("#booking-subservices");
  const servicesBook = document.querySelector(".services-book");
  const servicesListView = document.querySelector(".services-view--list");
  const servicesBookingView = document.querySelector(".services-view--booking");
  const servicesBack = document.querySelector(".services-back");
  const bookingForm = document.querySelector(".booking-form");
  let selectedService = "Детейлинг";
  function getSelectedSubservices() {
    const activeGroup = serviceGroups.find(group => group.dataset.group === selectedService);
    if (!activeGroup) return [];
    const checked = Array.from(activeGroup.querySelectorAll('input[type="checkbox"]:checked, input[type="radio"]:checked'));
    return checked.map(input => input.value);
  }
  function updateBookingSummary() {
    if (bookingServiceLabel) bookingServiceLabel.textContent = selectedService;
    if (bookingSubservices) {
      const items = getSelectedSubservices();
      bookingSubservices.textContent = items.length ? items.join(" · ") : "Дополнительные услуги не выбраны";
    }
  }

  function openServices() {
    if (!servicesDrawer || !servicesOverlay) return;
    if (servicesBookingView) servicesBookingView.hidden = true;
    if (servicesListView) servicesListView.hidden = false;
    servicesOverlay.hidden = false;
    requestAnimationFrame(() => {
      servicesOverlay.classList.add("is-visible");
      servicesDrawer.classList.add("is-open");
    });
    servicesDrawer.setAttribute("aria-hidden", "false");
    servicesTrigger?.setAttribute("aria-expanded", "true");
    document.body.classList.add("services-menu-open");
    servicesClose?.focus();
  }
  function closeServices() {
    if (!servicesDrawer || !servicesOverlay) return;
    servicesDrawer.classList.remove("is-open");
    servicesOverlay.classList.remove("is-visible");
    servicesDrawer.setAttribute("aria-hidden", "true");
    servicesTrigger?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("services-menu-open");
    window.setTimeout(() => { servicesOverlay.hidden = true; }, 380);
    servicesTrigger?.focus();
  }
  servicesTrigger?.addEventListener("click", openServices);
  servicesClose?.addEventListener("click", closeServices);
  servicesOverlay?.addEventListener("click", closeServices);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && servicesDrawer?.classList.contains("is-open")) closeServices();
  });
  serviceGroups.forEach(group => {
    const option = group.querySelector(".service-option");
    const suboptions = group.querySelector(".service-suboptions");
    option?.addEventListener("click", () => {
      selectedService = group.dataset.group || "Детейлинг";
      serviceGroups.forEach(item => {
        const active = item === group;
        item.classList.toggle("is-expanded", active);
        const itemButton = item.querySelector(".service-option");
        const itemSuboptions = item.querySelector(".service-suboptions");
        itemButton?.classList.toggle("is-selected", active);
        itemButton?.setAttribute("aria-expanded", String(active));
        if (itemSuboptions) itemSuboptions.hidden = !active;
      });
      if (selectedServiceLabel) selectedServiceLabel.textContent = selectedService;
      updateBookingSummary();
    });
    suboptions?.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(input => input.addEventListener("change", updateBookingSummary));
  });
  servicesBook?.addEventListener("click", () => {
    if (servicesListView) servicesListView.hidden = true;
    if (servicesBookingView) servicesBookingView.hidden = false;
    updateBookingSummary();
  });
  servicesBack?.addEventListener("click", () => {
    if (servicesBookingView) servicesBookingView.hidden = true;
    if (servicesListView) servicesListView.hidden = false;
  });
  bookingForm?.addEventListener("submit", async event => {
    event.preventDefault();
    const existing = bookingForm.querySelector(".booking-confirmation");
    if (existing) existing.remove();
    const status = document.createElement("p");
    status.className = "booking-confirmation";
    status.setAttribute("role", "status");
    bookingForm.appendChild(status);

    const submitButton = bookingForm.querySelector('button[type="submit"], input[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    status.textContent = "Отправляем заявку…";

    const formData = new FormData(bookingForm);
    const chosen = getSelectedSubservices();
    try {
      const response = await fetch("https://detailing-studio-demo-bot.onrender.com/site-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") || "").trim(),
          phone: String(formData.get("phone") || "").trim(),
          note: String(formData.get("note") || "").trim(),
          service: selectedService,
          subservices: chosen
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Не удалось отправить заявку");
      }
      status.textContent = "Заявка отправлена! Мы скоро свяжемся с вами.";
      bookingForm.reset();
    } catch (error) {
      console.error("Booking form submission failed:", error);
      status.textContent = "Не удалось отправить заявку. Попробуйте ещё раз чуть позже или свяжитесь с нами другим способом.";
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });


  // Smooth before/after slider: update visual styles at most once per display frame.
  const comparison = document.querySelector(".before-after-visual");
  const comparisonRange = document.querySelector(".before-after-range");
  if (comparison && comparisonRange) {
    let isDraggingComparison = false;
    let pendingPointerX = null;
    let comparisonFrame = 0;
    const renderComparison = preciseValue => {
      const value = Math.max(5, Math.min(95, preciseValue));
      comparison.style.setProperty("--split", value.toFixed(2) + "%");
      comparisonRange.value = String(Math.round(value));
      comparisonRange.setAttribute("aria-valuetext", Math.round(value) + "% после");
    };
    const queuePointerUpdate = clientX => {
      pendingPointerX = clientX;
      if (comparisonFrame) return;
      comparisonFrame = requestAnimationFrame(() => {
        comparisonFrame = 0;
        if (pendingPointerX === null) return;
        const rect = comparison.getBoundingClientRect();
        if (!rect.width) return;
        renderComparison(((pendingPointerX - rect.left) / rect.width) * 100);
        pendingPointerX = null;
      });
    };
    comparison.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      isDraggingComparison = true;
      comparison.setPointerCapture(event.pointerId);
      queuePointerUpdate(event.clientX);
    });
    comparison.addEventListener("pointermove", event => {
      if (isDraggingComparison) queuePointerUpdate(event.clientX);
    });
    const stopComparisonDrag = () => {
      isDraggingComparison = false;
      pendingPointerX = null;
      if (comparisonFrame) {
        cancelAnimationFrame(comparisonFrame);
        comparisonFrame = 0;
      }
    };
    comparison.addEventListener("pointerup", stopComparisonDrag);
    comparison.addEventListener("pointercancel", stopComparisonDrag);
    comparisonRange.addEventListener("input", () => renderComparison(Number(comparisonRange.value)));
    comparisonRange.addEventListener("change", () => renderComparison(Number(comparisonRange.value)));
    renderComparison(Number(comparisonRange.value));
  }

  // Lightweight scroll reveals. Keeps all content visible if IntersectionObserver is unavailable.
  const revealTargets = document.querySelectorAll(
    ".section-heading, .premium-card, .benefit-list article, .quick-pick, .steps-grid article, .studio-strip, .contact"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    revealTargets.forEach(element => {
      element.classList.add("reveal-item");
      revealObserver.observe(element);
    });
  }

})();