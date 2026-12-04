// Christmas vibes: falling snow, a reindeer sleigh now and then, and a snowman who does tricks.
// Plain JS, no dependencies.
// mountChristmas() adds overlays and returns { destroy }; whether it's Christmas time is the caller's call.

const PALETTE = {
  snow: "#ffffff",
  snowShade: "#d1e0f5",
  outline: "rgba(51, 77, 115, 0.3)",
  ink: "#292e3d",
  carrot: "#f58c33",
  cheek: "rgba(255, 140, 153, 0.55)",
  red: "#d6403d",
  redDark: "#a8292e",
  fur: "#9a6645",
  furLight: "#c29166",
  antler: "#e0bf8f",
  gold: "#ffcc59",
  present: "#5c9e7a",
};

// Replace through the project's i18n: mountChristmas({ strings: { ... } }).
export const STRINGS = {
  snowman: "Snowman",
  hi: "Ho ho ho!",
  greetings: ["Season's greetings!", "Merry everything!", "Jolly good to see you!"],
  tada: "Ta-da!",
  hereTheyCome: "Here comes Santa!",
  letItSnow: "Let it snow!",
  melting: "I'm melting!",
  goodAsNew: "Good as new!",
  merry: "Merry Christmas!",
  daysLeft: (n) => (n === 1 ? "Christmas Eve is tomorrow!" : `${n} days until Christmas Eve!`),
  chat: [
    "Brrr, it's cold out here.",
    "Have you seen my carrot? Oh, there it is.",
    "Have you been naughty or nice?",
    "I smell cookies and hot cocoa!",
    "Jingle bells, jingle bells…",
    "Rudolph owes me a carrot.",
    "Don't forget the milk for Santa!",
    "Meet me under the mistletoe.",
    "I asked Santa for a scarf. Oh wait.",
    "Deck the halls!",
    "All I want for Christmas is snow.",
    "Is that a present with my name on it?",
  ],
};

// `?date=2026-12-24` previews another day.
export function today() {
  const param = new URLSearchParams(location.search).get("date");
  const date = param ? new Date(`${param}T12:00`) : new Date();
  return isNaN(date) ? new Date() : date;
}

// 1 December to 6 January.
export function isChristmasTime(date = today()) {
  return date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 6);
}

/* ---------- Drawings (flat SVG; emoji looked glossy and pasted on) ---------- */
function reindeer(x, y, redNose, delay) {
  const p = PALETTE;
  const legs = [
    [-6, 1],
    [-3.5, -1],
    [5, -1],
    [7.5, 1],
  ]
    .map(([lx, dir]) => `<line x1="${lx}" y1="2" x2="${lx + 2 * dir}" y2="9"/>`)
    .join("");
  const antlers = [0, 2.6]
    .map(
      (o) =>
        `<line x1="${-11 + o}" y1="-11" x2="${-9.5 + o}" y2="-16.5"/><line x1="${-10.2 + o}" y1="-14" x2="${-12.6 + o}" y2="-16"/>`,
    )
    .join("");
  return `<g transform="translate(${x} ${y})"><g class="deer" style="animation-delay:${delay}s">
    <g class="legs" stroke="${p.fur}" stroke-width="2" stroke-linecap="round" style="animation-delay:${delay}s">${legs}</g>
    <g stroke="${p.antler}" stroke-width="1.3" stroke-linecap="round">${antlers}</g>
    <line x1="-6" y1="-1" x2="-10" y2="-6" stroke="${p.fur}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0.5" cy="0" rx="9.5" ry="4.5" fill="${p.fur}"/>
    <ellipse cx="0.5" cy="1.75" rx="5.5" ry="2.25" fill="${p.furLight}"/>
    <ellipse cx="-10.5" cy="-8" rx="4.5" ry="4" fill="${p.fur}"/>
    <ellipse cx="-15" cy="-7.25" rx="3" ry="2.25" fill="${p.furLight}"/>
    <ellipse cx="-5.75" cy="-10.9" rx="1.75" ry="1.1" fill="${p.furLight}"/>
    <ellipse cx="10.25" cy="-3.5" rx="1.75" ry="1.5" fill="${p.snow}"/>
    <ellipse cx="-11.7" cy="-8.8" rx="0.9" ry="1" fill="${p.ink}"/>
    ${redNose ? `<circle class="nose-glow" cx="-18" cy="-7.6" r="2.9" fill="${p.red}" opacity="0.25"/>` : ""}
    <circle cx="-18" cy="-7.6" r="1.4" fill="${redNose ? p.red : p.ink}"/>
  </g></g>`;
}

