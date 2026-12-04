/* =========================================================
   PROCEDIMENTOS — edite aqui!
   x / y = posição do ponto na foto (em % da largura / altura)
   side  = lado em que o rótulo aparece ("left" ou "right")
   ========================================================= */
const PROCEDIMENTOS = [
  {
    parte: "Pele do rosto", nome: "Limpeza de pele", area: "Rosto",
    x: 33.4, y: 37.4, side: "left",
    desc: "Higienização, esfoliação, extração e máscara calmante. A base de qualquer pele saudável e luminosa.",
    duracao: "1h30", resultado: "Imediato",
  },
  {
    parte: "Manchas & viço", nome: "Peeling químico", area: "Rosto",
    x: 39, y: 30, side: "right",
    desc: "Renovação da pele com ácidos selecionados para o seu tipo de pele. Uniformiza o tom, suaviza manchas e devolve luminosidade.",
    duracao: "1h", resultado: "A partir de 7 dias",
  },
  {
    parte: "Textura & poros", nome: "Microagulhamento facial", area: "Rosto",
    x: 43.6, y: 36.8, side: "right",
    desc: "Estimula a produção natural de colágeno, melhora cicatrizes de acne, manchas, poros dilatados e textura.",
    duracao: "1h", resultado: "A partir de 30 dias",
  },
  {
    parte: "Cabelo", nome: "Microagulhamento capilar", area: "Couro cabeludo",
    x: 48.5, y: 52, side: "right",
    desc: "Estimula o couro cabeludo e potencializa a ação de ativos para fortalecer os fios e favorecer o crescimento.",
    duracao: "1h", resultado: "Progressivo",
  },
  {
    parte: "Pernas", nome: "Drenagem linfática", area: "Corpo",
    x: 45, y: 74, side: "left",
    desc: "Reduz inchaço e retenção de líquidos, trazendo leveza para as pernas e bem-estar para o corpo todo.",
    duracao: "1h", resultado: "Imediato",
  },
  {
    parte: "Sobrancelhas", nome: "Design de sobrancelhas", area: "Olhar",
    x: 36.2, y: 33.6, side: "left",
    desc: "Desenho personalizado respeitando a proporção do seu rosto. Pode incluir henna ou brow lamination.",
    duracao: "45 min", resultado: "Imediato",
  },
  {
    parte: "Lábios", nome: "Skinbooster labial", area: "Boca",
    x: 39.4, y: 38.9, side: "right",
    desc: "Hidratação profunda com ácido hialurônico que devolve viço, maciez e suavidade aos lábios, sem alterar o volume.",
    duracao: "45 min", resultado: "Imediato",
  },
];

/* =========================================================
   DEPOIMENTOS — edite aqui!
   texto = a mensagem da paciente · nome = como ela quer aparecer
   procedimento = o que ela fez (opcional)
   Enquanto a lista estiver vazia, a seção fica escondida no site.
   ========================================================= */
const DEPOIMENTOS = [
  {
    nome: "Cristine",
    procedimento: "Limpeza de pele",
    texto: "Muito obrigada Dra Yhasmin, amei meu procedimento ansiosa para a próxima etapa!",
  },
  {
    nome: "Solange",
    procedimento: "Terapia capilar",
    texto: "Atendimento impecável desde a avaliação! A análise do couro cabeludo foi super detalhada e saí de lá com um plano personalizado e muita confiança no tratamento.",
  },
  {
    nome: "Arthur",
    procedimento: "Terapia capilar",
    texto: "Realizei o protocolo de microagulhamento para queda capilar. O atendimento foi atencioso desde a avaliação, protocolo conduzido com técnica e rigor, orientações claras antes e depois das sessões, principalmente quanto aos aspectos do tratamento, as expectativas de resultado. Recomendo 100%",
  },
  {
    nome: "Millena",
    procedimento: "Protocolo facial",
    texto: "Oiii, estou passando só elogiar seu trabalho, estou muito satisfeita! A primeira sessão já foi uma experiência muito positiva. Admiro seu profissionalismo, cuidado e atenção em cada detalhe. É muito bom encontrar uma profissional que transmite tanta confiança e faz tudo com tanto carinho. Ansiosa pelas próximas etapas e pelos resultados! ❤️",
  },
];

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const canHover = matchMedia("(hover: hover)").matches;
const PHOTO_RATIO = 1280 / 853;

