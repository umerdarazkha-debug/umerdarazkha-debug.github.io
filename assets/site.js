(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* Dark-mode wipe: the new theme spreads out from the toggle */
  const themeBtn = document.getElementById("theme");
  const label = () => themeBtn.setAttribute("aria-label", root.dataset.theme === "light" ? "Switch to dark mode" : "Switch to light mode");
  label();
  themeBtn.addEventListener("click", () => {
    const flip = () => {
      if (root.dataset.theme === "light") delete root.dataset.theme; else root.dataset.theme = "light";
      try { localStorage.setItem("theme", root.dataset.theme || "dark"); } catch (e) {}
      label();
    };
    if (!document.startViewTransition || reduce) return flip();
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(flip).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" });
    });
  });


  /* Nav: Services (desktop) or the menu button (mobile) grows the bar into one panel */
  const bar = document.getElementById("bar"), megaBtn = document.getElementById("megaBtn"), burger = document.getElementById("burger");
  if (bar) {
    const setOpen = (on) => {
      bar.classList.toggle("open", on);
      megaBtn.setAttribute("aria-expanded", on); burger.setAttribute("aria-expanded", on);
      burger.setAttribute("aria-label", on ? "Close menu" : "Open menu");
    };
    const isOpen = () => bar.classList.contains("open");
    megaBtn.addEventListener("click", () => setOpen(!isOpen()));
    burger.addEventListener("click", () => setOpen(!isOpen()));
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
      let t;
      megaBtn.addEventListener("mouseenter", () => { clearTimeout(t); setOpen(true); });
      bar.addEventListener("mouseleave", () => { t = setTimeout(() => setOpen(false), 180); });
      bar.addEventListener("mouseenter", () => clearTimeout(t));
    }
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setOpen(false); megaBtn.focus(); } });
    document.addEventListener("click", (e) => { if (isOpen() && !bar.contains(e.target)) setOpen(false); });
    bar.querySelectorAll(".mega a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* YouTube: load the player only when someone presses play */
  document.querySelectorAll(".yt").forEach((box) => {
    const b = box.querySelector(".yt-play");
    b && b.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.id + "?autoplay=1";
      f.title = b.getAttribute("aria-label").replace("Play the video: ", "");
      f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });

  /* Hero row: one logo at a time flips like a card to the next brand.
     Every few seconds the row zooms in and the small pieces pop out from behind the photo. */
  const row = document.querySelector(".orbit-row");
  if (row && !reduce) {
    const pool = [["google-g.svg",""],["openai.svg","oa"],["claude.svg",""],["gemini.svg",""],["perplexity.svg",""],["deepseek.svg",""]];
    pool.forEach((p) => { const im = new Image(); im.src = "assets/img/logos/" + p[0]; });
    const slots = ["s-l2","s-r1","s-l1","s-r2"].map((k) => row.querySelector("." + k));
    const shown = () => slots.map((s) => s.querySelector("img").getAttribute("src").split("/").pop());
    let n = 0, busy = false;
    const flip = () => {
      if (document.hidden || busy) return;
      const slot = slots[n++ % slots.length], img = slot.querySelector("img");
      const free = pool.filter((p) => !shown().includes(p[0]));
      const next = free[Math.floor(Math.random() * free.length)]; if (!next) return;
      img.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(90deg)" }], { duration: 230, easing: "cubic-bezier(.5,0,1,.6)", fill: "forwards" }).finished.then(() => {
        img.src = "assets/img/logos/" + next[0]; img.className = next[1];
        img.animate([{ transform: "rotateY(-90deg)" }, { transform: "rotateY(12deg)", offset: .75 }, { transform: "rotateY(0)" }], { duration: 420, easing: "cubic-bezier(0,.5,.4,1)", fill: "forwards" });
      });
    };
    const burst = () => {
      if (document.hidden) return;
      busy = true; row.classList.add("burst");
      setTimeout(() => { row.classList.remove("burst"); setTimeout(() => (busy = false), 700); }, 2600);
    };
    setTimeout(() => { setInterval(flip, 1300); setInterval(burst, 9000); setTimeout(burst, 2600); }, 1200);
  }

  /* Text decode: letters scramble, then resolve into the next assistant's name */
  const dec = document.getElementById("decode");
  if (dec && !reduce) {
    const words = ["ChatGPT", "Claude", "Gemini", "Perplexity"];
    /* Fix the word box to the widest name so the headline never reflows (no jitter) */
    const fit = () => {
      const probe = dec.cloneNode(); probe.style.cssText = "position:absolute;visibility:hidden;width:auto";
      dec.parentNode.appendChild(probe);
      let w = 0; for (const t of words) { probe.textContent = t + "."; w = Math.max(w, probe.getBoundingClientRect().width); }
      probe.remove(); dec.parentNode.style.width = Math.ceil(w) + "px";
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
    addEventListener("resize", fit);
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let i = 0;
    const run = (to) => {
      const from = dec.textContent, len = Math.max(from.length, to.length), t0 = performance.now(), dur = 700;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        let s = "";
        for (let k = 0; k < len; k++) {
          const done = k / len < p;
          s += done ? (to[k] || "") : (k < to.length ? glyphs[(Math.random() * glyphs.length) | 0] : "");
        }
        dec.textContent = s;
        if (p < 1) requestAnimationFrame(step); else dec.textContent = to;
      };
      requestAnimationFrame(step);
    };
    setInterval(() => { if (!document.hidden) { i = (i + 1) % words.length; run(words[i]); } }, 3000);
  }

  /* Drag lift: grab a logo, it lifts and its shadow grows */
  document.querySelectorAll(".tile").forEach((tile) => {
    let sx = 0, sy = 0, bx = 0, by = 0, id = null;
    tile.addEventListener("pointerdown", (e) => {
      id = e.pointerId; tile.setPointerCapture(id); tile.classList.add("lifted");
      sx = e.clientX; sy = e.clientY;
      bx = parseFloat(tile.style.getPropertyValue("--dx")) || 0;
      by = parseFloat(tile.style.getPropertyValue("--dy")) || 0;
    });
    tile.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      tile.style.setProperty("--dx", bx + e.clientX - sx + "px");
      tile.style.setProperty("--dy", by + e.clientY - sy + "px");
    });
    const drop = (e) => { if (e.pointerId !== id) return; id = null; tile.classList.remove("lifted"); };
    tile.addEventListener("pointerup", drop);
    tile.addEventListener("pointercancel", drop);
  });

  /* Toast stack: opens once on load so people see all three, then folds back */
  const toasts = document.getElementById("toasts");
  if (toasts && !reduce) {
    setTimeout(() => toasts.classList.add("open"), 900);
    setTimeout(() => toasts.classList.remove("open"), 3800);
  }
  toasts && toasts.addEventListener("click", () => toasts.classList.toggle("open"));

  /* Number odometer: each digit rolls into place */
  const stats = document.querySelectorAll(".stats dd, .role-stats dd");
  stats.forEach((dd) => {
    const v = dd.textContent.trim();
    dd.setAttribute("aria-label", v);
    dd.textContent = "";
    [...v].forEach((ch) => {
      if (/\d/.test(ch)) {
        const col = document.createElement("span"); col.className = "odo-col"; col.setAttribute("aria-hidden", "true");
        const strip = document.createElement("span"); strip.className = "odo-strip"; strip.dataset.d = ch;
        for (let n = 0; n <= 9; n++) { const s = document.createElement("span"); s.textContent = n; strip.appendChild(s); }
        col.appendChild(strip); dd.appendChild(col);
      } else {
        const s = document.createElement("span"); s.textContent = ch; s.setAttribute("aria-hidden", "true"); dd.appendChild(s);
      }
    });
  });
  const roll = (dd) => dd.querySelectorAll(".odo-strip").forEach((s, k) => {
    s.style.transitionDelay = k * 70 + "ms";
    s.style.transform = `translateY(-${s.dataset.d}em)`;
  });

  /* Ticket tilt: the price card leans toward the pointer */
  const ticket = document.querySelector(".price");
  if (ticket && !reduce && matchMedia("(hover:hover)").matches) {
    ticket.addEventListener("pointermove", (e) => {
      const r = ticket.getBoundingClientRect();
      ticket.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg");
      ticket.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 8 + "deg");
    });
    ticket.addEventListener("pointerleave", () => { ticket.style.setProperty("--rx", "0deg"); ticket.style.setProperty("--ry", "0deg"); });
  }
  /* Ticket notches sit on the dashed tear line */
  const stub = ticket && ticket.querySelector(".price-stub");
  const tear = () => stub && ticket.style.setProperty("--tear", stub.offsetTop + "px");
  tear(); addEventListener("resize", tear);

  /* Checkmark draw */
  const ticks = document.getElementById("ticks");
  if (!reduce && "IntersectionObserver" in window) {
    ticks && ticks.classList.add("armed");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      if (en.target === ticks) ticks.classList.add("in"); else roll(en.target);
      io.unobserve(en.target);
    }), { threshold: 0.4 });
    stats.forEach((dd) => io.observe(dd));
    ticks && io.observe(ticks);
  } else {
    stats.forEach(roll);
  }
})();