// Faces left: it flies right to left. Lead reindeer at x 20, second at 48, sleigh from 66.
function sleighSvg() {
  const p = PALETTE;
  return `<svg viewBox="-2 -20 100 32">
    <path d="M68 -2 L52 -1 M40 -3 L24 -1" stroke="${p.gold}" stroke-opacity="0.9" stroke-width="0.9"/>
    <g transform="translate(66 2)">
      <rect x="10" y="-12" width="10" height="9" rx="1.5" fill="${p.present}"/>
      <rect x="14" y="-12" width="2" height="9" fill="${p.gold}"/>
      <ellipse cx="13.25" cy="-13" rx="1.75" ry="1.5" fill="${p.gold}"/>
      <ellipse cx="16.75" cy="-13" rx="1.75" ry="1.5" fill="${p.gold}"/>
      <path d="M0 -6 Q-2 1 4 2 L25 2 Q29 -4 28 -12 Q23 -9 22 -6 Z" fill="${p.red}"/>
      <rect x="3" y="-2.5" width="21" height="1.6" rx="0.8" fill="${p.gold}" opacity="0.9"/>
      <path d="M27 6 L1 6 Q-4 6 -2 1 M8 2 L8 6 M20 2 L20 6" fill="none" stroke="${p.gold}" stroke-width="1.3" stroke-linecap="round"/>
    </g>
    ${reindeer(48, 0, false, -0.4)}
    ${reindeer(20, 0, true, 0)}
  </svg>`;
}

// The hat is its own group so tricks can tip and toss it.
function snowmanSvg() {
  const p = PALETTE;
  return `<svg class="xmas-figure" viewBox="0 -2 26 42">
    <defs><linearGradient id="xmasSnowmanSnow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.snow}"/><stop offset="1" stop-color="${p.snowShade}"/></linearGradient></defs>
    <ellipse cx="13" cy="39.6" rx="10" ry="1.4" fill="rgba(30, 50, 80, 0.25)"/>
    <g class="sway"><g transform="translate(0 8)">
      <ellipse cx="13" cy="22.5" rx="11" ry="9.5" fill="url(#xmasSnowmanSnow)" stroke="${p.outline}" stroke-width="0.6"/>
      <ellipse cx="13" cy="8" rx="7.5" ry="7" fill="url(#xmasSnowmanSnow)" stroke="${p.outline}" stroke-width="0.6"/>
      <ellipse class="eye" cx="10" cy="7.1" rx="1" ry="1.1" fill="${p.ink}"/>
      <ellipse class="eye" cx="15.5" cy="7.1" rx="1" ry="1.1" fill="${p.ink}"/>
      <ellipse cx="8" cy="10" rx="1.6" ry="1" fill="${p.cheek}"/>
      <ellipse cx="18" cy="10" rx="1.6" ry="1" fill="${p.cheek}"/>
      <path d="M12.6 8.6 L12.6 10.6 L8.2 10 Z" fill="${p.carrot}"/>
      <rect x="5" y="13" width="16" height="3.6" rx="1.8" fill="${p.red}"/>
      <rect class="scarf-tail" x="15.5" y="14.5" width="3.6" height="8" rx="1.6" fill="${p.redDark}"/>
      <circle cx="13" cy="21" r="1" fill="${p.ink}" opacity="0.7"/>
      <circle cx="13" cy="26" r="1" fill="${p.ink}" opacity="0.7"/>
    </g>
    <g class="hat-tilt"><g class="hat">
      <rect x="8.5" y="0" width="9" height="9" rx="1.5" fill="${p.ink}"/>
      <rect x="8.5" y="5.6" width="9" height="2" fill="${p.red}"/>
      <rect x="5" y="8.4" width="16" height="2.4" rx="1.2" fill="${p.ink}"/>
    </g></g></g>
  </svg>`;
}

