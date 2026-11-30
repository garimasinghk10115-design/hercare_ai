/* =========================================================
   HerCare AI – JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  /* ---------- Navbar shadow, back-to-top, active link ---------- */
  const navbar = document.getElementById("navbar");
  const backTop = document.getElementById("backTop");
  const sections = document.querySelectorAll("main section[id]");
  const links = navLinks.querySelectorAll("a:not(.btn)");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 20);
    backTop.classList.toggle("show", y > 500);

    let current = "home";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Scroll reveal animation ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Cycle estimator ---------- */
  const cycleForm = document.getElementById("cycleForm");
  const cycleResult = document.getElementById("cycleResult");

  function formatDate(date) {
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }
  function addDays(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }

  cycleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const lastValue = document.getElementById("lastPeriod").value;
    const length = parseInt(document.getElementById("cycleLength").value, 10);

    if (!lastValue || isNaN(length) || length < 21 || length > 45) {
      cycleResult.innerHTML =
        '<p class="res-error">Please enter a valid date and a cycle length between 21 and 45 days.</p>';
      return;
    }

    const last = new Date(lastValue);
    const nextPeriod = addDays(last, length);
    const ovulation = addDays(nextPeriod, -14); // ovulation ≈ 14 days before next period
    const fertileStart = addDays(ovulation, -5);
    const fertileEnd = addDays(ovulation, 1);

    cycleResult.innerHTML = `
      <div class="res-item">🩸 <strong>Next period (approx.):</strong> ${formatDate(nextPeriod)}</div>
      <div class="res-item">🥚 <strong>Ovulation (approx.):</strong> ${formatDate(ovulation)}</div>
      <div class="res-item">🌸 <strong>Fertile window:</strong> ${formatDate(fertileStart)} – ${formatDate(fertileEnd)}</div>
      <p class="small" style="margin-top:10px">These are estimates only and cycles vary. Not for contraception.</p>
    `;
  });

  /* ---------- Contact form validation ---------- */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  function setError(id, message) {
    const input = document.getElementById(id);
    document.getElementById(id + "Error").textContent = message;
    input.closest(".field").classList.toggle("invalid", Boolean(message));
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    setError("name", "");
    setError("email", "");
    setError("message", "");

    if (name.length < 2) { setError("name", "Please enter your name."); valid = false; }
    if (!emailPattern.test(email)) { setError("email", "Please enter a valid email address."); valid = false; }
    if (message.length < 10) { setError("message", "Message should be at least 10 characters."); valid = false; }

    if (valid) {
      // NOTE: This is a front-end demo. To really receive messages, connect
      // a service like Formspree, EmailJS or your own backend here.
      formSuccess.textContent = "Thank you, " + name + "! Your message has been received. 💜";
      contactForm.reset();
    }
  });

  /* =======================================================
     ASK HERCARE AI – demo assistant
     -------------------------------------------------------
     This is a simple keyword-based demo so the section works
     right now. When you add Botpress, you can delete this
     part (and the #chatBox / #chatForm in index.html).
     ======================================================= */
  const chatBox = document.getElementById("chatBox");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  const DISCLAIMER = "\n\n⚕️ This is general information, not medical advice. Please consult a doctor for your situation.";

  const knowledge = [
    {
      keys: ["hello", "hi", "hey", "good morning", "good evening"],
      answer: "Hello! 💜 I can help with PCOS/PCOD, anaemia, periods, breast health and reproductive health. What would you like to know?",
      noDisclaimer: true,
    },
    {
      keys: ["pcos", "pcod", "polycystic"],
      answer:
        "PCOS/PCOD are common hormonal conditions that can cause irregular periods, acne, extra hair growth, weight gain and difficulty conceiving.\n\nHelpful steps: a balanced diet, regular exercise, good sleep, stress control and following your doctor's advice. See a doctor if your periods are very irregular or you are trying to conceive.",
    },
    {
      keys: ["anaemia", "anemia", "haemoglobin", "hemoglobin", "iron", "tired", "fatigue"],
      answer:
        "Anaemia means low haemoglobin or red blood cells. Common signs are tiredness, pale skin, dizziness and shortness of breath.\n\nIron-rich foods such as spinach, lentils, beetroot, dates and eggs help, and vitamin C improves absorption. A blood test confirms anaemia, and iron supplements should be taken only on medical advice.",
    },
    {
      keys: ["cramp", "period pain", "painful period", "dysmenorrhea"],
      answer:
        "To ease period cramps you can try a warm heating pad, light exercise or stretching, staying hydrated and getting enough rest.\n\nSee a doctor if the pain is severe, gets worse over time or stops you from doing daily activities.",
    },
    {
      keys: ["period", "menstrual", "menstruation", "cycle", "irregular", "missed"],
      answer:
        "A typical menstrual cycle is about 21–35 days, with bleeding lasting 2–7 days. Stress, weight changes, PCOS and thyroid problems can make periods irregular.\n\nTracking your cycle helps. Please see a doctor if you miss periods for 3 months, bleed very heavily or have severe pain.",
    },
    {
      keys: ["breast", "lump", "mammogram", "self exam", "self-exam"],
      answer:
        "Breast self-awareness: look for changes in shape or skin, and gently feel the breast and armpit area regularly, ideally a few days after your period.\n\nReport any new lump, nipple discharge, skin dimpling or persistent pain to a doctor. Most lumps are not cancer, but they should always be checked.",
    },
    {
      keys: ["pregnan", "fertility", "conceive", "ovulation", "folic"],
      answer:
        "For a healthy pregnancy: take folic acid as advised, eat a balanced diet, attend regular antenatal check-ups, stay active and avoid smoking and alcohol.\n\nIf you have been trying to conceive for 6–12 months without success, consider speaking to a doctor.",
    },
    {
      keys: ["contracepti", "birth control", "pill"],
      answer:
        "There are many safe contraception options, such as barrier methods, hormonal methods and long-acting methods. The right choice depends on your health and goals, so please discuss options with a gynaecologist.",
    },
    {
      keys: ["menopause", "hot flush", "hot flash"],
      answer:
        "Menopause usually happens between 45 and 55 years. Symptoms like hot flushes, sleep problems and mood changes are common. Exercise, calcium, vitamin D and medical support can help, so talk to your doctor about options.",
    },
    {
      keys: ["emergency", "heavy bleeding", "faint", "severe pain", "suicide"],
      answer:
        "⚠️ This may need urgent attention. Please contact your local emergency number or go to the nearest hospital right away. If you are struggling emotionally, please reach out to a trusted person or a helpline.",
      noDisclaimer: true,
    },
  ];

  const fallback =
    "I'm not sure about that yet. 🤔 Try asking about PCOS, anaemia, periods, breast health, pregnancy or menopause — or consult a doctor for personal advice.";

  function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = "msg " + type;
    div.textContent = text; // textContent keeps user input safe
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return div;
  }

  function getReply(question) {
    const q = question.toLowerCase();
    // emergency keywords are checked first
    const ordered = [knowledge[knowledge.length - 1], ...knowledge.slice(0, -1)];
    // short keywords like "hi" must match whole words only (so "this" doesn't trigger a greeting)
    const matches = (k) => (k.length <= 3 ? new RegExp("\\b" + k + "\\b").test(q) : q.includes(k));
    for (const item of ordered) {
      if (item.keys.some(matches)) {
        return item.answer + (item.noDisclaimer ? "" : DISCLAIMER);
      }
    }
    return fallback;
  }

  function handleQuestion(question) {
    if (!question.trim()) return;
    addMessage(question, "user");
    const typing = addMessage("HerCare AI is typing…", "bot typing");
    setTimeout(() => {
      typing.remove();
      addMessage(getReply(question), "bot");
    }, 700);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value;
    chatInput.value = "";
    handleQuestion(text);
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      handleQuestion(chip.dataset.q);
      document.getElementById("chatBox").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
});
