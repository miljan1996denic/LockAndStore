const REQUEST_EMAIL = "miljan1996denic@gmail.com";

const CATEGORIES = [
  {
    id: "klima",
    name: "Klima servis",
    hint: "Curenje, punjenje, servis, montaža",
    example: "Klima mi curi po zidu od juče.",
  },
  {
    id: "voda",
    name: "Vodoinstalater",
    hint: "Cev, bojler, odvod, slavina",
    example: "Bojler ne greje, samo ide hladna voda.",
  },
  {
    id: "elektro",
    name: "Električar",
    hint: "Kvar, osigurači, rasveta, štekeri",
    example: "U kuhinji nestane struja čim uključim rernu.",
  },
  {
    id: "ciscenje",
    name: "Čišćenje",
    hint: "Stan, kancelarija, nakon renoviranja",
    example: "Treba generalno čišćenje stana posle krečenja.",
  },
  {
    id: "handyman",
    name: "Handyman / montaža",
    hint: "Police, klima nosači, IKEA, sitne popravke",
    example: "Treba montirati IKEA ormar i dve police.",
  },
  {
    id: "selidbe",
    name: "Selidbe",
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

const STEPS = [
  { n: "01", title: "Opiši problem", text: "Kategorija, deo Niša, fotografije, kada ti treba i telefon." },
  { n: "02", title: "Mi skupimo ponude", text: "Zovemo proverene majstore. Ti ne čekaš da sam tražiš ko se javlja." },
  { n: "03", title: "Javimo ti se", text: "Dobiješ 2–3 cene i termina na SMS ili poziv. Izabereš. Posle pitamo kako je bilo." },
];
