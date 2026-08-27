const $app = document.getElementById("app");
let typedTimer = null;
const TYPED = [
  "Klima mi curi.",
  "Bojler ne greje.",
  "Treba selidba u subotu.",
  "Ne radi šporet u kuhinji.",
  "Posle krečenja treba čišćenje.",
];

function $(sel, el = document) {
  return el.querySelector(sel);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function icon(name) {
  const svg = (path) =>
    `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const icons = {
    klima: svg('<path d="M11 3v16M4 8l14 8M4 16l14-8"/>'),
    voda: svg('<path d="M11 3c4 6 7 9 7 12a7 7 0 1 1-14 0c0-3 3-6 7-12z"/>'),
    elektro: svg('<path d="M13 2 6 13h6l-2 9 8-12h-6z"/>'),
    ciscenje: svg('<path d="M4 18h14M7 18V8l8-3v13M7 11h8"/>'),
    handyman: svg('<path d="M8 14 4 18l2 2 4-4M14 3l5 5-8 8H6v-5z"/>'),
    selidbe: svg('<rect x="3" y="7" width="12" height="9"/><path d="M15 10h4l2 3v3h-6M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>'),
  };
  return icons[name] || "";
}

function layout(main) {
  return `
    <header class="site-header" id="topbar">
      <div class="wrap header-inner">
        <a class="brand" href="#/">
          <span class="brand-mark">018</span>
          <span class="brand-text">
            <strong>stiže</strong>
            <span>kućne usluge · niš</span>
          </span>
        </a>
        <nav class="nav">
          <a class="btn btn-clay" href="#zahtev">Traži majstora</a>
        </nav>
      </div>
    </header>
    ${main}
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div>Stiže · Niš · prva verzija</div>
        <div>Ti opišeš problem. Mi javimo ponude.</div>
      </div>
    </footer>
  `;
}

function renderHome() {
  return layout(`
    <section class="wrap hero">
      <div>
        <div class="kicker"><i></i> Niš · bez aplikacije</div>
        <h1>Opiši problem. Javimo se sa ponudama.</h1>
        <p class="lede">Ostavi telefon. Mi zovemo proverene majstore, skupimo cene i javimo ti SMS-om ili pozivom. Ti biraš.</p>
        <div class="hero-actions">
          <a class="btn btn-clay" href="#zahtev">Pošalji zahtev</a>
        </div>
        <div class="typed">Npr. „<b id="typed">${TYPED[0]}</b>“</div>
      </div>
      <aside class="phone" aria-hidden="true">
        <div class="phone-bar"><span>SMS</span><span>Stiže</span></div>
        <div class="phone-card">
          <div class="cat">Poruka · Ana</div>
          <p class="sms-body">Ana, 3 ponude za klimu u Duvaništu:</p>
          <div class="offer-mini"><span>1. Nikola</span><strong>4.900 · sutra 10h</strong></div>
          <div class="offer-mini"><span>2. Dragan</span><strong>5.500 · danas 16h</strong></div>
          <div class="offer-mini"><span>3. Milan</span><strong>4.500 · sutra 12h</strong></div>
          <p class="sms-body" style="margin-top:12px;margin-bottom:0">Ko ti odgovara?</p>
        </div>
      </aside>
    </section>

    <section class="wrap section" id="kategorije">
      <div class="section-head">
        <h2>Šta radimo prvo</h2>
        <p>Šest stvari koje se u Nišu zovu najčešće. Ništa šire dok ovo ne krene.</p>
      </div>
      <div class="cats">
        ${CATEGORIES.map((c) => `
          <a class="cat-card" href="#zahtev" data-pick-cat="${c.id}">
            <div>
              <div class="icon">${icon(c.id)}</div>
              <h3>${c.name}</h3>
            </div>
            <span>${c.hint}</span>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="section" id="zahtev">
      <div class="page-narrow">
        <div class="section-head" style="display:block">
          <h2>Šta ti treba?</h2>
          <p style="margin-top:8px">Bez naloga. Stigne nam na email, javimo se na telefon.</p>
        </div>
        <form class="card form-grid" id="request-form" novalidate>
          <input type="text" name="_honey" class="honeypot" tabindex="-1" autocomplete="off">
          <div>
            <label>Kategorija</label>
            <div class="chips" id="cat-chips">
              ${CATEGORIES.map((c) => `<button type="button" class="chip" data-cat="${c.id}">${c.name}</button>`).join("")}
            </div>
            <input type="hidden" name="Kategorija" value="" required>
          </div>
          <div>
            <label for="description">Opis problema</label>
            <textarea id="description" name="Opis" placeholder="Npr. Klima mi curi po zidu od juče, u dnevnoj sobi..." required></textarea>
          </div>
          <div>
            <label>Fotografije (opciono, do 3)</label>
            <div class="photos" id="photos"></div>
            <p class="help">Pomaže da majstor da tačniju cenu pre dolaska.</p>
          </div>
          <div class="row-2">
            <div>
              <label for="neighborhood">Deo Niša</label>
              <select id="neighborhood" name="Lokacija" required>
                <option value="">Izaberi...</option>
                ${NEIGHBORHOODS.map((n) => `<option>${n}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="address">Ulica i broj</label>
              <input id="address" name="Adresa" type="text" placeholder="npr. Vožda Karađorđa 14" required>
            </div>
          </div>
          <div>
            <label>Kada ti treba</label>
            <div class="chips" id="urg-chips">
              ${URGENCY.map((u, i) => `
                <button type="button" class="chip ${i === 0 ? "is-on" : ""}" data-urg="${u.label}">${u.label}</button>
              `).join("")}
            </div>
            <input type="hidden" name="Kada" value="${URGENCY[0].label}">
          </div>
          <div class="row-2">
            <div>
              <label for="name">Ime</label>
              <input id="name" name="Ime" type="text" placeholder="Ime" required autocomplete="name">
            </div>
            <div>
              <label for="phone">Telefon</label>
              <input id="phone" name="Telefon" type="tel" placeholder="06x ..." required autocomplete="tel">
            </div>
          </div>
          <p class="error" id="form-error" hidden></p>
          <button class="btn btn-clay btn-wide" type="submit" id="submit-btn">Pošalji zahtev</button>
        </form>
      </div>
    </section>

    <section class="wrap section">
      <div class="section-head">
        <h2>Kako ide</h2>
        <p>Nema biranja iz imenika. Nema čekanja da se majstor sam javi na oglas.</p>
      </div>
      <div class="steps steps-3">
        ${STEPS.map((s) => `
          <article class="step">
            <span class="n">${s.n}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `);
}

function renderThanks() {
  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="card thanks">
          <div class="kicker"><i></i> Zahtev je stigao</div>
          <h1 style="font-size:clamp(2rem,4vw,3rem);margin-bottom:12px">Javićemo se.</h1>
          <p class="lede">Stiglo nam je na email. Zovemo majstore i javljamo ti se na telefon sa cenama i terminima.</p>
          <a class="btn btn-ghost" href="#/">Nazad na početnu</a>
        </div>
      </div>
    </div>
  `);
}

function setCategory(id) {
  const form = $("#request-form");
  if (!form) return;
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return;
  form.Kategorija.value = cat.name;
  document.querySelectorAll("#cat-chips .chip").forEach((c) => {
    c.classList.toggle("is-on", c.dataset.cat === id);
  });
  const desc = $("#description");
  if (desc && !desc.value) desc.placeholder = cat.example;
}

function bindHome() {
  const form = $("#request-form");
  if (!form) return;

  const files = [];
  const photosEl = $("#photos");

  function paintPhotos() {
    photosEl.innerHTML =
      files
        .map((f, i) => `<img class="photo-thumb" src="${f.preview}" alt="Fotografija ${i + 1}">`)
        .join("") +
      (files.length < 3
        ? `<label class="photo-add">+ slika<input type="file" accept="image/*"></label>`
        : "");
    const input = photosEl.querySelector('input[type="file"]');
    if (input) {
      input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 4.5 * 1024 * 1024) {
          $("#form-error").hidden = false;
          $("#form-error").textContent = "Slika je veća od 4.5 MB. Uzmi manju ili smanji kvalitet.";
          return;
        }
        files.push({ file, preview: URL.createObjectURL(file) });
        paintPhotos();
      });
    }
  }
  paintPhotos();

  $("#cat-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (btn) setCategory(btn.dataset.cat);
  });
  $("#urg-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-urg]");
    if (!btn) return;
    form.Kada.value = btn.dataset.urg;
    $("#urg-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-on", c === btn));
  });

  document.querySelectorAll("[data-pick-cat]").forEach((el) => {
    el.addEventListener("click", () => setCategory(el.dataset.pickCat));
  });

  const params = new URLSearchParams((location.hash.split("?")[1] || "").replace(/#.*$/, ""));
  const pre = params.get("kategorija");
  if (pre) setCategory(pre);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#form-error");
    err.hidden = true;
    if (!form.Kategorija.value) {
      err.hidden = false;
      err.textContent = "Izaberi kategoriju.";
      return;
    }
    const btn = $("#submit-btn");
    btn.disabled = true;
    btn.textContent = "Šaljem...";

    const payload = {
      _subject: `Stiže zahtev: ${form.Kategorija.value} · ${form.Lokacija.value}`,
      _captcha: "false",
      _template: "table",
      _honey: form._honey.value,
      Ime: form.Ime.value.trim(),
      Telefon: form.Telefon.value.trim(),
      Kategorija: form.Kategorija.value,
      Lokacija: form.Lokacija.value,
      Adresa: form.Adresa.value.trim(),
      Kada: form.Kada.value,
      Opis: form.Opis.value.trim(),
    };

    const fd = new FormData();
    Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
    files.forEach((f, i) => fd.append(`fotografija_${i + 1}`, f.file, f.file.name));

    try {
      const sent = await sendRequest(fd);
      if (!sent) throw new Error("nije poslato");
      location.hash = "#/hvala";
      return;
    } catch (ex) {
      err.hidden = false;
      err.textContent = "Nije uspelo slanje. Proveri konekciju i pokušaj opet, ili pošalji poruku na " + REQUEST_EMAIL + ".";
      btn.disabled = false;
      btn.textContent = "Pošalji zahtev";
    }
  });

  const typed = $("#typed");
  if (typed) {
    if (typedTimer) clearInterval(typedTimer);
    let i = 0;
    typedTimer = setInterval(() => {
      i = (i + 1) % TYPED.length;
      typed.textContent = TYPED[i];
    }, 2600);
  }
}

async function sendRequest(fd) {
  const res = await fetch("https://formsubmit.co/ajax/" + REQUEST_EMAIL, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: fd,
  });
  const text = await res.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    return false;
  }
  const ok = data.success === true || data.success === "true";
  const needsConfirm = /confirm|activate|check your email/i.test(String(data.message || ""));
  return ok || needsConfirm;
}

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  if (path === "/hvala" || path === "hvala") {
    $app.innerHTML = renderThanks();
    window.scrollTo(0, 0);
    return;
  }
  $app.innerHTML = renderHome();
  bindHome();
  if (path === "zahtev" || path === "/zahtev") {
    requestAnimationFrame(() => $("#zahtev")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  } else {
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => {
  const path = (location.hash.replace(/^#/, "") || "/").split("?")[0];
  if (path === "/hvala" || path === "hvala" || path === "/" || path === "") {
    render();
    return;
  }
  if (path === "zahtev" || path === "/zahtev") {
    if (!$("#request-form")) render();
    $("#zahtev")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
window.addEventListener("scroll", () => {
  const bar = $("#topbar");
  if (bar) bar.classList.toggle("is-scrolled", window.scrollY > 8);
});
render();