/* Pixel seam: a halftone band of pixels at the top of every section that
   melts away as the section scrolls in. Strong on the cards, faint elsewhere. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!CSS.supports("animation-timeline: view()")) return;
  document.querySelectorAll("main > section:not(.hero)").forEach((sec) => {
    const card = sec.matches(".proof, .audit");
    const band = document.createElement("div");
    band.className = card ? "pix pix-card" : "pix";
    band.setAttribute("aria-hidden", "true");
    const cell = card ? (innerWidth < 700 ? 10 : 12) : (innerWidth < 700 ? 8 : 10);
    const cols = Math.max(8, Math.round((sec.clientWidth - 56) / cell));
    const rows = card ? 4 : 3;
    band.style.setProperty("--cols", cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = document.createElement("i");
        // halftone: dots grow toward the section edge, with a little jitter
        // cards: biggest dots on the top edge (inside the card); others: toward the section
        const k = rows - r;
        const s = Math.min(1, (k / rows) * (0.75 + Math.random() * 0.4));
        const a = (rows - k) * 4 + Math.random() * 12;
        i.style.setProperty("--s", s.toFixed(2));
        i.style.setProperty("--a", a.toFixed(1) + "%");
        i.style.setProperty("--b", (a + 26 + Math.random() * 14).toFixed(1) + "%");
        if (card && Math.random() < 0.05) i.className = "hot";
        band.appendChild(i);
      }
    }
    sec.prepend(band);
  });
})();