/* recorte da foto centralizado num ponto (para as "lentes" circulares) */
function zoomPos(x, y, scale, aspect = 1) {
  /* aspect = altura / largura do elemento */
  const fx = x / 100, fy = y / 100;
  const px = ((fx * scale - 0.5) / (scale - 1)) * 100;
  const ih = scale * PHOTO_RATIO;
  const py = ((fy * ih - aspect / 2) / (ih - aspect)) * 100;
  return `${Math.min(100, Math.max(0, px))}% ${Math.min(100, Math.max(0, py))}%`;
}

/* ---------- nome do hero letra por letra ---------- */
$$(".hero-name span").forEach((line, li) => {
  const text = line.textContent;
  line.textContent = "";
  [...text].forEach((c, i) => {
    const s = document.createElement("span");
    s.className = "ch";
    s.textContent = c;
    s.style.transitionDelay = `${0.25 + li * 0.25 + i * 0.045}s`;
    line.appendChild(s);
  });
});

/* ---------- pontos na foto com o nome de cada procedimento ---------- */
const hotspots = $("#hotspots");
PROCEDIMENTOS.forEach((p, i) => {
  const spot = document.createElement("div");
  spot.className = "spot";
  spot.dataset.side = p.side;
  spot.style.left = p.x + "%";
  spot.style.top = p.y + "%";
  spot.innerHTML = `
    <button class="spot-dot" style="--d:${(i * 0.23).toFixed(2)}s" aria-label="${p.parte}: ${p.nome}"></button>
    <div class="spot-card">
      <span class="spot-line"></span>
      <div class="spot-body">
        <span><span class="spot-part">${p.parte}</span><br /><span class="spot-proc">${p.nome}</span></span>
      </div>
    </div>`;
  hotspots.appendChild(spot);
});
const spots = $$(".spot");
function setActive(idx) {
  spots.forEach((s, i) => s.classList.toggle("active", i === idx));
}
let activeIdx = -1;

const photo = $("#heroPhoto");

/* acende o ponto mais próximo do mouse */
function nearestSpot(clientX, clientY) {
  const b = photo.getBoundingClientRect();
  const tx = ((clientX - b.left) / b.width) * 100;
  const ty = ((clientY - b.top) / b.height) * 100;
  let best = -1, bestD = Infinity;
  PROCEDIMENTOS.forEach((p, i) => {
    const d = Math.hypot(((p.x - tx) / 100) * b.width, ((p.y - ty) / 100) * b.height);
    if (d < bestD) { bestD = d; best = i; }
  });
  return bestD < 110 ? best : -1;
}
/* =========================================================
   PINCEL: o mouse "pinta" a foto e revela o mapa facial dourado
   ========================================================= */