/* ---------- Mount ---------- */
// `snowmanHost`: the element he stands on (top edge, near the right); without one, the bottom-left corner.
export function mountChristmas({ snowmanHost = null, strings = {} } = {}) {
  const t = { ...STRINGS, ...strings };
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  const overlay = document.createElement("div");
  overlay.className = "xmas-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `<canvas class="xmas-snow"></canvas><div class="xmas-sleigh">${sleighSvg()}</div>`;
  document.body.append(overlay);
  const sleigh = overlay.querySelector(".xmas-sleigh");
  const snow = createSnow(overlay.querySelector(".xmas-snow"));

  const spot = document.createElement("div");
  spot.className = snowmanHost ? "xmas-spot" : "xmas-spot xmas-spot-corner";
  spot.innerHTML = `<div class="xmas-bubble" aria-live="polite"></div>
    <button class="xmas-snowman" type="button">${snowmanSvg()}</button>`;
  if (snowmanHost && getComputedStyle(snowmanHost).position === "static") snowmanHost.style.position = "relative";
  (snowmanHost ?? document.body).append(spot);
  const button = spot.querySelector(".xmas-snowman");
  const bubble = spot.querySelector(".xmas-bubble");
  button.setAttribute("aria-label", t.snowman);

  /* ---------- Motion on / off ---------- */
  let sleighTimer;
  function update() {
    const animate = !reducedMotion.matches;
    snow.run(animate);
    clearTimeout(sleighTimer);
    // The first pass soon after, so it's clear what's going on.
    if (animate) sleighTimer = setTimeout(sleighLoop, 6000);
  }
  function sleighLoop() {
    if (!document.hidden) flySleigh();
    sleighTimer = setTimeout(sleighLoop, (45 + Math.random() * 75) * 1000);
  }
  reducedMotion.addEventListener("change", update);
  update();

  function flySleigh() {
    if (reducedMotion.matches || sleigh.classList.contains("flying")) return;
    sleigh.classList.add("flying");
    sleigh.addEventListener("animationend", function landed(e) {
      if (e.target !== sleigh) return; // the reindeer's own animations bubble up too
      sleigh.removeEventListener("animationend", landed);
      sleigh.classList.remove("flying");
    });
  }

  /* ---------- Tricks ---------- */
  const TRICKS = ["hop", "tipHat", "tossHat", "flurry", "sleigh", "countdown", "chat"];
  let taps = 0,
    lastTrick = null,
    melting = false,
    bubbleTimer;

  // Every tenth tap he melts instead.
  function tapped() {
    taps++;
    if (melting) return;
    if (taps % 10 === 0) return melt();
    const trick = pick(TRICKS.filter((trick) => trick !== lastTrick));
    lastTrick = trick;
    if (trick === "hop") {
      say(t.hi);
      animate(button, "hop");
    }
    if (trick === "tipHat") {
      say(pick(t.greetings));
      animate(button, "tip-hat");
    }
    if (trick === "tossHat") animate(button, "toss-hat").then(() => say(t.tada));
    if (trick === "flurry") flurry(0);
    if (trick === "sleigh") {
      say(t.hereTheyCome);
      flySleigh();
    }
    if (trick === "countdown") say(countdown());
    if (trick === "chat") say(pick(t.chat));
  }

  function melt() {
    melting = true;
    say(t.melting);
    button.classList.add("melted");
    setTimeout(() => {
      button.classList.remove("melted");
      say(t.goodAsNew);
      melting = false;
    }, 3000);
  }

  // `power` (0...1): how long he was held. More flakes, thrown farther.
  function flurry(power) {
    say(t.letItSnow);
    animate(button, "pop");
    if (reducedMotion.matches) return;
    const box = button.getBoundingClientRect();
    snow.burst(box.left + box.width / 2, box.top + box.height * 0.3, power);
  }

  function countdown() {
    const now = today();
    const month = now.getMonth(),
      day = now.getDate();
    if (month === 11 && day >= 24 && day <= 26) return t.merry;
    const year = now.getFullYear() + (month === 11 && day > 26 ? 1 : 0);
    const days = Math.round((new Date(year, 11, 24) - new Date(now.getFullYear(), month, day)) / 86400000);
    return t.daysLeft(days);
  }

  // Resolves when the animation ends.
  function animate(el, className) {
    if (reducedMotion.matches) return Promise.resolve(); // no animationend would ever come
    el.classList.remove(className);
    void el.offsetWidth; // restart the animation when the same trick comes again
    el.classList.add(className);
    return new Promise((resolve) =>
      el.addEventListener(
        "animationend",
        () => {
          el.classList.remove(className);
          resolve();
        },
        { once: true },
      ),
    );
  }

  function say(text) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 2800);
  }

  /* ---------- Hold to charge ---------- */
  // A tap does a trick. Held past HOLD_START he charges up over CHARGE_TIME; letting go throws a flurry.
  const HOLD_START = 300,
    CHARGE_TIME = 1500; // ms
  let press = null; // { id, startedAt }
  const charge = () => (press ? Math.min(1, Math.max(0, (performance.now() - press.startedAt - HOLD_START) / CHARGE_TIME)) : 0);

  button.addEventListener("contextmenu", (e) => e.preventDefault()); // no long-press menu
  button.addEventListener("pointerdown", (e) => {
    if (press) return;
    button.setPointerCapture(e.pointerId);
    press = { id: e.pointerId, startedAt: performance.now() };
    button.classList.add("pressed"); // squashes at once, so the click is felt before the trick
    requestAnimationFrame(function tick() {
      if (!press) return;
      const held = performance.now() - press.startedAt;
      button.classList.toggle("charging", held >= HOLD_START);
      spot.style.setProperty("--charge", charge().toFixed(3));
      requestAnimationFrame(tick);
    });
  });
  const release = (e) => {
    if (!press || e.pointerId !== press.id) return;
    const held = performance.now() - press.startedAt;
    const power = charge();
    press = null;
    button.classList.remove("pressed", "charging");
    spot.style.setProperty("--charge", 0);
    if (e.type !== "pointerup") return;
    if (held < HOLD_START) tapped();
    else flurry(power);
  };
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("click", (e) => {
    if (e.detail === 0) tapped(); // keyboard: Enter / Space
  });

  return {
    destroy() {
      clearTimeout(sleighTimer);
      clearTimeout(bubbleTimer);
      reducedMotion.removeEventListener("change", update);
      snow.destroy();
      overlay.remove();
      spot.remove();
    },
  };
}

