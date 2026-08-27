const CATEGORIES = [
  {
    id: "klima",
    name: "Klima servis",
    short: "Klima",
    hint: "Curenje, punjenje, servis, montaža",
    example: "Klima mi curi po zidu od juče.",
  },
  {
    id: "voda",
    name: "Vodoinstalater",
    short: "Voda",
    hint: "Cev, bojler, odvod, slavina",
    example: "Bojler ne greje, samo ide hladna voda.",
  },
  {
    id: "elektro",
    name: "Električar",
    short: "Struja",
    hint: "Kvar, osigurači, rasveta, štekeri",
    example: "U kuhinji nestane struja čim uključim rernu.",
  },
  {
    id: "ciscenje",
    name: "Čišćenje",
    short: "Čišćenje",
    hint: "Stan, kancelarija, nakon renoviranja",
    example: "Treba generalno čišćenje stana posle krečenja.",
  },
  {
    id: "handyman",
    name: "Handyman / montaža",
    short: "Montaža",
    hint: "Police, klima nosači, IKEA, sitne popravke",
    example: "Treba montirati IKEA ormar i dve police.",
  },
  {
    id: "selidbe",
    name: "Selidbe",
    short: "Selidbe",
    hint: "Stan, kuća, nosioci, kombi",
    example: "Selidba dvosobnog stana u subotu, treći sprat bez lifta.",
  },
];

const NEIGHBORHOODS = [
  "Centar",
  "Palilula",
  "Duvanište",
  "Bubanj",
  "Čair",
  "Pantelej",
  "Crveni Krst",
  "Bulevar Nemanjića",
  "Novo Selo",
  "Marger",
  "Kičevo",
  "Trošarina",
  "Medoševac",
  "Donja Vrežina",
  "Gornji Komren",
  "Donji Komren",
  "Ledena stena",
  "Ratko Jović",
];

const URGENCY = [
  { id: "danas", label: "Što pre / danas" },
  { id: "sutra", label: "Sutra" },
  { id: "nedelja", label: "Ove nedelje" },
  { id: "nije-hitno", label: "Nije hitno, javite termine" },
];