const brush = (() => {
  const cv = $("#brush");
  const ctx = cv.getContext("2d");
  const layer = document.createElement("canvas");
  const lctx = layer.getContext("2d");
  const img = new Image();
  img.src = "assets/yhasmin.webp";
  let W = 0, H = 0, dpr = 1, ready = false, last = null, lastUser = -1e9;
  const blobs = [];
  const LIFE = 2200;

  function resize() {
    const b = cv.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = Math.round(b.width * dpr);
    H = Math.round(b.height * dpr);
    if (!W || !H || !img.complete) return;
    cv.width = layer.width = W;
    cv.height = layer.height = H;
    buildLayer();
  }

  /* camada escondida: foto em dourado + grade + anéis de "análise" em cada região */
  function buildLayer() {
    /* fundo escuro: no modo "screen" o preto não aparece, só o que é claro brilha */
    lctx.globalCompositeOperation = "source-over";
    lctx.fillStyle = "#000";
    lctx.fillRect(0, 0, W, H);
    lctx.globalAlpha = 0.35;
    lctx.drawImage(img, 0, 0, W, H);
    lctx.globalAlpha = 1;
    lctx.globalCompositeOperation = "saturation";
    lctx.fillStyle = "#808080";
    lctx.fillRect(0, 0, W, H);
    lctx.globalCompositeOperation = "multiply";
    lctx.fillStyle = "#e9c29a";
    lctx.fillRect(0, 0, W, H);
    lctx.globalCompositeOperation = "source-over";

    const g = 12 * dpr;
    lctx.fillStyle = "rgba(255,240,225,.28)";
    for (let y = g / 2; y < H; y += g) for (let x = g / 2; x < W; x += g) lctx.fillRect(x, y, dpr, dpr);

    /* linhas de proporção do rosto */
    lctx.strokeStyle = "rgba(255,244,232,.5)";
    lctx.lineWidth = dpr;
    lctx.setLineDash([4 * dpr, 5 * dpr]);
    [0.295, 0.335, 0.37, 0.39, 0.43].forEach((fy) => {
      lctx.beginPath(); lctx.moveTo(W * 0.26, H * fy); lctx.lineTo(W * 0.52, H * fy); lctx.stroke();
    });
    lctx.beginPath(); lctx.moveTo(W * 0.392, H * 0.27); lctx.lineTo(W * 0.392, H * 0.45); lctx.stroke();
    lctx.setLineDash([]);

    ready = true;
  }

  function stamp(x, y, r) {
    const sats = [];
    blobs.push({ x, y, r, sats, born: performance.now() });
    if (blobs.length > 600) blobs.shift();
  }

  function paint(x, y, user) {
    const R = Math.max(24, (W / dpr) * 0.07);
    if (last && Math.hypot(x - last.x, y - last.y) < R * 4) {
      const dx = x - last.x, dy = y - last.y;
      const steps = Math.ceil(Math.hypot(dx, dy) / (R * 0.4));
      for (let i = 1; i <= steps; i++) stamp(last.x + (dx * i) / steps, last.y + (dy * i) / steps, R * (0.8 + Math.random() * 0.4));
    } else stamp(x, y, R);
    last = { x, y };
    if (user) lastUser = performance.now();
  }

  function frame(now) {
    if (ready) {
      /* pincel automático quando ninguém está mexendo, para mostrar o efeito */
      if (now - lastUser > 3500 && document.body.classList.contains("loaded")) {
        const t = now / 1000, bw = W / dpr, bh = H / dpr;
        paint(bw * (0.41 + 0.1 * Math.sin(t * 0.9)), bh * (0.42 + 0.3 * Math.sin(t * 0.55) * Math.cos(t * 0.3)), false);
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#000";
      while (blobs.length && now - blobs[0].born > LIFE) blobs.shift();
      for (const b of blobs) {
        const k = 1 - Math.pow((now - b.born) / LIFE, 2);
        if (k <= 0) continue;
        ctx.beginPath();
        ctx.arc(b.x * dpr, b.y * dpr, b.r * k * dpr, 0, Math.PI * 2);
        for (const [sx, sy, sr] of b.sats) {
          ctx.moveTo((b.x + sx) * dpr + sr * k * dpr, (b.y + sy) * dpr);
          ctx.arc((b.x + sx) * dpr, (b.y + sy) * dpr, sr * k * dpr, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(layer, 0, 0);
      ctx.globalCompositeOperation = "source-over";
    }
    requestAnimationFrame(frame);
  }

  img.onload = resize;
  if (img.complete) resize();
  addEventListener("resize", resize);
  requestAnimationFrame(frame);

  return {
    move(e, user = true) {
      const b = cv.getBoundingClientRect();
      paint(e.clientX - b.left, e.clientY - b.top, user);
    },
    lift() { last = null; },
  };
})();

photo.addEventListener("pointermove", (e) => {
  brush.move(e);
  if (canHover) {
    const idx = nearestSpot(e.clientX, e.clientY);
    if (idx !== activeIdx) { activeIdx = idx; setActive(idx); }
  }
});
photo.addEventListener("pointerdown", (e) => brush.move(e));
photo.addEventListener("pointerleave", () => {
  brush.lift();
  if (canHover) { setActive(-1); activeIdx = -1; }
});

if (canHover) {
  photo.addEventListener("click", () => {
    if (activeIdx >= 0) openProc(activeIdx, true);
  });
} else {
  /* celular: tocar no ponto abre um cartão com o procedimento */
  const sheet = $("#heroSheet");
  spots.forEach((spot, i) => {
    $(".spot-dot", spot).addEventListener("click", (e) => {
      e.stopPropagation();
      const p = PROCEDIMENTOS[i];
      setActive(i);
      sheet.innerHTML = `
        <div class="sheet-text">
          <span class="spot-part">${p.parte}</span>
          <div class="spot-proc">${p.nome}</div>
          <p class="sheet-desc">${p.desc}</p>
          <a class="sheet-link" href="#procedimentos">Ver detalhes →</a>
        </div>
        <button class="sheet-close" aria-label="Fechar">×</button>`;
      sheet.classList.add("open");
      $(".sheet-close", sheet).onclick = () => { sheet.classList.remove("open"); setActive(-1); };
      $(".sheet-link", sheet).onclick = (ev) => { ev.preventDefault(); openProc(i, true); };
    });
  });
}

/* ---------- marquee ---------- */
const marquee = $("#marquee");
const names = PROCEDIMENTOS.map((p) => p.nome);
const chunk = names.map((n) => `<span>${n}</span><i>✦</i>`).join("");
marquee.innerHTML = chunk + chunk;

/* ---------- lista de procedimentos ---------- */
const list = $("#procList");
PROCEDIMENTOS.forEach((p, i) => {
  const li = document.createElement("li");
  li.className = "proc";
  li.id = `proc-${i}`;
  li.innerHTML = `
    <button class="proc-row" aria-expanded="false">
      <span class="proc-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="proc-name">${p.nome}</span>
      <span class="proc-area">${p.area}</span>
      <span class="proc-plus" aria-hidden="true"></span>
    </button>
    <div class="proc-detail"><div>
      <div class="proc-detail-inner">
        <p class="desc">${p.desc}</p>
        <div class="proc-facts">
          <div><span>Região</span><span>${p.parte}</span></div>
          <div><span>Duração</span><span>${p.duracao}</span></div>
          <div><span>Resultado</span><span>${p.resultado}</span></div>
        </div>
      </div>
    </div></div>`;
  $(".proc-row", li).addEventListener("click", () => toggleProc(li));
  list.appendChild(li);
});

function toggleProc(li, force) {
  const open = force ?? !li.classList.contains("open");
  li.classList.toggle("open", open);
  $(".proc-row", li).setAttribute("aria-expanded", open);
}
function openProc(i, scroll) {
  $$(".proc").forEach((el, j) => toggleProc(el, j === i));
  if (scroll) scrollToEl($(`#proc-${i}`), true);
}

/* ---------- frase do "quem sou eu" acendendo palavra por palavra ---------- */
const statement = $("#statement");
const destaque = ["ciência,", "delicadeza", "melhor", "versão"];
statement.innerHTML = statement.textContent.trim().split(/\s+/)
  .map((w) => `<span class="w${destaque.includes(w) ? " hl" : ""}">${w}</span>`)
  .join(" ");
const words = $$(".w", statement);
function litWords() {
  const b = statement.getBoundingClientRect();
  const vh = innerHeight;
  const progress = Math.min(1, Math.max(0, (vh * 0.85 - b.top) / (b.height + vh * 0.35)));
  const n = Math.round(progress * words.length);
  words.forEach((w, i) => w.classList.toggle("lit", i < n));
}

/* ---------- contadores ---------- */
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    (function tick(t) {
      const k = Math.min(1, (t - t0) / 1800);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString("pt-BR");
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    counterObs.unobserve(el);
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach((el) => counterObs.observe(el));

/* ---------- depoimentos ---------- */
(() => {
  const list = $("#depoList");
  if (!list || !DEPOIMENTOS.length) return;
  $("#depoimentos").hidden = false;
  $$("[data-depo-link]").forEach((a) => (a.hidden = false));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cardHTML = DEPOIMENTOS.map((d) => {
    const nome = String(d.nome || "").trim();
    const proc = String(d.procedimento || "").trim();
    return `<figure class="depo-card">
      ${proc ? `<p class="depo-proc">${esc(proc)}</p>` : ""}
      <blockquote>${esc(d.texto).replace(/\n/g, "<br />")}</blockquote>
      <figcaption>
        <span class="depo-avatar" aria-hidden="true">${esc(nome.charAt(0).toUpperCase())}</span>
        <span><strong>${esc(nome)}</strong><small>pelo WhatsApp <span class="depo-check" aria-hidden="true">✓✓</span></small></span>
      </figcaption>
    </figure>`;
  }).join("");

  /* faixa contínua: repete os cartões até cobrir a tela e duplica tudo,
     para a animação (translateX -50%) emendar sem pular */
  const track = document.createElement("div");
  track.className = "depo-track";
  list.appendChild(track);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build() {
    track.innerHTML = `<div class="depo-group">${cardHTML}</div>`;
    if (reduce) return;
    const group = track.firstElementChild;
    const one = group.scrollWidth || 1;
    const reps = Math.max(1, Math.ceil(list.clientWidth / one));
    group.innerHTML = cardHTML.repeat(reps);
    const copy = group.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
    /* velocidade constante (~50 px por segundo), não importa quantos depoimentos */
    track.style.setProperty("--depo-dur", `${Math.round(group.scrollWidth / 50)}s`);
    track.classList.add("is-moving");
  }
  build();
  let lastW = innerWidth, t;
  addEventListener("resize", () => {
    if (innerWidth === lastW) return;
    lastW = innerWidth;
    clearTimeout(t);
    t = setTimeout(build, 250);
  });

  /* só para enquanto a pessoa aperta um depoimento (dedo ou clique); volta ao soltar */
  let resume, safety;
  const play = () => {
    if (!list.classList.contains("is-paused")) return;
    clearTimeout(resume);
    resume = setTimeout(() => list.classList.remove("is-paused"), 1200);
  };
  list.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".depo-card")) return;
    clearTimeout(resume);
    list.classList.add("is-paused");
    /* garantia: nunca fica parada para sempre se o aparelho perder o "soltar" */
    clearTimeout(safety);
    safety = setTimeout(play, 10000);
  });
  ["pointerup", "pointercancel"].forEach((ev) => addEventListener(ev, play));
})();

/* ---------- revelar ao rolar ---------- */
$$(".title, .chapter, .plan, .contato-title, .contato-grid > div, .procs-intro, .stat, .depo-list").forEach((el) => el.classList.add("reveal"));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; revealObs.observe(el); });