/* ---------- Falling snow ---------- */
function createSnow(canvas) {
  const ctx = canvas.getContext("2d");
  const FRAME = 1000 / 30;
  const dpr = Math.min(2, devicePixelRatio || 1); // a 3x phone canvas costs more than it shows
  const flakeImage = flakeSprite();
  let flakes = [],
    bursts = [],
    rings = [],
    snowing = false,
    frameId = null,
    lastTime = 0,
    time = 0,
    width = 0,
    height = 0;

  // Measures the canvas itself: on phones the URL bar changes innerHeight while scrolling.
  const observer = new ResizeObserver(([entry]) => {
    const { width: w, height: h } = entry.contentRect;
    if (w === width && h === height) return;
    width = w;
    height = h;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    // Flakes per screen area, capped for huge screens; existing ones keep falling.
    const target = Math.min(350, Math.round((w * h) / 9000));
    while (flakes.length < target) flakes.push(newFlake(Math.random() * h));
    flakes.length = target;
  });
  observer.observe(canvas);

  function newFlake(y = -10) {
    const r = 1 + Math.random() * 2.2;
    return {
      x: Math.random() * width,
      y,
      r,
      vy: 18 + r * 14 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
      sway: 6 + Math.random() * 14,
    };
  }

  function run(on) {
    snowing = on;
    if (!on && !bursts.length) ctx.clearRect(0, 0, canvas.width, canvas.height);
    wake();
  }

  function wake() {
    if (frameId === null && (snowing || bursts.length || rings.length)) {
      lastTime = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  // An explosion from (x, y): a shockwave, a flash, then flakes thrown up that slow down and
  // drift back down as snow. `power` (0...1) scales it all.
  function burst(x, y, power) {
    rings.push({ x, y, age: 0, duration: 0.6 + 0.4 * power, radius: 70 + 170 * power, flash: true });
    if (power > 0.5) rings.push({ x, y, age: -0.12, duration: 0.8, radius: 50 + 120 * power });
    const count = 60 + 200 * power;
    for (let i = 0; i < count && bursts.length < 700; i++) {
      // Mostly upwards, a fountain rather than a ring
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
      const speed = (90 + Math.random() * 280) * (1 + power);
      const r = 1.5 + Math.random() * 2.5;
      bursts.push({
        x,
        y,
        r,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        fall: 25 + r * 6 + Math.random() * 15,
        phase: Math.random() * Math.PI * 2,
        sway: 8 + Math.random() * 18,
        age: 0,
      });
    }
    wake();
  }

  // requestAnimationFrame already stops while the tab is hidden.
  function frame(now) {
    frameId = snowing || bursts.length || rings.length ? requestAnimationFrame(frame) : null;
    if (frameId === null) return ctx.clearRect(0, 0, canvas.width, canvas.height);
    const elapsed = now - lastTime;
    // Steady snow runs at 30 fps to spare the battery (the slack keeps 60 Hz at a steady every
    // other frame); a burst's few seconds get every frame, fast flakes stutter at 30.
    if (!bursts.length && !rings.length && elapsed < FRAME - 4) return;
    const dt = Math.min(0.1, elapsed / 1000); // clamped, or the first frame after a pause jumps
    lastTime = now;
    time += dt;
    step(dt);
    draw();
  }

  function step(dt) {
    const wind = 10 * Math.sin(time / 7);
    for (const flake of flakes) {
      flake.phase += dt;
      flake.y += flake.vy * dt;
      flake.x += (wind + Math.sin(flake.phase) * flake.sway) * dt;
      if (flake.y > height + 10) Object.assign(flake, newFlake());
      if (flake.x > width + 10) flake.x = -10;
      if (flake.x < -10) flake.x = width + 10;
    }
    const drag = Math.exp(-2.4 * dt);
    for (const p of bursts) {
      p.age += dt;
      p.phase += dt;
      p.vx *= drag;
      p.vy = Math.min(p.vy * drag + 260 * dt, p.fall);
      // Sways like falling snow once the throw has worn off
      const settled = Math.min(1, p.age / 1.2);
      p.x += (p.vx + (wind + Math.sin(p.phase * 2) * p.sway) * settled) * dt;
      p.y += p.vy * dt;
    }
    bursts = bursts.filter((p) => p.y < height + 20);
    for (const ring of rings) ring.age += dt;
    rings = rings.filter((ring) => ring.age < ring.duration);
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    for (const ring of rings) {
      if (ring.age < 0) continue;
      const k = ring.age / ring.duration,
        eased = 1 - (1 - k) ** 3;
      if (ring.flash && k < 0.5) {
        const glow = ctx.createRadialGradient(ring.x, ring.y, 0, ring.x, ring.y, ring.radius * 0.6);
        glow.addColorStop(0, `rgba(255, 255, 255, ${0.45 * (1 - k * 2)})`);
        glow.addColorStop(1, "rgba(200, 225, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(ring.x - ring.radius, ring.y - ring.radius, ring.radius * 2, ring.radius * 2);
      }
      ctx.globalAlpha = (1 - k) * 0.7;
      ctx.strokeStyle = "#e8f3ff";
      ctx.lineWidth = 1 + 5 * (1 - k);
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, ring.radius * eased, ring.radius * eased * 0.8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (const flake of flakes) {
      ctx.globalAlpha = 0.5 + flake.r / 6;
      sprite(flake);
    }
    ctx.globalAlpha = 0.95;
    for (const flake of bursts) sprite(flake);
    ctx.globalAlpha = 1;
  }

  function sprite({ x, y, r }) {
    const size = r * 3.4;
    ctx.drawImage(flakeImage, x - size / 2, y - size / 2, size, size);
  }

  return {
    run,
    burst,
    destroy() {
      snowing = false;
      bursts = [];
      rings = [];
      cancelAnimationFrame(frameId);
      frameId = null;
      observer.disconnect();
    },
  };
}

/* ---------- A soft flake, drawn once and then stamped with drawImage: far cheaper than paths per frame ---------- */
// The faint dark edge keeps it visible on white.
function flakeSprite() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const c = canvas.getContext("2d");
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255, 255, 255, 1)");
  g.addColorStop(0.45, "rgba(240, 247, 255, 0.95)");
  g.addColorStop(0.55, "rgba(40, 60, 95, 0.09)");
  g.addColorStop(1, "rgba(40, 60, 95, 0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return canvas;
}
