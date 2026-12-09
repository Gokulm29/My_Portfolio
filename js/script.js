/* ==========================================================================
   Gokul M — Portfolio scripts
   Sections:
   1. Config (edit contact form endpoint here)
   2. Project details data (used by the modal)
   3. Loader + page ready
   4. Hero neural-network canvas
   5. Role rotator
   6. Navigation (sticky, mobile menu, active link)
   7. Scroll reveal
   8. Filters (skills + projects)
   9. Project modal
   10. Contact form
   11. Small extras (back to top, cursor, copy email, year)
   ========================================================================== */
(() => {
  "use strict";

  /* ---------- 1. Config ---------- */
  const CONFIG = {
    // To send form messages straight to your inbox, create a free form at
    // https://formspree.io (or similar) and paste its endpoint here, e.g.
    // "https://formspree.io/f/abcdwxyz". Leave empty to use the mailto fallback.
    FORM_ENDPOINT: "",
    EMAIL: "gokulmani200429@gmail.com",
    ROLES: ["AI/ML Engineer", "Generative AI Engineer"],
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- 2. Project details ---------- */
  const PROJECTS = {
    rag: {
      title: "RAG-Based AI/ML Interview Assistant",
      image: "assets/images/rag-project.png",
      alt: "Illustration of a chat window pulling answers from PDF chunks and a vector knowledge graph",
      meta: ["Oct 2026", "Generative AI", "Deployed"],
      summary:
        "A retrieval-augmented chatbot for AI/ML interview preparation. It grounds answers in a curated 15-page PDF, falls back on model knowledge for AI/ML questions the document doesn't cover, and can switch into a scored mock-interview mode.",
      sections: [
        {
          heading: "How it works",
          items: [
            "Chunks a 15-page PDF and embeds each chunk with the all-MiniLM-L6-v2 Sentence Transformer.",
            "Retrieves the top 3 passages by cosine similarity using a FAISS index.",
            "Generates answers with the Groq LLM API (openai/gpt-oss-120b), prioritizing retrieved context.",
            "Uses model knowledge for AI/ML questions the PDF doesn't cover.",
          ],
        },
        {
          heading: "Features",
          items: [
            "Follow-up query rewriting, so questions like “and how is it trained?” keep their context.",
            "Out-of-scope filtering that keeps the assistant on AI/ML topics.",
            "Mock interview mode that scores answers out of 10.",
            "Email/password and Google login, with chat history stored in MongoDB Atlas.",
            "Deployed on Streamlit Community Cloud.",
          ],
        },
      ],
      stack: ["Python", "FAISS", "Sentence Transformers", "Groq API", "PyPDF", "MongoDB Atlas", "Streamlit"],
      github: "https://github.com/Gokulm29/rag-ai-ml-interview-chatbot",
      demo: "https://rag-ai-ml-interview-chatbot-27ffo56czmxcgwtezpunrx.streamlit.app/",
    },
    mlops: {
      title: "MLOps for Job Placement Prediction",
      image: "assets/images/mlops-project.png",
      alt: "Illustration of a model dashboard with F1, accuracy and ROC-AUC tiles beside a deployment pipeline",
      meta: ["Feb 2026", "Machine learning", "Deployed"],
      summary:
        "An end-to-end machine learning pipeline that predicts whether a student gets placed, built with MLOps habits: leakage checks, cross-validated model selection, unit tests, a container and a public deployment.",
      sections: [
        {
          heading: "Modelling",
          items: [
            "Built a Scikit-learn pipeline on a 215-record Kaggle dataset.",
            "Removed the salary feature to prevent data leakage.",
            "Compared Logistic Regression, Decision Tree and Random Forest with stratified 5-fold cross-validation.",
            "Selected Logistic Regression: 89.3% CV F1; on the test set 86.05% accuracy, 89.66% F1 and 0.94 ROC-AUC.",
          ],
        },
        {
          heading: "Engineering and deployment",
          items: [
            "Two-page Streamlit prediction app.",
            "Pipeline saved with Joblib, with unit tests for preprocessing.",
            "Containerized with Docker and deployed on Render.",
          ],
        },
      ],
      stats: [
        ["89.3%", "CV F1"],
        ["86.05%", "Test accuracy"],
        ["89.66%", "Test F1"],
        ["0.94", "ROC-AUC"],
      ],
      stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Joblib", "Docker", "Render"],
      github: "https://github.com/Gokulm29/MLOps-for-Job-Placement-Prediction",
      demo: "https://mlops-for-job-placement-prediction.onrender.com/",
    },
    procurement: {
      title: "Multi-Agent Procurement System",
      image: "assets/images/procurement-project.png",
      alt: "Illustration of three AI agents linked to an LLM hub above a demand forecast chart",
      meta: ["Nov 2025 to Jan 2026", "Team of 3", "Multi-agent AI"],
      summary:
        "A CrewAI multi-agent system that automates procurement, built by a team of three. I developed the data harmonization and demand forecasting module.",
      sections: [
        {
          heading: "Data harmonization",
          items: [
            "Used a Groq LLM to detect the date, item and quantity columns in incoming data.",
            "Removed duplicates, standardized dates and handled missing values.",
            "Flagged outliers using the IQR method.",
          ],
        },
        {
          heading: "Demand forecasting",
          items: [
            "Compared Moving Average, Exponential Smoothing and Linear Regression.",
            "Evaluated each with walk-forward validation.",
            "Selected the lowest-MAPE model to forecast next month’s demand.",
          ],
        },
      ],
      stack: ["Python", "CrewAI", "Groq API", "Pandas", "NumPy", "Scikit-learn", "Statsmodels"],
      github: "https://github.com/Gokulm29/SupplyMind-Multi-Agent-Procurement-System",
      demo: "",
    },
    fifa: {
      title: "FIFA Analytics Dashboard",
      image: "assets/images/fifa-dashboard.png",
      alt: "Illustration of a football pitch with player positions beside player and team charts",
      meta: ["Jul 2024", "Analytics", "Tableau"],
      summary:
        "An interactive football analytics dashboard designed in Tableau to explore how players and teams perform.",
      sections: [
        {
          heading: "What it covers",
          items: [
            "Player performance analysis.",
            "Team performance visualization.",
            "Interactive dashboard design for exploring the data.",
          ],
        },
      ],
      stack: ["Tableau", "Data Visualization", "Dashboard Design"],
      github: "https://github.com/Gokulm29/FIFA-DASHBOARD",
      demo: "", // Add a Tableau Public link here if you publish one
    },
  };

  /* ---------- 3. Loader ---------- */
  const loader = $(".loader");
  let ready = false;
  const finishLoading = () => {
    if (ready) return;
    ready = true;
    loader && loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
  };
  window.addEventListener("load", () => setTimeout(finishLoading, reduceMotion ? 0 : 650));
  setTimeout(finishLoading, 2500); // safety net on slow networks

  /* ---------- 4. Hero neural-network canvas ---------- */
  const initCanvas = () => {
    const canvas = $("#heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const hero = $(".hero");
    const colors = ["79,124,255", "139,92,246", "34,211,238"];
    let w, h, dpr, nodes = [], running = true, raf;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        c: colors[Math.floor(Math.random() * colors.length)],
        pulse: Math.random() * Math.PI * 2,
      }));
    };

    const LINK = 140;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduceMotion) {
          a.x += a.vx; a.y += a.vy; a.pulse += 0.02;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
          // gentle pull toward the pointer
          const mx = mouse.x - a.x, my = mouse.y - a.y, md = Math.hypot(mx, my);
          if (md < 180) { a.x += mx * 0.004; a.y += my * 0.004; }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            const o = 1 - Math.sqrt(d) / LINK;
            ctx.strokeStyle = `rgba(${a.c},${o * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        // links to pointer
        const pd = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (pd < 200) {
          ctx.strokeStyle = `rgba(34,211,238,${(1 - pd / 200) * 0.45})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (const n of nodes) {
        const glow = 0.55 + Math.sin(n.pulse) * 0.3;
        ctx.fillStyle = `rgba(${n.c},${glow})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduceMotion) raf = requestAnimationFrame(draw);
    };

    const start = () => { if (!running) { running = true; cancelAnimationFrame(raf); draw(); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    draw();

    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduceMotion) draw(); }, 150); });
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

    // pause when the hero is off screen or the tab is hidden
    new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  };
  initCanvas();

  /* ---------- 5. Role rotator (typewriter) ---------- */
  const initRotator = () => {
    const el = $("#roleRotator");
    if (!el || reduceMotion) return;
    const roles = CONFIG.ROLES;
    let ri = 0, ci = roles[0].length, deleting = false;
    const tick = () => {
      if (deleting) {
        ci--;
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      } else {
        ci++;
      }
      el.textContent = roles[ri].slice(0, ci) || "​";
      let delay = deleting ? 40 : 75;
      if (!deleting && ci === roles[ri].length) { deleting = true; delay = 2200; }
      if (deleting && ci === 0) delay = 300;
      setTimeout(tick, delay);
    };
    deleting = true;
    setTimeout(tick, 2800);
  };
  initRotator();

  /* ---------- 6. Navigation ---------- */
  const nav = $("#nav");
  const navMenu = $("#navMenu");
  const navToggle = $("#navToggle");
  const navLinks = $$(".nav__link");

  const setMenu = (open) => {
    navMenu.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
  navMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && navMenu.classList.contains("is-open")) { setMenu(false); navToggle.focus(); } });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // active section highlighting
  const sections = navLinks.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = null;
    for (const s of sections) if (s.offsetTop <= y) current = s;
    // at the very bottom, highlight the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
    navLinks.forEach((l) => {
      const on = current && l.getAttribute("href") === `#${current.id}`;
      l.classList.toggle("is-active", !!on);
      on ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current");
    });
  };

  /* ---------- 11a. Back to top ---------- */
  const toTop = $("#toTop");
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      nav.classList.toggle("is-scrolled", window.scrollY > 20);
      toTop.classList.toggle("is-visible", window.scrollY > 700);
      setActive();
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 7. Scroll reveal ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 8. Filters ---------- */
  const initFilter = (groupSel, gridSel, itemSel, emptySel) => {
    const group = $(groupSel);
    const grid = $(gridSel);
    if (!group || !grid) return;
    const items = $$(itemSel, grid);
    const empty = emptySel ? $(emptySel) : null;

    group.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      const f = btn.dataset.filter;
      $$(".filter", group).forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      let shown = 0;
      items.forEach((it) => {
        const cats = (it.dataset.cat || "").split(" ");
        const match = f === "all" || cats.includes(f);
        it.classList.toggle("is-hidden", !match);
        if (match) {
          shown++;
          it.classList.add("is-visible"); // never leave a filtered item invisible
          it.classList.remove("pop-in");
          void it.offsetWidth;
          if (!reduceMotion) it.classList.add("pop-in");
        }
      });
      grid.classList.toggle("is-filtered", f !== "all");
      if (empty) empty.hidden = shown > 0;
    });
  };
  initFilter('[data-filter-group="skills"]', "#skillsGrid", ".skill-group");
  initFilter('[data-filter-group="projects"]', "#projectsGrid", ".project", "#projectsEmpty");

  /* ---------- 9. Project modal ---------- */
  const modal = $("#projectModal");
  const modalContent = $("#modalContent");
  let lastFocus = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id) => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const renderProject = (p) => {
    const sections = p.sections
      .map((s) => `<h4>${esc(s.heading)}</h4><ul class="modal__list">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`)
      .join("");
    const stats = p.stats
      ? `<div><h4>Results</h4><ul class="project__stats" style="grid-template-columns:repeat(2,1fr)">${p.stats
          .map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`)
          .join("")}</ul></div>`
      : "";
    const demo = p.demo
      ? `<a class="btn btn--ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("external")} Live demo</a>`
      : "";
    return `
      <div class="modal__hero"><img src="${esc(p.image)}" alt="${esc(p.alt)}"></div>
      <div class="modal__inner">
        <div class="modal__meta">${p.meta.map((m) => `<span>${esc(m)}</span>`).join("")}</div>
        <h3 class="modal__title" id="modalTitle">${esc(p.title)}</h3>
        <p class="modal__summary">${esc(p.summary)}</p>
        <div class="modal__grid">
          <div>${sections}</div>
          <aside class="modal__side">
            ${stats}
            <div><h4>Tech stack</h4><ul class="badges">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
          </aside>
        </div>
        <div class="modal__actions">
          <a class="btn btn--primary" href="${esc(p.github)}" target="_blank" rel="noopener">${icon("github")} View on GitHub</a>
          ${demo}
        </div>
      </div>`;
  };

  const focusables = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal).filter((el) => el.offsetParent !== null);

  const openModal = (id) => {
    const p = PROJECTS[id];
    if (!p) return;
    lastFocus = document.activeElement;
    modalContent.innerHTML = renderProject(p);
    modal.hidden = false;
    modal.classList.remove("is-closing");
    document.body.classList.add("modal-open");
    $(".modal__panel", modal).scrollTop = 0;
    $(".modal__close", modal).focus();
  };
  const closeModal = () => {
    if (modal.hidden) return;
    const done = () => { modal.hidden = true; modal.classList.remove("is-closing"); document.body.classList.remove("modal-open"); lastFocus && lastFocus.focus(); };
    if (reduceMotion) return done();
    modal.classList.add("is-closing");
    setTimeout(done, 240);
  };

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) return openModal(opener.dataset.open);
    // clicking a card image opens details too
    const media = e.target.closest(".project__media");
    if (media) return openModal(media.closest(".project").dataset.project);
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $$(".project__media").forEach((m) => (m.style.cursor = "pointer"));

  /* ---------- 10. Contact form ---------- */
  const form = $("#contactForm");
  const statusEl = $("#formStatus");
  const submitBtn = $("#submitBtn");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (CONFIG.FORM_ENDPOINT) {
    $("#formNote span").textContent = "Messages go straight to Gokul's inbox. You'll usually hear back within a couple of days.";
  }

  const rules = {
    name: (v) => (v.length < 2 ? "Enter your name (at least 2 characters)." : ""),
    email: (v) => (!v ? "Enter your email address." : !emailRe.test(v) ? "Enter a valid email, like name@company.com." : ""),
    subject: (v) => (v.length < 3 ? "Add a short subject (at least 3 characters)." : ""),
    message: (v) => (v.length < 10 ? "Write a message of at least 10 characters." : ""),
  };

  const validateField = (input) => {
    const msg = rules[input.name] ? rules[input.name](input.value.trim()) : "";
    const field = input.closest(".field");
    const err = $(`#${input.id}-error`);
    field.classList.toggle("has-error", !!msg);
    err.textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
    return !msg;
  };

  const showStatus = (type, text) => {
    statusEl.className = `form__status is-${type}`;
    statusEl.innerHTML = `${icon(type === "success" ? "check" : "alert")}<span>${esc(text)}</span>`;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => input.value && validateField(input));
    input.addEventListener("input", () => input.closest(".field").classList.contains("has-error") && validateField(input));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.className = "form__status";
    const inputs = Object.keys(rules).map((n) => form.elements[n]);
    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) {
      showStatus("error", "Some fields need attention. Check the highlighted fields and try again.");
      inputs.find((i) => i.getAttribute("aria-invalid") === "true").focus();
      return;
    }
    if (form.elements._gotcha.value) return; // bot

    const data = Object.fromEntries(inputs.map((i) => [i.name, i.value.trim()]));

    if (CONFIG.FORM_ENDPOINT) {
      submitBtn.classList.add("is-loading");
      $("span", submitBtn).textContent = "Sending…";
      try {
        const res = await fetch(CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        showStatus("success", "Message sent. Thanks for reaching out; I'll reply by email.");
      } catch (err) {
        showStatus("error", `The message couldn't be sent. Check your connection and try again, or email ${CONFIG.EMAIL} directly.`);
      } finally {
        submitBtn.classList.remove("is-loading");
        $("span", submitBtn).textContent = "Send message";
      }
      return;
    }

    // No backend configured: hand the message to the visitor's email app.
    const body = `${data.message}\n\n${data.name}\n${data.email}`;
    window.location.href = `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    showStatus(
      "success",
      `Your email app should now open with the message filled in. Press send there to deliver it. If nothing opened, email ${CONFIG.EMAIL} directly.`
    );
  });

  /* ---------- 11. Extras ---------- */
  // copy email
  const toast = (text) => {
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = text;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("is-visible"));
    setTimeout(() => { t.classList.remove("is-visible"); setTimeout(() => t.remove(), 300); }, 2200);
  };
  const copyBtn = $("#copyEmail");
  copyBtn && copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      toast("Email address copied");
    } catch {
      toast(copyBtn.dataset.email);
    }
  });

  // custom cursor (fine pointers only)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
    const glow = $(".cursor-glow"), dot = $(".cursor-dot");
    let x = -500, y = -500, gx = x, gy = y, dx = x, dy = y;
    window.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; dot.classList.add("is-visible"); }, { passive: true });
    document.addEventListener("pointerleave", () => dot.classList.remove("is-visible"));
    document.addEventListener("pointerover", (e) => {
      dot.classList.toggle("is-hover", !!e.target.closest("a, button, .filter, .project__media, input, textarea"));
    });
    const loop = () => {
      gx += (x - gx) * 0.08; gy += (y - gy) * 0.08;
      dx += (x - dx) * 0.35; dy += (y - dy) * 0.35;
      glow.style.setProperty("--x", `${gx}px`); glow.style.setProperty("--y", `${gy}px`);
      dot.style.setProperty("--x", `${dx}px`); dot.style.setProperty("--y", `${dy}px`);
      requestAnimationFrame(loop);
    };
    loop();
  }

  // footer year
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
