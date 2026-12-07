// Route smoke test: node scripts/smoke.mjs [baseUrl]
// Requests every public route and fails if any does not return HTTP 200.
const base = process.argv[2] ?? "http://localhost:3000";
const routes = [
  "/", "/museum", "/explore", "/explore/yurt", "/history", "/learn", "/workshop", "/guide", "/profile", "/about", "/people", "/game",
  ...["dombra", "kiiz-uy", "shanyrak", "kobyz", "saukele", "kamshy", "asyk", "golden-man", "ashekei", "ornament"].map((s) => `/museum/${s}`),
  ...["dombyra", "kiiz-uy", "tuster", "salem", "sandar", "review"].map((s) => `/learn/${s}`),
  ...["al-farabi", "abylai-khan", "kurmangazy", "shokan-ualikhanov", "abai", "zhambyl", "alikhan-bokeikhan", "akhmet-baitursynuly", "mukhtar-auezov", "kanysh-satbayev", "baurzhan-momyshuly", "aliya-moldagulova", "manshuk-mametova"].map((s) => `/people/${s}`),
  "/api/guide",
];
let failed = 0;
for (const r of routes) {
  const res = await fetch(base + r);
  const ok = res.status === 200;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${res.status} ${r}`);
}
// With Cache Components the shell streams first, so an unknown slug renders the
// not-found page (with noindex) rather than guaranteeing a 404 status.
const missing = await (await fetch(base + "/museum/not-a-thing")).text();
const shows404 = missing.includes("Бұл бет табылмады") && missing.includes("noindex");
console.log(`${shows404 ? "ok  " : "FAIL"} /museum/not-a-thing renders the not-found page`);
if (!shows404) failed++;
process.exit(failed ? 1 : 0);
