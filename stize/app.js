const $app = document.getElementById("app");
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

function formatMoney(n) {
  return Number(n).toLocaleString("sr-RS") + " RSD";
}

function formatTime(ts) {
  return new Date(ts).toLocaleString("sr-RS", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function urgencyLabel(id) {
  return (URGENCY.find((u) => u.id === id) || {}).label || id;
}

function statusMeta(status) {
  const map = {
    new: { label: "Novi zahtev", pill: "pill-new" },
    sent: { label: "Poslato majstorima", pill: "pill-sent" },
    offers: { label: "Ima ponude", pill: "pill-offers" },
    chosen: { label: "Majstor izabran", pill: "pill-chosen" },
    done: { label: "Posao završen", pill: "pill-done" },
    rated: { label: "Ocenjeno", pill: "pill-rated" },
  };
  return map[status] || map.new;
}

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function avatarColor(name) {
  const palettes = ["#23473a", "#8a4b28", "#3d5a80", "#6b4f3a", "#2f5d50", "#7a3e3e"];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % palettes.length;
  return palettes[h];
}

function hash() {
  return location.hash.replace(/^#/, "") || "/";
}

function go(path) {
  if (!path.startsWith("#") && !path.startsWith("/")) path = "/" + path;
  location.hash = path.startsWith("#") ? path : "#" + path;
}

function parseRoute() {
  const raw = hash().split("?")[0];
  const parts = raw.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  if (parts[0] === "zahtev" && parts[1]) return { name: "request", id: parts[1] };
  if (parts[0] === "zahtev") return { name: "form" };
  if (parts[0] === "ponuda" && parts[1]) return { name: "offer", token: parts[1] };
  if (parts[0] === "admin" && parts[1]) return { name: "adminRequest", id: parts[1] };
  if (parts[0] === "admin") return { name: "admin" };
  if (parts[0] === "ocena" && parts[1]) return { name: "review", id: parts[1] };
  if (parts[0] === "majstor" && parts[1]) return { name: "pro", id: parts[1] };
  if (parts[0] === "za-majstore") return { name: "pros" };
  return { name: "home" };
}

function queryParam(key) {
  const q = hash().split("?")[1] || "";
  return new URLSearchParams(q).get(key);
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

function layout(main, opts = {}) {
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
          <a class="hide-sm" href="#/za-majstore">Za majstore</a>
          <a class="hide-sm" href="#/admin">Admin</a>
          <a class="btn btn-clay" href="#/zahtev">Traži majstora</a>
        </nav>
      </div>
    </header>
    ${main}
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div>Stiže MVP · Niš · podaci ostaju u tvom pregledaču</div>
        <div>${opts.footer || "Bez aplikacije. Bez imenika. Ponude, pa izbor."}</div>
      </div>
    </footer>
  `;
}

function renderHome() {
  const featured = Store.get().craftsmen.slice(0, 6);
  const stats = Store.stats();
  return layout(`
    <section class="wrap hero">
      <div>
        <div class="kicker"><i></i> Samo Niš · 6 kategorija</div>
        <h1>Treba ti majstor, ne imenik.</h1>
        <p class="lede">Opiši problem. Pošaljemo zahtev 3–5 proverenih izvođača. Ti vidiš cenu, termin i ocene — pa izabereš.</p>
        <div class="hero-actions">
          <a class="btn btn-clay" href="#/zahtev">Traži majstora</a>
          <a class="btn btn-ghost" href="#/admin">Otvori admin matching</a>
        </div>
        <div class="typed">Npr. „<b id="typed">${TYPED[0]}</b>“</div>
      </div>
      <aside class="phone" aria-hidden="true">
        <div class="phone-bar"><span>stiže</span><span>Niš</span></div>
        <div class="phone-card">
          <div class="cat">Klima servis · Duvanište</div>
          <p>Klima mi curi po zidu od juče.</p>
          <div class="tiny" style="opacity:.7;margin-bottom:8px">3 ponude</div>
          <div class="offer-mini"><span>Nikola · 4.9</span><strong>4.900 · sutra 10h</strong></div>
          <div class="offer-mini"><span>Dragan · 4.8</span><strong>5.500 · danas 16h</strong></div>
          <div class="offer-mini"><span>Milan · 4.7</span><strong>4.500 · sutra 12h</strong></div>
        </div>
      </aside>
    </section>

    <section class="wrap section" id="kategorije">
      <div class="section-head">
        <h2>Početne kategorije</h2>
        <p>Ne širimo odmah. Prvo ovo što ljudi u Nišu zovu najčešće.</p>
      </div>
      <div class="cats">
        ${CATEGORIES.map((c) => `
          <a class="cat-card" href="#/zahtev?kategorija=${c.id}">
            <div>
              <div class="icon">${icon(c.id)}</div>
              <h3>${c.name}</h3>
            </div>
            <span>${c.hint}</span>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="wrap section">
      <div class="section-head">
        <h2>Kako radi</h2>
        <p>Korisnik ide preko forme. Majstor dobije običan link. Matching je u početku ručni.</p>
      </div>
      <div class="steps">
        ${STEPS.map((s) => `
          <article class="step">
            <span class="n">${s.n}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="wrap section">
      <div class="section-head">
        <h2>Provereni izvođači</h2>
        <p>Ovo nije baza svih majstora. Ovo je uža lista ljudi koji se javljaju i rade posao.</p>
      </div>
      <div class="people">
        ${featured.map(personCard).join("")}
      </div>
    </section>

    <section class="wrap section">
      <div class="section-head">
        <h2>Šta merimo</h2>
        <p>Prvi cilj nije profit. Prvi cilj je zatvorena petlja u Nišu.</p>
      </div>
      <div class="funnel">
        <div><strong>${stats.requests}</strong><span>Zahtevi</span></div>
        <div><strong>${stats.offers}</strong><span>Ponude</span></div>
        <div><strong>${stats.chosen}</strong><span>Izabrani majstori</span></div>
        <div><strong>${stats.done}</strong><span>Završeni poslovi</span></div>
        <div><strong>${stats.rated}</strong><span>Ocene</span></div>
      </div>
    </section>
  `);
}

function personCard(c) {
  const live = Store.liveRating(c);
  const cat = Store.categoryById(c.category);
  return `
    <a class="person" href="#/majstor/${c.id}">
      <div class="person-top">
        <div class="avatar" style="background:${avatarColor(c.name)}">${initials(c.name)}</div>
        <div>
          <strong>${escapeHtml(c.name)}</strong>
          <div class="tiny">${cat.name} · ${live.jobs} poslova</div>
        </div>
      </div>
      <div class="stars">★ ${live.rating.toFixed(1)}</div>
      <p class="tiny" style="margin-top:8px">${escapeHtml(c.about)}</p>
    </a>
  `;
}

function renderForm() {
  const pre = queryParam("kategorija") || "";
  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/">Početna</a> · Novi zahtev</div>
        <h1 style="font-size:clamp(2rem,4vw,3rem);margin-bottom:8px">Šta ti treba?</h1>
        <p class="lede" style="margin-bottom:22px">Bez naloga. ostavi telefon, dobiješ ponude. Majstori vide opis, ne tvoj broj dok ne izabereš.</p>
        <form class="card form-grid" id="request-form">
          <div>
            <label>Kategorija</label>
            <div class="chips" id="cat-chips">
              ${CATEGORIES.map((c) => `
                <button type="button" class="chip ${pre === c.id ? "is-on" : ""}" data-cat="${c.id}">${c.name}</button>
              `).join("")}
            </div>
            <input type="hidden" name="category" value="${escapeHtml(pre)}">
          </div>
          <div>
            <label for="description">Opis problema</label>
            <textarea id="description" name="description" placeholder="Npr. Klima mi curi po zidu od juče, u dnevnoj sobi..." required></textarea>
          </div>
          <div>
            <label>Fotografije (opciono, do 3)</label>
            <div class="photos" id="photos"></div>
            <p class="help">Pomaže majstoru da da tačniju cenu pre dolaska.</p>
          </div>
          <div class="row-2">
            <div>
              <label for="neighborhood">Deo Niša</label>
              <select id="neighborhood" name="neighborhood" required>
                <option value="">Izaberi...</option>
                ${NEIGHBORHOODS.map((n) => `<option>${n}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="address">Ulica i broj</label>
              <input id="address" name="address" type="text" placeholder="npr. Vožda Karađorđa 14" required>
            </div>
          </div>
          <div>
            <label>Kada ti treba</label>
            <div class="chips" id="urg-chips">
              ${URGENCY.map((u, i) => `
                <button type="button" class="chip ${i === 0 ? "is-on" : ""}" data-urg="${u.id}">${u.label}</button>
              `).join("")}
            </div>
            <input type="hidden" name="urgency" value="danas">
          </div>
          <div class="row-2">
            <div>
              <label for="name">Ime</label>
              <input id="name" name="name" type="text" placeholder="Ime ili ime i početno slovo prezimena" required>
            </div>
            <div>
              <label for="phone">Telefon</label>
              <input id="phone" name="phone" type="tel" placeholder="06x ..." required>
            </div>
          </div>
          <p class="error" id="form-error" hidden></p>
          <button class="btn btn-clay btn-wide" type="submit">Pošalji zahtev</button>
        </form>
      </div>
    </div>
  `);
}

function bindForm() {
  const form = $("#request-form");
  if (!form) return;
  const photos = [];
  const photosEl = $("#photos");

  function paintPhotos() {
    photosEl.innerHTML =
      photos
        .map((src, i) => `<img class="photo-thumb" src="${src}" alt="Fotografija ${i + 1}">`)
        .join("") +
      (photos.length < 3
        ? `<label class="photo-add">+ slika<input type="file" accept="image/*"></label>`
        : "");
    const input = photosEl.querySelector('input[type="file"]');
    if (input) {
      input.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        photos.push(await compressImage(file));
        paintPhotos();
      });
    }
  }
  paintPhotos();

  $("#cat-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    form.category.value = btn.dataset.cat;
    $("#cat-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-on", c === btn));
    const cat = Store.categoryById(btn.dataset.cat);
    if (cat && !$("#description").value) $("#description").placeholder = cat.example;
  });
  $("#urg-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-urg]");
    if (!btn) return;
    form.urgency.value = btn.dataset.urg;
    $("#urg-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-on", c === btn));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#form-error");
    if (!form.category.value) {
      err.hidden = false;
      err.textContent = "Izaberi kategoriju.";
      return;
    }
    const req = Store.createRequest({
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      category: form.category.value,
      neighborhood: form.neighborhood.value,
      address: form.address.value.trim(),
      description: form.description.value.trim(),
      photos: [...photos],
      urgency: form.urgency.value,
    });
    go("/zahtev/" + req.id);
  });
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const max = 900;
      let { width: w, height: h } = img;
      if (w > max) {
        h = Math.round((h * max) / w);
        w = max;
      }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function renderRequest(id) {
  const req = Store.requestById(id);
  if (!req) {
    return layout(`<div class="page"><div class="page-narrow empty">Zahtev nije pronađen.</div></div>`);
  }
  const cat = Store.categoryById(req.category);
  const st = statusMeta(req.status);
  const offers = Store.offersFor(req.id);
  const chosen = offers.find((o) => o.id === req.chosenOfferId);
  const review = Store.reviewForRequest(req.id);

  let body = "";
  if (req.status === "new") {
    body = `
      <div class="banner">
        Zahtev je primljen. U MVP-u matching radiš ručno iz admin panela.
        <div style="margin-top:12px"><a class="btn btn-clay" href="#/admin/${req.id}">Otvori matching za ovaj zahtev</a></div>
      </div>
      <p class="muted">Čeka se da se zahtev pošalje 3–5 majstora. Ova stranica je i tvoj link za praćenje ponuda.</p>
    `;
  } else if (!offers.length) {
    body = `
      <div class="banner">Zahtev je poslat majstorima. Čekaju se ponude. Ako testiraš tok, otvori linkove iz <a href="#/admin/${req.id}">admina</a>.</div>
    `;
  } else {
    body = `
      <h2 style="font-size:1.6rem;margin-bottom:12px">${req.status === "chosen" || req.status === "done" || req.status === "rated" ? "Izabrana ponuda" : "Ponude"}</h2>
      <div class="offer-list">
        ${offers
          .map((o) => {
            const c = Store.craftsmanById(o.craftsmanId);
            const live = Store.liveRating(c);
            const isChosen = chosen && chosen.id === o.id;
            const lost = chosen && !isChosen;
            return `
              <article class="offer ${isChosen ? "is-chosen" : ""} ${lost ? "is-lost" : ""}">
                <div>
                  <div class="person-top">
                    <div class="avatar" style="background:${avatarColor(c.name)}">${initials(c.name)}</div>
                    <div>
                      <a href="#/majstor/${c.id}"><strong>${escapeHtml(c.name)}</strong></a>
                      <div class="tiny">★ ${live.rating.toFixed(1)} · ${live.jobs} poslova · ${cat.name}</div>
                    </div>
                  </div>
                  <p style="margin:8px 0">${escapeHtml(o.note)}</p>
                  <div class="tiny">Termin: ${escapeHtml(o.slot)}</div>
                </div>
                <div style="text-align:right">
                  <div class="offer-price">${formatMoney(o.price)}</div>
                  ${
                    !chosen
                      ? `<button class="btn btn-forest" data-choose="${o.id}" style="margin-top:10px">Izaberi</button>`
                      : isChosen
                        ? `<div class="tiny" style="margin-top:8px">Izabrano</div>`
                        : ""
                  }
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
    if (chosen && !review) {
      const c = Store.craftsmanById(chosen.craftsmanId);
      body += `
        <div class="card" style="margin-top:16px">
          <h3>Sledeći korak</h3>
          <p class="tiny" style="margin:8px 0 14px">${escapeHtml(c.name)} će te pozvati na ${escapeHtml(req.phone)}. Posao se dogovara direktno. Kad se završi, ostavi ocenu — to je najvažniji deo MVP-a.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="btn btn-clay" href="#/ocena/${req.id}">Posao je urađen, oceni</a>
          </div>
        </div>
      `;
    }
    if (review) {
      body += `<div class="card" style="margin-top:16px"><strong>Ocena ostavljena:</strong> ★ ${review.rating} — ${escapeHtml(review.comment)}</div>`;
    }
  }

  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/">Početna</a> · Zahtev ${req.code}</div>
        <h1 style="font-size:clamp(2rem,4vw,2.6rem)">${escapeHtml(cat.name)}</h1>
        <div class="status-row">
          <span class="pill ${st.pill}">${st.label}</span>
          <span class="pill">${escapeHtml(req.neighborhood)}</span>
          <span class="pill">${urgencyLabel(req.urgency)}</span>
          <span class="pill">${formatTime(req.createdAt)}</span>
        </div>
        <div class="card" style="margin-bottom:16px">
          <p style="font-family:var(--serif);font-size:22px;line-height:1.25;margin-bottom:10px">${escapeHtml(req.description)}</p>
          <p class="tiny">${escapeHtml(req.name)} · ${escapeHtml(req.address)}</p>
          ${
            req.photos.length
              ? `<div class="photos" style="margin-top:12px">${req.photos.map((p) => `<img class="photo-thumb" src="${p}" alt="">`).join("")}</div>`
              : ""
          }
        </div>
        ${body}
      </div>
    </div>
  `);
}

function bindRequest(id) {
  document.querySelectorAll("[data-choose]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const offer = Store.offersFor(id).find((o) => o.id === btn.dataset.choose);
      const c = Store.craftsmanById(offer.craftsmanId);
      const wrap = btn.parentElement;
      wrap.innerHTML = `
        <div class="offer-price">${formatMoney(offer.price)}</div>
        <p class="tiny" style="margin:8px 0">Izabrati ${escapeHtml(c.name)}?</p>
        <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap">
          <button class="btn btn-ghost" type="button" data-cancel>Odustani</button>
          <button class="btn btn-forest" type="button" data-confirm="${offer.id}">Potvrdi</button>
        </div>
      `;
      wrap.querySelector("[data-cancel]").addEventListener("click", () => render());
      wrap.querySelector("[data-confirm]").addEventListener("click", () => {
        Store.chooseOffer(id, offer.id);
        render();
      });
    });
  });
}

function renderOffer(token) {
  const asg = Store.assignmentByToken(token);
  if (!asg) {
    return layout(`<div class="page"><div class="page-narrow empty">Ovaj link više nije važeći.</div></div>`);
  }
  const req = Store.requestById(asg.requestId);
  const me = Store.craftsmanById(asg.craftsmanId);
  const cat = Store.categoryById(req.category);
  const existing = Store.offerByCraftsman(req.id, me.id);
  const locked = ["chosen", "done", "rated"].includes(req.status) && (!existing || req.chosenOfferId !== existing.id);

  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb">Ponuda majstora · bez aplikacije</div>
        <h1 style="font-size:clamp(2rem,4vw,2.6rem)">Zdravo, ${escapeHtml(me.name.split(" ")[0])}</h1>
        <p class="lede">Novi zahtev za ${cat.name.toLowerCase()} u Nišu. Pošalji cenu, termin i kratku napomenu.</p>
        <div class="card" style="margin-bottom:16px">
          <div class="tiny">${cat.name} · ${escapeHtml(req.neighborhood)} · ${urgencyLabel(req.urgency)}</div>
          <p style="font-family:var(--serif);font-size:22px;margin:8px 0 10px">${escapeHtml(req.description)}</p>
          <p class="tiny">${escapeHtml(req.address)} · ${formatTime(req.createdAt)}</p>
          ${
            req.photos.length
              ? `<div class="photos" style="margin-top:12px">${req.photos.map((p) => `<img class="photo-thumb" src="${p}" alt="">`).join("")}</div>`
              : ""
          }
        </div>
        ${
          locked
            ? `<div class="banner">Korisnik je već izabrao majstora za ovaj zahtev.</div>`
            : `<form class="card form-grid" id="offer-form">
                <div class="row-2">
                  <div>
                    <label for="price">Cena (RSD)</label>
                    <input id="price" name="price" type="number" min="500" step="100" value="${existing ? existing.price : ""}" required>
                  </div>
                  <div>
                    <label for="slot">Termin</label>
                    <input id="slot" name="slot" type="text" placeholder="npr. Sutra, 10:00–12:00" value="${existing ? escapeHtml(existing.slot) : ""}" required>
                  </div>
                </div>
                <div>
                  <label for="note">Kratka napomena</label>
                  <textarea id="note" name="note" placeholder="Šta je uračunato, šta nije, da li donosiš deo...">${existing ? escapeHtml(existing.note) : ""}</textarea>
                </div>
                <button class="btn btn-forest btn-wide" type="submit">${existing ? "Ažuriraj ponudu" : "Pošalji ponudu"}</button>
              </form>`
        }
        ${
          existing && !locked
            ? `<p class="help" style="margin-top:12px">Ponuda je sačuvana. <a href="#/zahtev/${req.id}">Pogledaj kako je korisnik vidi</a>.</p>`
            : ""
        }
      </div>
    </div>
  `);
}

function bindOffer(token) {
  const form = $("#offer-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    Store.submitOffer({
      token,
      price: form.price.value,
      slot: form.slot.value.trim(),
      note: form.note.value.trim(),
    });
    render();
  });
}

function renderAdmin() {
  const stats = Store.stats();
  const rows = Store.get().requests;
  return layout(`
    <div class="page">
      <div class="wrap">
        <div class="crumb">Admin · ručni matching</div>
        <h1 style="font-size:clamp(2rem,4vw,2.8rem);margin-bottom:8px">Dispečer</h1>
        <p class="lede">Ti si matching. Primaš zahtev, biraš 3–5 majstora, šalješ im link. Bez algoritma.</p>
        <div class="funnel" style="margin:18px 0 22px">
          <div><strong>${stats.requests}</strong><span>Zahtevi</span></div>
          <div><strong>${stats.offers}</strong><span>Ponude</span></div>
          <div><strong>${stats.chosen}</strong><span>Izbori</span></div>
          <div><strong>${stats.done}</strong><span>Završeno</span></div>
          <div><strong>${stats.rated}</strong><span>Ocene</span></div>
        </div>
        <div class="card" style="overflow:auto">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Kod</th>
                <th>Zahtev</th>
                <th>Status</th>
                <th>Ponude</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map((r) => {
                  const cat = Store.categoryById(r.category);
                  const st = statusMeta(r.status);
                  return `
                    <tr>
                      <td><a href="#/admin/${r.id}">${r.code}</a></td>
                      <td><strong>${cat.name}</strong><div class="tiny">${escapeHtml(r.neighborhood)} · ${escapeHtml(r.description).slice(0, 70)}</div></td>
                      <td><span class="pill ${st.pill}">${st.label}</span></td>
                      <td>${Store.offersFor(r.id).length}</td>
                      <td><a href="#/zahtev/${r.id}">korisnik</a></td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
          ${rows.length ? "" : `<div class="empty">Još nema zahteva.</div>`}
        </div>
        <p class="help" style="margin-top:14px">
          Demo podaci su već uneti da vidiš pun tok.
          <button class="btn btn-ghost" id="reset-demo" style="margin-left:8px;padding:6px 10px;font-size:13px">Resetuj MVP</button>
        </p>
      </div>
    </div>
  `);
}

function bindAdmin() {
  const btn = $("#reset-demo");
  if (btn) {
    btn.addEventListener("click", () => {
      if (confirm("Resetovati sve zahteve na demo stanje?")) {
        Store.reset();
        render();
      }
    });
  }
}

function renderAdminRequest(id) {
  const req = Store.requestById(id);
  if (!req) return layout(`<div class="page"><div class="wrap empty">Nema zahteva.</div></div>`);
  const cat = Store.categoryById(req.category);
  const assigned = Store.assignmentsFor(id);
  const assignedIds = assigned.map((a) => a.craftsmanId);
  const pool = Store.get().craftsmen.filter((c) => c.category === req.category);
  const offers = Store.offersFor(id);
  const origin = location.origin + location.pathname + location.search;

  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/admin">Admin</a> · ${req.code}</div>
        <h1 style="font-size:clamp(1.8rem,4vw,2.4rem)">${cat.name} · ${escapeHtml(req.neighborhood)}</h1>
        <p class="lede">${escapeHtml(req.description)}</p>
        <p class="tiny" style="margin-bottom:16px">${escapeHtml(req.name)} · ${escapeHtml(req.phone)} · ${escapeHtml(req.address)} · ${urgencyLabel(req.urgency)}</p>
        ${
          req.photos.length
            ? `<div class="photos" style="margin-bottom:16px">${req.photos.map((p) => `<img class="photo-thumb" src="${p}" alt="">`).join("")}</div>`
            : ""
        }

        <div class="card" style="margin-bottom:16px">
          <h3 style="margin-bottom:12px">1. Izaberi 3–5 majstora</h3>
          <form id="match-form" class="check-list">
            ${pool
              .map((c) => {
                const live = Store.liveRating(c);
                const on = assignedIds.includes(c.id);
                return `
                  <label class="check-item ${on ? "is-on" : ""}">
                    <input type="checkbox" name="c" value="${c.id}" ${on ? "checked disabled" : ""}>
                    <span><strong>${escapeHtml(c.name)}</strong><div class="tiny">★ ${live.rating.toFixed(1)} · ${live.jobs} · ${c.areas.join(", ")}</div></span>
                    <span class="tiny">${on ? "poslato" : ""}</span>
                  </label>
                `;
              })
              .join("")}
            <button class="btn btn-forest" type="submit">Pošalji zahtev izabranima</button>
          </form>
        </div>

        <div class="card" style="margin-bottom:16px">
          <h3 style="margin-bottom:12px">2. Linkovi za majstore</h3>
          ${
            assigned.length
              ? assigned
                  .map((a) => {
                    const c = Store.craftsmanById(a.craftsmanId);
                    const url = `${origin}#/ponuda/${a.token}`;
                    const has = Store.offerByCraftsman(id, a.craftsmanId);
                    return `
                      <div style="margin-bottom:10px">
                        <div class="tiny">${escapeHtml(c.name)} ${has ? "· ponuda stigla" : "· čeka ponudu"}</div>
                        <div class="linkbox">
                          <span>${url}</span>
                          <a class="btn btn-ghost" href="#/ponuda/${a.token}" style="padding:6px 10px;font-size:13px">Otvori</a>
                        </div>
                      </div>
                    `;
                  })
                  .join("")
              : `<p class="tiny">Još nisi poslao nijednog majstora.</p>`
          }
        </div>

        <div class="card">
          <h3 style="margin-bottom:12px">3. Ponude (${offers.length})</h3>
          ${
            offers.length
              ? offers
                  .map((o) => {
                    const c = Store.craftsmanById(o.craftsmanId);
                    return `<p><strong>${escapeHtml(c.name)}</strong> · ${formatMoney(o.price)} · ${escapeHtml(o.slot)}</p>`;
                  })
                  .join("")
              : `<p class="tiny">Nema ponuda.</p>`
          }
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <a class="btn btn-ghost" href="#/zahtev/${id}">Pogled korisnika</a>
            ${
              req.status === "chosen"
                ? `<button class="btn btn-clay" id="mark-done">Označi posao završenim</button>`
                : ""
            }
          </div>
        </div>
      </div>
    </div>
  `);
}

function bindAdminRequest(id) {
  const form = $("#match-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ids = [...form.querySelectorAll('input[name="c"]:checked:not(:disabled)')].map((i) => i.value);
      const already = Store.assignmentsFor(id).length;
      if (already + ids.length < 1) {
        alert("Izaberi bar jednog majstora.");
        return;
      }
      if (already + ids.length > 5) {
        alert("Maksimalno 5 majstora po zahtevu.");
        return;
      }
      Store.assignCraftsmen(id, ids);
      render();
    });
  }
  const done = $("#mark-done");
  if (done) {
    done.addEventListener("click", () => {
      Store.completeRequest(id);
      go("/ocena/" + id);
    });
  }
}

function renderReview(id) {
  const req = Store.requestById(id);
  if (!req || !req.chosenOfferId) {
    return layout(`<div class="page"><div class="page-narrow empty">Nema izabranog majstora za ocenu.</div></div>`);
  }
  const offer = Store.offersFor(id).find((o) => o.id === req.chosenOfferId);
  const c = Store.craftsmanById(offer.craftsmanId);
  const existing = Store.reviewForRequest(id);
  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/zahtev/${id}">Zahtev ${req.code}</a> · Ocena</div>
        <h1 style="font-size:clamp(2rem,4vw,2.6rem)">Kako je bilo?</h1>
        <p class="lede">${escapeHtml(c.name)} · ${Store.categoryById(req.category).name} · ${formatMoney(offer.price)}</p>
        ${
          existing
            ? `<div class="card"><strong>Hvala.</strong><p style="margin-top:8px">★ ${existing.rating} — ${escapeHtml(existing.comment)}</p></div>`
            : `<form class="card form-grid" id="review-form">
                <div>
                  <label>Ocena</label>
                  <div class="stars-input" id="stars">
                    ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}">★</button>`).join("")}
                  </div>
                  <input type="hidden" name="rating" value="5">
                </div>
                <div>
                  <label for="comment">Kratko iskustvo</label>
                  <textarea id="comment" name="comment" placeholder="Da li je došao na vreme? Je li uradio što je rekao? Bi li ga zvao opet?" required></textarea>
                </div>
                <button class="btn btn-clay btn-wide" type="submit">Ostavi ocenu</button>
              </form>`
        }
      </div>
    </div>
  `);
}

function bindReview(id) {
  const form = $("#review-form");
  if (!form) return;
  const paint = () => {
    const v = Number(form.rating.value);
    form.querySelectorAll("[data-star]").forEach((b) => b.classList.toggle("is-on", Number(b.dataset.star) <= v));
  };
  paint();
  $("#stars").addEventListener("click", (e) => {
    const b = e.target.closest("[data-star]");
    if (!b) return;
    form.rating.value = b.dataset.star;
    paint();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    Store.submitReview({ requestId: id, rating: form.rating.value, comment: form.comment.value.trim() });
    go("/zahtev/" + id);
  });
}

function renderPro(id) {
  const c = Store.craftsmanById(id);
  if (!c) return layout(`<div class="page"><div class="wrap empty">Majstor nije pronađen.</div></div>`);
  const live = Store.liveRating(c);
  const cat = Store.categoryById(c.category);
  const reviews = Store.reviewsForCraftsman(id);
  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/">Početna</a> · ${cat.name}</div>
        <div class="card">
          <div class="person-top">
            <div class="avatar" style="background:${avatarColor(c.name)};width:64px;height:64px;font-size:22px">${initials(c.name)}</div>
            <div>
              <h1 style="font-size:2rem">${escapeHtml(c.name)}</h1>
              <div class="tiny">${cat.name} · ${c.years} god. iskustva · ${c.areas.join(", ")}</div>
              <div class="stars" style="margin-top:6px">★ ${live.rating.toFixed(1)} · ${live.jobs} poslova</div>
            </div>
          </div>
          <p style="margin-top:16px">${escapeHtml(c.about)}</p>
          <p class="tiny" style="margin-top:10px">Telefon vidi korisnik tek kad izabere ponudu.</p>
        </div>
        <h2 style="margin:22px 0 12px;font-size:1.5rem">Ocene sa platforme</h2>
        ${
          reviews.length
            ? reviews
                .map((r) => `<div class="card" style="margin-bottom:10px"><strong>★ ${r.rating}</strong><p>${escapeHtml(r.comment)}</p><div class="tiny">${formatTime(r.createdAt)}</div></div>`)
                .join("")
            : `<p class="tiny">Još nema ocena sa Stiže poslova. Prikazana ocena je polazna reputacija za MVP.</p>`
        }
        <p style="margin-top:18px"><a class="btn btn-clay" href="#/zahtev?kategorija=${c.category}">Traži ovu uslugu</a></p>
      </div>
    </div>
  `);
}

function renderPros() {
  return layout(`
    <div class="page">
      <div class="page-narrow">
        <div class="crumb"><a href="#/">Početna</a> · Majstori</div>
        <h1 style="font-size:clamp(2rem,4vw,3rem)">Ne treba ti aplikacija.</h1>
        <p class="lede">Dobiješ link na Viber ili SMS. Vidiš šta treba, pošalješ cenu i termin. Ako te izaberu, zoveš klijenta.</p>
        <div class="card">
          <h3>Šta dobijaš</h3>
          <p style="margin:10px 0">Kvalifikovane zahteve iz Niša, u tvojoj struci. Ne plaćaš ništa u MVP-u. Kasnije: Pro profil ili mala naknada po leadu.</p>
          <p class="tiny">U početku matching radi čovek. Šaljemo ti samo poslove koji ti leže.</p>
        </div>
      </div>
    </div>
  `);
}

let typedTimer = null;
function startTyped() {
  const el = $("#typed");
  if (!el) return;
  let i = 0;
  typedTimer = setInterval(() => {
    i = (i + 1) % TYPED.length;
    el.textContent = TYPED[i];
  }, 2600);
}

function render() {
  if (typedTimer) {
    clearInterval(typedTimer);
    typedTimer = null;
  }
  const route = parseRoute();
  const views = {
    home: renderHome,
    form: renderForm,
    request: () => renderRequest(route.id),
    offer: () => renderOffer(route.token),
    admin: renderAdmin,
    adminRequest: () => renderAdminRequest(route.id),
    review: () => renderReview(route.id),
    pro: () => renderPro(route.id),
    pros: renderPros,
  };
  $app.innerHTML = (views[route.name] || renderHome)();
  const binders = {
    form: bindForm,
    request: () => bindRequest(route.id),
    offer: () => bindOffer(route.token),
    admin: bindAdmin,
    adminRequest: () => bindAdminRequest(route.id),
    review: () => bindReview(route.id),
    home: startTyped,
  };
  if (binders[route.name]) binders[route.name]();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
window.addEventListener("scroll", () => {
  const bar = $("#topbar");
  if (bar) bar.classList.toggle("is-scrolled", window.scrollY > 8);
});
render();