/* assinatura do rodapé se desenha quando aparece */
const sigObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("draw"); sigObs.unobserve(en.target); } });
}, { threshold: 0.4 });
$$("#signatureFooter, .signature-mini, .signature-tiny").forEach((el) => sigObs.observe(el));

/* ---------- nav + scroll ---------- */
const nav = $(".nav");
function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 40);
  litWords();
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- cursor ---------- */
if (canHover) {
  const cursor = $(".cursor");
  const label = $(".cursor-label");
  let x = 0, y = 0, cx = 0, cy = 0;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; cursor.classList.add("on"); });
  document.addEventListener("pointerleave", () => cursor.classList.remove("on"));
  $$("[data-cursor]").forEach((el) => {
    el.addEventListener("pointerenter", () => { label.textContent = el.dataset.cursor; cursor.classList.add("big"); });
    el.addEventListener("pointerleave", () => cursor.classList.remove("big"));
  });
  (function loop() {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
}

/* =========================================================
   ROLAGEM SUAVE (Lenis)
   ========================================================= */
let lenis = null;
if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  lenis = new Lenis({ lerp: 0.09 });
  (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
}
function scrollToEl(el, center) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: center ? -(innerHeight - el.offsetHeight) / 2 : -20 });
  else el.scrollIntoView({ behavior: "smooth", block: center ? "center" : "start" });
}
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const el = $(a.getAttribute("href"));
    if (!el) return;
    e.preventDefault();
    scrollToEl(el);
  });
});

