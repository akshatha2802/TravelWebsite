// script.js
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Sticky nav shrink + active link on scroll ---------- */
  const siteNav = document.getElementById("siteNav");
  const sections = document.querySelectorAll("main section[id]");
  const navLinkEls = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    siteNav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(section => sectionObserver.observe(section));

  /* ---------- Reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated stat counters ---------- */
  const statEls = document.querySelectorAll(".stamp-num");
  const countUp = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };

  const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  statEls.forEach(el => statObserver.observe(el));

  /* ---------- Itinerary filtering ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const itinCards = document.querySelectorAll(".itin-card");
  const filterEmpty = document.getElementById("filterEmpty");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      itinCards.forEach(card => {
        const match = filter === "all" || card.dataset.region === filter;
        card.style.display = match ? "" : "none";
        if (match) visibleCount++;
      });

      filterEmpty.hidden = visibleCount !== 0;
    });
  });

  /* ---------- Contact form validation ---------- */
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  const fields = {
    name: { input: document.getElementById("name"), error: document.getElementById("nameError") },
    email: { input: document.getElementById("email"), error: document.getElementById("emailError") },
    message: { input: document.getElementById("message"), error: document.getElementById("messageError") },
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (key, msg) => {
    fields[key].input.closest(".field").classList.toggle("has-error", Boolean(msg));
    fields[key].error.textContent = msg || "";
  };

  const validate = () => {
    let valid = true;

    if (!fields.name.input.value.trim()) {
      setError("name", "Please enter your name.");
      valid = false;
    } else setError("name", "");

    if (!emailRegex.test(fields.email.input.value.trim())) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    } else setError("email", "");

    if (fields.message.input.value.trim().length < 10) {
      setError("message", "Tell us a bit more — at least 10 characters.");
      valid = false;
    } else setError("message", "");

    return valid;
  };

  Object.values(fields).forEach(({ input }) => {
    input.addEventListener("blur", validate);
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) {
      formStatus.textContent = "Please fix the fields highlighted above.";
      formStatus.classList.remove("is-success");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-text").textContent = "Sending…";
    formStatus.textContent = "";

    // Simulated async submit — replace with a real endpoint call.
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn-text").textContent = "Send Message";
      formStatus.textContent = "Thanks — a routes specialist will be in touch within two business days.";
      formStatus.classList.add("is-success");
      contactForm.reset();
    }, 900);
  });

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterStatus = document.getElementById("newsletterStatus");

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    if (!emailRegex.test(input.value.trim())) {
      newsletterStatus.textContent = "That doesn't look like a valid email.";
      return;
    }
    newsletterStatus.textContent = "You're on the list.";
    newsletterForm.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});