const CRAFTSMEN = [
  { id: "c1", name: "Nikola Stanković", category: "klima", rating: 4.9, jobs: 47, years: 12, areas: ["Duvanište", "Mediana", "Bulevar Nemanjića", "Centar"], about: "Servis i montaža klima. Dolazim isti dan kad stignem.", phone: "064 111 0181" },
  { id: "c2", name: "Dragan Ilić", category: "klima", rating: 4.8, jobs: 31, years: 9, areas: ["Palilula", "Čair", "Pantelej"], about: "Punjenje, curenje, split sistemi. Radim i vikendom.", phone: "063 222 0182" },
  { id: "c3", name: "Milan Živković", category: "klima", rating: 4.7, jobs: 22, years: 7, areas: ["Centar", "Novo Selo", "Marger"], about: "Kućni servis klima, fer cena pre početka rada.", phone: "061 333 0183" },
  { id: "c4", name: "Goran Petković", category: "voda", rating: 4.9, jobs: 64, years: 15, areas: ["Palilula", "Centar", "Bubanj"], about: "Hitne intervencije, bojleri, curenja, odštopavanje.", phone: "064 444 0184" },
  { id: "c5", name: "Saša Jovanović", category: "voda", rating: 4.8, jobs: 41, years: 11, areas: ["Duvanište", "Trošarina", "Kičevo"], about: "Kupatila, slavine, vodokotlići. Radim čisto i ostavim posle sebe.", phone: "062 555 0185" },
  { id: "c6", name: "Marko Cvetković", category: "voda", rating: 4.6, jobs: 19, years: 6, areas: ["Pantelej", "Crveni Krst", "Komren"], about: "Manje popravke i zamene. Javljam se brzo na Viber.", phone: "060 666 0186" },
  { id: "c7", name: "Aleksandar Savić", category: "elektro", rating: 4.9, jobs: 53, years: 14, areas: ["Centar", "Čair", "Palilula"], about: "Kvarovi, table, rasveta. Sertifikovan za kućne instalacije.", phone: "064 777 0187" },
  { id: "c8", name: "Ivan Đorđević", category: "elektro", rating: 4.7, jobs: 28, years: 8, areas: ["Bulevar Nemanjića", "Novo Selo", "Duvanište"], about: "Štekeri, lusteri, šporeti, sitni kvarovi isti dan.", phone: "063 888 0188" },
  { id: "c9", name: "Nemanja Ristić", category: "elektro", rating: 4.8, jobs: 36, years: 10, areas: ["Bubanj", "Medoševac", "Kičevo"], about: "Stanovi i kuće. Ne radim na crno — račun po dogovoru.", phone: "061 999 0189" },
  { id: "c10", name: "Ana Milenković", category: "ciscenje", rating: 5.0, jobs: 38, years: 6, areas: ["Centar", "Palilula", "Čair"], about: "Tim od dve osobe. Generalno čišćenje i posle radova.", phone: "064 101 0190" },
  { id: "c11", name: "Jelena Stojanović", category: "ciscenje", rating: 4.8, jobs: 24, years: 4, areas: ["Duvanište", "Bulevar Nemanjića", "Novo Selo"], about: "Stanovi i kancelarije. Donosim svoju hemiju i opremu.", phone: "062 202 0191" },
  { id: "c12", name: "Čisto 018", category: "ciscenje", rating: 4.6, jobs: 17, years: 5, areas: ["Niš"], about: "Mala ekipa za selidbe i dubinsko pranje.", phone: "018 555 0192" },
  { id: "c13", name: "Predrag Nikolić", category: "handyman", rating: 4.9, jobs: 44, years: 13, areas: ["Centar", "Marger", "Palilula"], about: "Montaža nameštaja, police, TV nosači, sitne popravke.", phone: "064 303 0193" },
  { id: "c14", name: "Bojan Mitić", category: "handyman", rating: 4.7, jobs: 21, years: 7, areas: ["Bubanj", "Duvanište", "Trošarina"], about: "IKEA, zavese, klima nosači. Tačno vreme dolaska.", phone: "063 404 0194" },
  { id: "c15", name: "Zoran Pavlović", category: "handyman", rating: 4.8, jobs: 33, years: 16, areas: ["Pantelej", "Crveni Krst", "Čair"], about: "Kućni majstor za sve što nije veliki renoviranje.", phone: "061 505 0195" },
  { id: "c16", name: "Selidbe Jug", category: "selidbe", rating: 4.8, jobs: 52, years: 10, areas: ["Niš"], about: "Kombi + dva nosača. Pakovanje po dogovoru.", phone: "064 606 0196" },
  { id: "c17", name: "Nikola i brat", category: "selidbe", rating: 4.9, jobs: 29, years: 8, areas: ["Niš i okolina"], about: "Stanovi bez lifta su specijalnost. Fer satnica.", phone: "062 707 0197" },
  { id: "c18", name: "Transport 018", category: "selidbe", rating: 4.6, jobs: 18, years: 6, areas: ["Niš"], about: "Brze selidbe i odvoz na deponiju.", phone: "018 808 0198" },
];

const STEPS = [
  { n: "01", title: "Opiši problem", text: "Kategorija, lokacija, fotografije, kada ti treba i telefon." },
  { n: "02", title: "Šaljemo majstorima", text: "Zahtev ide na 3–5 proverenih izvođača iz te kategorije." },
  { n: "03", title: "Dobiješ ponude", text: "Cena, termin, kratka napomena. Majstoru ne treba aplikacija." },
  { n: "04", title: "Izabereš", text: "Vidiš profil, ocene, cenu i termin — pa odabereš." },
  { n: "05", title: "Oceniš", text: "Kad je posao gotov, ostaviš ocenu. Tako se gradi poverenje." },
];