/* =========================================================
   FUNDO MUDA DE COR CONFORME A SEÇÃO
   ========================================================= */
const themeObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) document.body.classList.toggle("theme-light", en.target.dataset.theme === "light");
  });
}, { rootMargin: "-50% 0px -50% 0px" });
$$("[data-theme]").forEach((el) => themeObs.observe(el));

/* =========================================================
   LINHAS TOPOGRÁFICAS (curvas de nível geradas na hora)
   ========================================================= */
function drawTopo() {
  const c = $("#topo");
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = innerWidth, h = innerHeight;
  c.width = w * dpr; c.height = h * dpr;
  const x = c.getContext("2d");
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cell = 12, cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  const bumps = Array.from({ length: 8 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: (0.18 + Math.random() * 0.3) * Math.max(w, h),
    a: Math.random() < 0.5 ? -1 : 1,
  }));
  const f = (px, py) => {
    let v = 0;
    for (const b of bumps) v += b.a * Math.exp(-((px - b.x) ** 2 + (py - b.y) ** 2) / (b.r * b.r));
    return v + 0.12 * Math.sin(px * 0.006) * Math.cos(py * 0.005);
  };
  const v = [];
  for (let j = 0; j < rows; j++) { v[j] = []; for (let i = 0; i < cols; i++) v[j][i] = f(i * cell, j * cell); }
  const SEG = { 1: [["L", "B"]], 2: [["B", "R"]], 3: [["L", "R"]], 4: [["T", "R"]], 5: [["L", "T"], ["B", "R"]], 6: [["T", "B"]], 7: [["L", "T"]], 8: [["L", "T"]], 9: [["T", "B"]], 10: [["L", "B"], ["T", "R"]], 11: [["T", "R"]], 12: [["L", "R"]], 13: [["B", "R"]], 14: [["L", "B"]] };
  x.strokeStyle = "rgba(150, 128, 108, 0.22)";
  x.lineWidth = 1;
  x.beginPath();
  for (let L = -1.2; L <= 1.2; L += 0.11) {
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = v[j][i], b = v[j][i + 1], cc = v[j + 1][i + 1], d = v[j + 1][i];
      const idx = (a > L) << 3 | (b > L) << 2 | (cc > L) << 1 | (d > L);
      const segs = SEG[idx];
      if (!segs) continue;
      const P = {
        T: [i + (L - a) / (b - a), j], R: [i + 1, j + (L - b) / (cc - b)],
        B: [i + (L - d) / (cc - d), j + 1], L: [i, j + (L - a) / (d - a)],
      };
      for (const [e1, e2] of segs) {
        x.moveTo(P[e1][0] * cell, P[e1][1] * cell);
        x.lineTo(P[e2][0] * cell, P[e2][1] * cell);
      }
    }
  }
  x.stroke();
}
drawTopo();
let topoTimer;
addEventListener("resize", () => { clearTimeout(topoTimer); topoTimer = setTimeout(drawTopo, 250); });

