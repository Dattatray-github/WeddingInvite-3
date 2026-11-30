/* =========================================================
   EDIT THIS OBJECT to personalise the invitation.
   Everything on the page is generated from these values.
   ========================================================= */
const CONFIG = {
  couple: { first: "Aarav", second: "Meera" },
  weddingDate: "2027-02-14T18:00:00",           // local time, ISO format
  venue: { name: "The Grand Palace Gardens", city: "Udaipur, Rajasthan",
           mapQuery: "The Grand Palace Gardens Udaipur" },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Udaipur+City+Palace",
  hashtag: "#AaravWedsMeera",
  contact: { phone: "+91 98765 43210", email: "hello@aaravweds.meera" },
  music: "assets/music.mp3",                     // add your own royalty-free file
  formspreeUrl: "",                              // e.g. "https://formspree.io/f/xxxxxx" (blank = demo mode)
  story: [
    { year: "2019", title: "We met", text: "A rainy coffee shop in Mumbai, one shared umbrella, and a conversation that lasted till closing." },
    { year: "2022", title: "The first trip together", text: "Sunrise over the Aravalli hills. Somewhere between the chai and the silence, we knew." },
    { year: "2026", title: "The proposal", text: "On a lakeside terrace in Udaipur, he asked. She said yes before he finished the question." }
  ],
  events: [
    { name: "Haldi",    start: "2027-02-12T10:00:00", time: "10:00 AM", venue: "Courtyard, Palace Gardens", dress: "Yellow and white" },
    { name: "Mehendi",  start: "2027-02-12T16:00:00", time: "4:00 PM",  venue: "Lotus Lawn",                dress: "Pastels and greens" },
    { name: "Sangeet",  start: "2027-02-13T19:00:00", time: "7:00 PM",  venue: "Grand Ballroom",            dress: "Glamorous Indian" },
    { name: "Wedding Ceremony", start: "2027-02-14T18:00:00", time: "6:00 PM", venue: "The Grand Palace Gardens", dress: "Traditional, rich jewel tones" },
    { name: "Reception", start: "2027-02-14T20:30:00", time: "8:30 PM", venue: "Rooftop Terrace",          dress: "Cocktail or formal" }
  ],
  gallery: [
    "photo-1519741497674-611481863552", "photo-1511285560929-80b456fea0bc", "photo-1465495976277-4387d4b0b4c6",
    "photo-1606800052052-a08af7148866", "photo-1583939003579-730e3918a45a", "photo-1522673607200-164d1b6ce486"
  ].map(id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`)
};

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const wedding = new Date(CONFIG.weddingDate);
const { first, second } = CONFIG.couple;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmtDate = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const fmtShort = d => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

/* ---------- Fill static text ---------- */
$("#curtainNames").innerHTML = `${first}<br>&amp;<br>${second}`;
$("#navLogo").textContent = `${first[0]} & ${second[0]}`;
$("#heroNames").innerHTML = `${first} <span style="font-size:.5em">&amp;</span> ${second}`;
$("#heroDate").textContent = fmtDate(wedding);
$("#heroPlace").textContent = `${CONFIG.venue.name}, ${CONFIG.venue.city}`;
$("#hashtag").textContent = CONFIG.hashtag;
$("#venueText").textContent = `${CONFIG.venue.name}, ${CONFIG.venue.city}. The ceremony begins at ${wedding.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}.`;
$("#mapFrame").src = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.venue.mapQuery)}&output=embed`;
$("#directions").href = CONFIG.mapsLink;
$("#contact").innerHTML = `Questions? Call <a href="tel:${CONFIG.contact.phone.replace(/\s/g, "")}">${CONFIG.contact.phone}</a> or write to <a href="mailto:${CONFIG.contact.email}">${CONFIG.contact.email}</a>`;

/* ---------- Timeline ---------- */
$("#timeline").innerHTML = CONFIG.story.map(s =>
  `<article class="tl-item reveal"><em>${s.year}</em><h3>${s.title}</h3><p>${s.text}</p></article>`).join("");

/* ---------- Events + Add to Calendar (.ics) ---------- */
$("#eventGrid").innerHTML = CONFIG.events.map((e, i) => `
  <article class="card reveal">
    <h3>${e.name}</h3>
    <p class="when">${fmtShort(new Date(e.start))}, ${e.time}</p>
    <p>${e.venue}</p>
    <p><em>Dress code:</em> ${e.dress}</p>
    <button class="btn" data-ev="${i}">Add to calendar</button>
  </article>`).join("");

const icsStamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
$("#eventGrid").addEventListener("click", ev => {
  const b = ev.target.closest("[data-ev]"); if (!b) return;
  const e = CONFIG.events[b.dataset.ev], s = new Date(e.start), end = new Date(s.getTime() + 3 * 3600e3);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `DTSTART:${icsStamp(s)}`, `DTEND:${icsStamp(end)}`,
    `SUMMARY:${e.name} - ${first} & ${second}`, `LOCATION:${e.venue}\\, ${CONFIG.venue.city}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: `${e.name.replace(/\s/g, "-")}.ics` });
  a.click(); URL.revokeObjectURL(a.href);
});

/* ---------- Gallery + Lightbox ---------- */
$("#masonry").innerHTML = CONFIG.gallery.map((src, i) =>
  `<img src="${src}" alt="Wedding moment ${i + 1}" loading="lazy" tabindex="0">`).join("");
const lb = $("#lightbox"), lbImg = $("img", lb);
const openLb = img => { lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false; };
$("#masonry").addEventListener("click", e => e.target.tagName === "IMG" && openLb(e.target));
$("#masonry").addEventListener("keydown", e => e.key === "Enter" && e.target.tagName === "IMG" && openLb(e.target));
lb.addEventListener("click", () => lb.hidden = true);
addEventListener("keydown", e => e.key === "Escape" && (lb.hidden = true));

/* ---------- Countdown ---------- */
const grid = $("#countGrid");
function tick() {
  let ms = Math.max(0, wedding - new Date());
  const v = [["Days", 864e5], ["Hours", 36e5], ["Minutes", 6e4], ["Seconds", 1e3]].map(([l, u]) => {
    const n = Math.floor(ms / u); ms -= n * u; return `<div class="count-box"><b>${String(n).padStart(2, "0")}</b><span>${l}</span></div>`;
  });
  grid.innerHTML = v.join("");
}
tick(); setInterval(tick, 1000);

/* ---------- Curtain ---------- */
const curtain = $("#curtain");
$("#openBtn").addEventListener("click", () => {
  curtain.classList.add("open");
  document.body.classList.remove("locked");
  setTimeout(() => curtain.classList.add("gone"), reduce ? 50 : 1700);
});

/* ---------- Nav, parallax, reveal ---------- */
const nav = $(".nav"), heroBg = $("#heroBg");
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("solid", y > 80);
  if (!reduce && y < innerHeight) heroBg.style.transform = `translateY(${y * 0.25}px)`;
}, { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Theme switcher ---------- */
const setTheme = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch (_) {} };
try { setTheme(localStorage.getItem("theme") || "emerald"); } catch (_) {}
document.querySelectorAll(".themes button").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.t)));

/* ---------- Music (off by default) ---------- */
const bgm = $("#bgm"), musicBtn = $("#musicBtn");
bgm.src = CONFIG.music;
musicBtn.addEventListener("click", () => {
  const on = musicBtn.getAttribute("aria-pressed") === "true";
  if (on) bgm.pause(); else bgm.play().catch(() => alert("Add a music file at " + CONFIG.music));
  musicBtn.setAttribute("aria-pressed", String(!on));
});

/* ---------- RSVP ---------- */
$("#rsvpForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  if (CONFIG.formspreeUrl) {
    try {
      const r = await fetch(CONFIG.formspreeUrl, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
    } catch (_) { return alert("Could not send your RSVP. Please try again."); }
  }
  form.hidden = true; $("#thanks").hidden = false;
});
