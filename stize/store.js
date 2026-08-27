const STORE_KEY = "stize-mvp-v1";

const Store = (() => {
  let state = null;

  function uid(prefix) {
    return prefix + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }

  function seedDemo() {
    const demoRequestOpen = {
      id: "req_demo_voda",
      code: "STZ-0182",
      createdAt: Date.now() - 1000 * 60 * 42,
      name: "Milica R.",
      phone: "064 120 0180",
      category: "voda",
      neighborhood: "Palilula",
      address: "Obilićev venac 12",
      description: "Bojler ne greje od jutros. Ima tople vode samo 2-3 minute, zatim ide hladna. Bojler je Gorenje, ~7 godina.",
      photos: [],
      urgency: "danas",
      status: "offers",
      chosenOfferId: null,
      completedAt: null,
    };
    const demoRequestDone = {
      id: "req_demo_ikea",
      code: "STZ-0177",
      createdAt: Date.now() - 1000 * 60 * 60 * 28,
      name: "Stefan M.",
      phone: "063 880 0177",
      category: "handyman",
      neighborhood: "Bulevar Nemanjića",
      address: "Bulevar Nemanjića 84",
      description: "Montaža IKEA PAX ormara i dve Billy police. Sve je raspakovano u dnevnoj sobi.",
      photos: [],
      urgency: "nedelja",
      status: "rated",
      chosenOfferId: "off_demo_predrag",
      completedAt: Date.now() - 1000 * 60 * 60 * 8,
    };
    const assignments = [
      { id: "as1", requestId: demoRequestOpen.id, craftsmanId: "c4", token: "tkn_goran018", sentAt: Date.now() - 1000 * 60 * 38 },
      { id: "as2", requestId: demoRequestOpen.id, craftsmanId: "c5", token: "tkn_sasa018", sentAt: Date.now() - 1000 * 60 * 38 },
      { id: "as3", requestId: demoRequestOpen.id, craftsmanId: "c6", token: "tkn_marko018", sentAt: Date.now() - 1000 * 60 * 38 },
      { id: "as4", requestId: demoRequestDone.id, craftsmanId: "c13", token: "tkn_predrag018", sentAt: Date.now() - 1000 * 60 * 60 * 26 },
      { id: "as5", requestId: demoRequestDone.id, craftsmanId: "c14", token: "tkn_bojan018", sentAt: Date.now() - 1000 * 60 * 60 * 26 },
    ];
    const offers = [
      {
        id: "off_demo_goran",
        requestId: demoRequestOpen.id,
        craftsmanId: "c4",
        price: 4500,
        slot: "Danas, 16:00–18:00",
        note: "Gledam grejač i termostat. Ako treba novi grejač, javim cenu pre zamene.",
        createdAt: Date.now() - 1000 * 60 * 25,
      },
      {
        id: "off_demo_sasa",
        requestId: demoRequestOpen.id,
        craftsmanId: "c5",
        price: 5000,
        slot: "Danas, posle 18h",
        note: "Mogu uveče. Donosim grejač za Gorenje ako zatreba.",
        createdAt: Date.now() - 1000 * 60 * 18,
      },
      {
        id: "off_demo_predrag",
        requestId: demoRequestDone.id,
        craftsmanId: "c13",
        price: 6000,
        slot: "Juče, 11:00",
        note: "PAX + dve Billy, 2–3 sata. Donosim alat.",
        createdAt: Date.now() - 1000 * 60 * 60 * 25,
      },
    ];
    const reviews = [
      {
        id: "rev_demo_1",
        requestId: demoRequestDone.id,
        craftsmanId: "c13",
        rating: 5,
        comment: "Došao tačno, ormar stoji pravo, ostavio čisto. Javio se pre dolaska.",
        createdAt: Date.now() - 1000 * 60 * 60 * 7,
      },
    ];
    return {
      requests: [demoRequestOpen, demoRequestDone],
      assignments,
      offers,
      reviews,
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        parsed.craftsmen = CRAFTSMEN;
        state = parsed;
        return;
      }
    } catch (e) {
      console.warn("Stiže store reset", e);
    }
    state = { craftsmen: CRAFTSMEN, ...seedDemo() };
    save();
  }

  function save() {
    const { craftsmen, ...rest } = state;
    localStorage.setItem(STORE_KEY, JSON.stringify(rest));
  }

  function get() {
    if (!state) load();
    return state;
  }

  function categoryById(id) {
    return CATEGORIES.find((c) => c.id === id);
  }

  function craftsmanById(id) {
    return get().craftsmen.find((c) => c.id === id);
  }

  function requestById(id) {
    return get().requests.find((r) => r.id === id);
  }

  function requestByCode(code) {
    return get().requests.find((r) => r.code === code);
  }

  function offersFor(requestId) {
    return get()
      .offers.filter((o) => o.requestId === requestId)
      .sort((a, b) => a.price - b.price);
  }

  function assignmentsFor(requestId) {
    return get().assignments.filter((a) => a.requestId === requestId);
  }

  function assignmentByToken(token) {
    return get().assignments.find((a) => a.token === token);
  }

  function offerByCraftsman(requestId, craftsmanId) {
    return get().offers.find((o) => o.requestId === requestId && o.craftsmanId === craftsmanId);
  }

  function reviewsForCraftsman(craftsmanId) {
    return get()
      .reviews.filter((r) => r.craftsmanId === craftsmanId)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function liveRating(craftsman) {
    const reviews = reviewsForCraftsman(craftsman.id);
    if (!reviews.length) return { rating: craftsman.rating, jobs: craftsman.jobs, extra: 0 };
    const extra = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const blended = (craftsman.rating * craftsman.jobs + sum) / (craftsman.jobs + extra);
    return { rating: Math.round(blended * 10) / 10, jobs: craftsman.jobs + extra, extra };
  }

  function nextCode() {
    const n = 1800 + get().requests.length + Math.floor(Math.random() * 40);
    return "STZ-" + n;
  }

  function createRequest(payload) {
    const req = {
      id: uid("req_"),
      code: nextCode(),
      createdAt: Date.now(),
      status: "new",
      chosenOfferId: null,
      completedAt: null,
      ...payload,
    };
    get().requests.unshift(req);
    save();
    return req;
  }

  function assignCraftsmen(requestId, craftsmanIds) {
    const existing = assignmentsFor(requestId).map((a) => a.craftsmanId);
    const next = craftsmanIds.filter((id) => !existing.includes(id)).slice(0, 5);
    next.forEach((craftsmanId) => {
      get().assignments.push({
        id: uid("as_"),
        requestId,
        craftsmanId,
        token: uid("tkn_"),
        sentAt: Date.now(),
      });
    });
    const req = requestById(requestId);
    if (req && req.status === "new") req.status = "sent";
    save();
    return assignmentsFor(requestId);
  }

  function submitOffer({ token, price, slot, note }) {
    const asg = assignmentByToken(token);
    if (!asg) throw new Error("Link nije važeći.");
    const existing = offerByCraftsman(asg.requestId, asg.craftsmanId);
    if (existing) {
      existing.price = Number(price);
      existing.slot = slot;
      existing.note = note;
      existing.createdAt = Date.now();
      save();
      return existing;
    }
    const offer = {
      id: uid("off_"),
      requestId: asg.requestId,
      craftsmanId: asg.craftsmanId,
      price: Number(price),
      slot,
      note,
      createdAt: Date.now(),
    };
    get().offers.push(offer);
    const req = requestById(asg.requestId);
    if (req && (req.status === "new" || req.status === "sent")) req.status = "offers";
    save();
    return offer;
  }

  function chooseOffer(requestId, offerId) {
    const req = requestById(requestId);
    if (!req) throw new Error("Zahtev ne postoji.");
    req.chosenOfferId = offerId;
    req.status = "chosen";
    save();
    return req;
  }

  function completeRequest(requestId) {
    const req = requestById(requestId);
    if (!req) throw new Error("Zahtev ne postoji.");
    req.status = req.status === "rated" ? "rated" : "done";
    req.completedAt = Date.now();
    save();
    return req;
  }

  function submitReview({ requestId, rating, comment }) {
    const req = requestById(requestId);
    if (!req || !req.chosenOfferId) throw new Error("Nema izabranog majstora.");
    const offer = get().offers.find((o) => o.id === req.chosenOfferId);
    if (get().reviews.some((r) => r.requestId === requestId)) {
      throw new Error("Ocena je već ostavljena.");
    }
    const review = {
      id: uid("rev_"),
      requestId,
      craftsmanId: offer.craftsmanId,
      rating: Number(rating),
      comment,
      createdAt: Date.now(),
    };
    get().reviews.push(review);
    req.status = "rated";
    req.completedAt = req.completedAt || Date.now();
    save();
    return review;
  }

  function reviewForRequest(requestId) {
    return get().reviews.find((r) => r.requestId === requestId);
  }

  function stats() {
    const s = get();
    return {
      requests: s.requests.length,
      sent: s.requests.filter((r) => ["sent", "offers", "chosen", "done", "rated"].includes(r.status)).length,
      offers: s.offers.length,
      chosen: s.requests.filter((r) => ["chosen", "done", "rated"].includes(r.status)).length,
      done: s.requests.filter((r) => ["done", "rated"].includes(r.status)).length,
      rated: s.reviews.length,
    };
  }

  function reset() {
    localStorage.removeItem(STORE_KEY);
    state = null;
    load();
  }

  load();

  return {
    get,
    save,
    uid,
    categoryById,
    craftsmanById,
    requestById,
    requestByCode,
    offersFor,
    assignmentsFor,
    assignmentByToken,
    offerByCraftsman,
    reviewsForCraftsman,
    liveRating,
    createRequest,
    assignCraftsmen,
    submitOffer,
    chooseOffer,
    completeRequest,
    submitReview,
    reviewForRequest,
    stats,
    reset,
  };
})();