/* =========================================================
   FOTOS ESPALHADAS COM PARALLAX
   ========================================================= */
const moments = $$(".moment");
const momentos = $("#momentos");
(function parallax() {
  const r = momentos.getBoundingClientRect();
  if (r.bottom > 0 && r.top < innerHeight) {
    const off = r.top + r.height / 2 - innerHeight / 2;
    moments.forEach((m) => { m.style.transform = `translate3d(0, ${off * +m.dataset.speed}px, 0)`; });
  }
  requestAnimationFrame(parallax);
})();

/* =========================================================
   ASSINATURA QUE SE ESCREVE CONFORME A ROLAGEM
   ========================================================= */
const signSec = $("#assinar");
const signInk = $("#signInk");
const signPoly = $("#signClipPoly");
const signPen = $("#signPen");
const signCaption = $("#signCaption");
let signBox = null, signShown = 0;
if (document.fonts) document.fonts.ready.then(() => { signBox = null; });
(function signLoop() {
  try { if (!signBox || !signBox.width) signBox = $(".sign-ghost").getBBox(); } catch (e) {}
  const r = signSec.getBoundingClientRect();
  const total = r.height - innerHeight;
  const target = Math.min(1, Math.max(0, -r.top / (total * 0.85)));
  signShown += (target - signShown) * 0.12;
  if (signBox && signBox.width) {
    const p = signShown;
    const pad = 30;
    const x0 = signBox.x - pad, x1 = signBox.x + signBox.width + pad;
    const X = x0 + (x1 - x0) * p;
    const top = signBox.y - 60, bot = signBox.y + signBox.height + 60;
    const slant = 70; /* borda inclinada, acompanhando a letra cursiva */
    signPoly.setAttribute("points", `${x0 - 200},${top} ${X + slant},${top} ${X - slant},${bot} ${x0 - 200},${bot}`);
    const wob = Math.sin(p * 46) * 0.22 + Math.sin(p * 17) * 0.12;
    signPen.setAttribute("cx", X);
    signPen.setAttribute("cy", signBox.y + signBox.height * (0.58 + wob));
    signPen.classList.toggle("on", p > 0.01 && p < 0.985);
    signCaption.classList.toggle("on", p > 0.97);
  }
  requestAnimationFrame(signLoop);
})();

/* =========================================================
   ASSINATURA À MÃO: a caneta desenha cada traço na ordem,
   em repetição, enquanto a primeira tela está visível
   ========================================================= */
const rubrica = (() => {
  const svg = $("#heroSign");
  const pen = $("#heroPen");
  const paths = $$(".sig-path", svg).map((el) => {
    const len = el.getTotalLength();
    const m = (el.getAttribute("transform") || "").match(/translate\(([-\d.]+),\s*([-\d.]+)\)/);
    el.style.strokeDasharray = len;
    el.style.strokeDashoffset = len;
    return { el, len, dx: m ? +m[1] : 0, dy: m ? +m[2] : 0 };
  });
  const total = paths.reduce((a, p) => a + p.len, 0);
  let started = false, visible = true, t0 = 0;
  const WRITE = 3400, HOLD = 1800, FADE = 700, PAUSE = 500;
  const CYCLE = WRITE + HOLD + FADE + PAUSE;

  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.2 }).observe(svg);

  const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  function frame(now) {
    if (started) {
      if (!visible) t0 = now - CYCLE + PAUSE;
      const t = (now - t0) % CYCLE;
      const p = t < WRITE ? ease(t / WRITE) : 1;
      svg.classList.toggle("fade", t > WRITE + HOLD);
      let done = p * total, penAt = null;
      for (const s of paths) {
        const d = Math.max(0, Math.min(s.len, done));
        s.el.style.strokeDashoffset = s.len - d;
        if (!penAt && done > 0 && done < s.len) {
          const pt = s.el.getPointAtLength(d);
          penAt = [pt.x + s.dx, pt.y + s.dy];
        }
        done -= s.len;
      }
      if (penAt) { pen.setAttribute("cx", penAt[0]); pen.setAttribute("cy", penAt[1]); }
      pen.classList.toggle("on", !!penAt && t < WRITE);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return { start() { started = true; t0 = performance.now(); } };
})();

/* =========================================================
   BOTÕES MAGNÉTICOS
   ========================================================= */
if (canHover) {
  $$(".btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    });
    b.addEventListener("pointerleave", () => (b.style.translate = "0 0"));
  });
}

/* =========================================================
   TELA DE CARREGAMENTO + ENTRADA
   ========================================================= */
$("#year").textContent = new Date().getFullYear();
const loader = $("#loader");
const countEl = $("#loaderCount");
const t0Load = performance.now();
(function count() {
  const k = Math.min(1, (performance.now() - t0Load) / 2600);
  countEl.textContent = Math.round((1 - Math.pow(1 - k, 2)) * 100);
  if (k < 1) requestAnimationFrame(count);
})();
const imgReady = new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = "assets/yhasmin.webp"; });
const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 3000))]);
if (lenis) lenis.stop();
Promise.all([imgReady, fontsReady, new Promise((r) => setTimeout(r, 3000))]).then(() => {
  loader.classList.add("done");
  if (lenis) lenis.start();
  setTimeout(() => {
    document.body.classList.add("loaded");
    setTimeout(() => rubrica.start(), 1000);
  }, 350);
});
