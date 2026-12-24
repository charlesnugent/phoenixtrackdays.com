// Chapel Hill Area Motorcycle Track Days: data file.
// Same format as the Phoenix data.js. Window: past 6 months + next 12 months. Keep every event on one line.
// Fields: d start (YYYY-MM-DD), e end (optional), t track key, cfg, org, type (day|school|moto), price, url, note
// added / changed: drive the NEW / UPDATED tags (7 days). Omitted for launch events (Dec 24, 2026).
// Left out on purpose: Evolve GT days marked PRIVATE, MotoGladiator races, N2 Aug 13 VIR South (listed as "TBA").
window.UPDATED = "2026-12-24";
window.FEATURED = [];
window.FEATURED_PINNED = [];
window.FESTIVE = [];

window.TRACKS = {
  vir:      { name: "VIR",                        city: "Alton, VA",         lat: 36.567, lon: -79.206, mi: 65,  hr: 1.25, facts: "North 2.25 mi · South 1.65 mi · Full 3.27 mi", map: "https://lapmeta.com/en/track/9", site: "https://virnow.com/", aka: "Virginia International Raceway" },
  ncbike:   { name: "NCBike",                     city: "Garysburg, NC",     lat: 36.486, lon: -77.600, mi: 110, hr: 1.75, facts: "2.0 mi · 11 turns · at NCCAR", site: "https://www.n2td.org/calendar/", aka: "NCCAR" },
  cmp:      { name: "Carolina Motorsports Park",  city: "Kershaw, SC",       lat: 34.488, lon: -80.597, mi: 155, hr: 2.75, facts: "2.28 mi · 14 turns", map: "https://lapmeta.com/en/track/82", site: "https://ridepre.com/events/", aka: "CMP" },
  summit:   { name: "Summit Point",               city: "Summit Point, WV",  lat: 39.235, lon: -77.975, mi: 290, hr: 5.0,  facts: "Main 2.0 mi · Shenandoah 2.2 mi", map: "https://evolvegt.com/tracks/summit/", site: "https://summitpoint-raceway.com/" },
  roebling: { name: "Roebling Road Raceway",      city: "Bloomingdale, GA",  lat: 32.168, lon: -81.322, mi: 330, hr: 5.0,  facts: "2.02 mi · 9 turns", site: "https://precisiontrackday.org/upcoming-track-days/" },
  ratl:     { name: "Road Atlanta",               city: "Braselton, GA",     lat: 34.147, lon: -83.818, mi: 340, hr: 5.25, facts: "2.54 mi · 12 turns", map: "https://lapmeta.com/en/track/14", site: "https://ridepre.com/events/" },
  amp:      { name: "Atlanta Motorsports Park",   city: "Dawsonville, GA",   lat: 34.435, lon: -84.178, mi: 375, hr: 6.0,  facts: "2.0 mi · 16 turns", site: "https://precisiontrackday.org/upcoming-track-days/", aka: "AMP" }
};

const N2 = "https://www.n2td.org/events/";
const PT = "https://precisiontrackday.org/upcoming-track-days/";
const EG = "https://evolvegt.com/event?slug=";
const PR = "https://ridepre.com/event/";
const CS = "https://superbikeschool.com/schedule/";

window.EVENTS = [
  // ---------- PAST 6 MONTHS (from the published 2026 schedules) ----------
  { d: "2026-07-04", e: "2026-07-05", t: "ratl", org: "N2 Track Days", type: "day" },
  { d: "2026-07-04", e: "2026-07-05", t: "vir", cfg: "North", org: "Precision Track Days", type: "day" },
  { d: "2026-07-10", t: "roebling", org: "N2 Track Days", type: "day" },
  { d: "2026-07-10", e: "2026-07-11", t: "vir", cfg: "North", org: "Evolve GT", type: "day" },
  { d: "2026-07-12", t: "vir", org: "Evolve GT", type: "day" },
  { d: "2026-07-13", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day" },
  { d: "2026-07-18", e: "2026-07-19", t: "ncbike", org: "N2 Track Days", type: "day" },
  { d: "2026-07-18", e: "2026-07-19", t: "amp", org: "Precision Track Days", type: "day" },
  { d: "2026-07-20", t: "summit", cfg: "Main", org: "Evolve GT", type: "day" },
  { d: "2026-08-03", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day" },
  { d: "2026-08-15", e: "2026-08-16", t: "roebling", org: "N2 Track Days", type: "day" },
  { d: "2026-08-17", e: "2026-08-18", t: "vir", cfg: "South", org: "California Superbike School", type: "school" },
  { d: "2026-08-22", e: "2026-08-23", t: "cmp", org: "N2 Track Days", type: "day" },
  { d: "2026-08-28", t: "ratl", org: "N2 Track Days", type: "day" },
  { d: "2026-08-31", t: "vir", cfg: "North", org: "PRE", type: "day", price: "$290" },
  { d: "2026-09-14", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day" },
  { d: "2026-09-19", e: "2026-09-20", t: "ncbike", org: "N2 Track Days", type: "day" },
  { d: "2026-09-19", e: "2026-09-20", t: "cmp", org: "PRE", type: "day" },
  { d: "2026-09-28", t: "vir", cfg: "North", org: "PRE", type: "day" },
  { d: "2026-10-05", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day" },
  { d: "2026-10-10", e: "2026-10-11", t: "cmp", org: "N2 Track Days", type: "day" },
  { d: "2026-10-24", e: "2026-10-25", t: "ncbike", org: "N2 Track Days", type: "day" },
  { d: "2026-11-21", e: "2026-11-22", t: "cmp", org: "Precision Track Days", type: "day" },

  // ---------- UPCOMING 12 MONTHS ----------
  { d: "2027-02-11", t: "roebling", org: "AHRMA", type: "day", note: "Track day before the AHRMA race weekend, open to members of all organizations", url: "https://www.ahrma.org/schedules-results/" },
  { d: "2027-02-27", e: "2027-02-28", t: "cmp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "carolina-motorsports-park-track-day-feb-21-22nd-2026-2/" },
  { d: "2027-03-06", e: "2027-03-07", t: "roebling", org: "N2 Track Days", type: "day", price: "$205 member", url: N2 + "roebling-road-raceway-13/" },
  { d: "2027-03-20", e: "2027-03-21", t: "amp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "atlanta-motorsports-park-track-day-2-days-mar-20-21st-2027/" },
  { d: "2027-03-25", t: "ratl", org: "Precision Track Days", type: "day", price: "$249", url: PT + "michelin-raceway-road-atlanta-mar-25-2027/" },
  { d: "2027-03-26", t: "ratl", org: "PRE", type: "day", price: "$320", url: PR + "michelin-raceway-road-atlanta-12/" },
  { d: "2027-03-27", t: "ratl", org: "PRE", type: "day", price: "$320", url: PR + "michelin-raceway-road-atlanta-13/" },
  { d: "2027-03-29", t: "vir", cfg: "North", org: "N2 Track Days", type: "day", url: N2 + "virginia-international-raceway/" },
  { d: "2027-04-03", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-4-3-27" },
  { d: "2027-04-03", t: "cmp", org: "PRE", type: "day", price: "$80 to $250", url: PR + "carolina-motorsports-park-74/" },
  { d: "2027-04-04", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-4-4-27" },
  { d: "2027-04-04", t: "cmp", org: "PRE", type: "day", price: "$80 to $250", url: PR + "carolina-motorsports-park-75/" },
  { d: "2027-04-10", e: "2027-04-11", t: "ncbike", org: "N2 Track Days", type: "day", price: "$210 member", url: N2 + "ncbike-9/" },
  { d: "2027-04-17", e: "2027-04-18", t: "amp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "atlanta-motorsports-park-track-day-2-days-apr-17-18th-2027-2/" },
  { d: "2027-04-18", t: "summit", cfg: "Shenandoah", org: "Evolve GT", type: "day", price: "From $200", url: EG + "SPC-SHENANDOAH-4-18-27" },
  { d: "2027-04-19", t: "vir", cfg: "North", org: "PRE", type: "day", price: "$270", url: PR + "vir-north-63/" },
  { d: "2027-04-19", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-4-19-27" },
  { d: "2027-04-26", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-copy/" },
  { d: "2027-05-01", e: "2027-05-02", t: "roebling", org: "Precision Track Days", type: "day", price: "$225/day, $449 weekend", url: PT + "roebling-road-raceway-track-weekend-may-1-2nd-2027/" },
  { d: "2027-05-03", t: "vir", cfg: "South", org: "N2 Track Days", type: "day", price: "$280 member", url: N2 + "virginia-international-raceway-south-course/" },
  { d: "2027-05-03", t: "vir", cfg: "North", org: "California Superbike School", type: "school", note: "Single day", url: CS },
  { d: "2027-05-04", t: "vir", cfg: "North", org: "California Superbike School", type: "school", note: "Single day", url: CS },
  { d: "2027-05-05", e: "2027-05-06", t: "vir", cfg: "North", org: "California Superbike School", type: "school", note: "Two day camp", url: CS },
  { d: "2027-05-07", e: "2027-05-08", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", price: "$310 member", url: N2 + "summit-point-motorsports-park-main-2/" },
  { d: "2027-05-08", e: "2027-05-09", t: "cmp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "carolina-motorsports-park-track-day-may-8-9th-2026/" },
  { d: "2027-05-15", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", note: "MotoGladiator races run the same weekend", url: EG + "NCBIKE-5-15-27" },
  { d: "2027-05-16", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", note: "MotoGladiator races run the same weekend", url: EG + "NCBIKE-5-16-27" },
  { d: "2027-05-22", e: "2027-05-23", t: "ncbike", org: "N2 Track Days", type: "day", url: N2 + "ncbike-16/" },
  { d: "2027-05-22", t: "cmp", org: "PRE", type: "day", price: "$80 to $250", url: PR + "carolina-motorsports-park-76/" },
  { d: "2027-05-22", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-5-22-27" },
  { d: "2027-05-23", t: "cmp", org: "PRE", type: "day", price: "$80 to $250", url: PR + "carolina-motorsports-park-77/" },
  { d: "2027-05-23", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-5-23-27" },
  { d: "2027-05-24", t: "vir", cfg: "North", org: "PRE", type: "day", price: "$270", url: PR + "vir-north-64/" },
  { d: "2027-05-24", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-4/" },
  { d: "2027-06-05", t: "cmp", org: "Evolve GT", type: "day", price: "From $235", note: "MotoGladiator races run the same weekend", url: EG + "CMP-6-5-27" },
  { d: "2027-06-05", e: "2027-06-06", t: "amp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "atlanta-motorsports-park-track-day-2-days-june-5-6th-2027/" },
  { d: "2027-06-06", t: "cmp", org: "Evolve GT", type: "day", price: "From $235", note: "MotoGladiator races run the same weekend", url: EG + "CMP-6-6-27" },
  { d: "2027-06-12", e: "2027-06-13", t: "cmp", org: "N2 Track Days", type: "day", url: N2 + "carolina-motorsports-park-8/" },
  { d: "2027-06-14", t: "vir", cfg: "North", org: "N2 Track Days", type: "day", url: N2 + "virginia-international-raceway-north-course-copy/" },
  { d: "2027-06-18", t: "vir", cfg: "Full", org: "PRE", type: "day", price: "$335", url: PR + "vir-full-course-7/" },
  { d: "2027-06-19", t: "vir", cfg: "North", org: "PRE", type: "day", price: "$310", url: PR + "vir-north-course-24/" },
  { d: "2027-06-19", t: "summit", cfg: "Shenandoah", org: "Evolve GT", type: "day", price: "From $200", note: "MotoGladiator races run the same weekend", url: EG + "SPC-SHENANDOAH-6-19-27" },
  { d: "2027-06-20", t: "summit", cfg: "Shenandoah", org: "Evolve GT", type: "day", price: "From $200", note: "MotoGladiator races run the same weekend", url: EG + "SPC-SHENANDOAH-6-20-27" },
  { d: "2027-06-21", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-6-21-27-M" },
  { d: "2027-06-26", e: "2027-06-27", t: "ncbike", org: "N2 Track Days", type: "day", url: N2 + "ncbike-10/" },
  { d: "2027-07-02", t: "vir", cfg: "Full", org: "Precision Track Days", type: "day", price: "$299", url: PT + "virginia-international-raceway-track-days-vir-full-jul-2nd-2027/" },
  { d: "2027-07-03", e: "2027-07-04", t: "vir", cfg: "North", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "virginia-international-raceway-track-days-vir-north-jul-3-4th-2026/" },
  { d: "2027-07-03", e: "2027-07-04", t: "ratl", org: "N2 Track Days", type: "day", url: N2 + "road-atlanta-8/" },
  { d: "2027-07-05", e: "2027-07-06", t: "ratl", org: "Precision Track Days", type: "day", price: "$249/day, $499 both days", url: PT + "michelin-raceway-road-atlanta-jul-5-6th-2027/" },
  { d: "2027-07-09", t: "roebling", org: "N2 Track Days", type: "day", url: N2 + "roebling-road-raceway-9/" },
  { d: "2027-07-12", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-9/" },
  { d: "2027-07-17", e: "2027-07-18", t: "ncbike", org: "N2 Track Days", type: "day", url: N2 + "ncbike-11/" },
  { d: "2027-07-17", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-7-17-27" },
  { d: "2027-07-18", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-7-18-27" },
  { d: "2027-07-18", t: "summit", cfg: "Shenandoah", org: "Evolve GT", type: "day", price: "From $200", note: "MotoGladiator races run the same day", url: EG + "SPC-SHENANDOAH-7-18-27" },
  { d: "2027-07-19", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-7-19-27-M" },
  { d: "2027-07-23", e: "2027-07-25", t: "cmp", org: "Precision Track Days", type: "day", price: "$249/day, $749 all 3", url: PT + "carolina-motorsports-park-track-day-july-23-24-25th-2027/" },
  { d: "2027-08-02", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-10/" },
  { d: "2027-08-06", t: "vir", cfg: "North", org: "N2 Track Days", type: "day", url: N2 + "virginia-international-raceway-north-course-copy-2/" },
  { d: "2027-08-07", e: "2027-08-08", t: "roebling", org: "Precision Track Days", type: "day", price: "$225/day, $449 weekend", url: PT + "roebling-road-raceway-track-weekend-aug-7-8th-2027/" },
  { d: "2027-08-14", e: "2027-08-15", t: "vir", cfg: "South", org: "N2 Track Days", type: "day", url: N2 + "virginia-international-raceway-south-course-2/" },
  { d: "2027-08-14", e: "2027-08-15", t: "roebling", org: "N2 Track Days", type: "day", url: N2 + "roebling-road-raceway-10/" },
  { d: "2027-08-16", e: "2027-08-17", t: "vir", cfg: "South", org: "California Superbike School", type: "school", note: "Two day camp", url: CS },
  { d: "2027-08-21", e: "2027-08-22", t: "cmp", org: "N2 Track Days", type: "day", price: "$210 member", url: N2 + "carolina-motorsports-park-9/" },
  { d: "2027-08-27", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-8-27-27" },
  { d: "2027-08-28", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-8-28-27" },
  { d: "2027-08-29", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-8-29-27" },
  { d: "2027-09-03", t: "ratl", org: "N2 Track Days", type: "day", url: N2 + "road-atlanta-9/" },
  { d: "2027-09-04", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-9-4-27" },
  { d: "2027-09-04", e: "2027-09-06", t: "cmp", org: "Precision Track Days", type: "day", price: "$249/day, $749 all 3", note: "Labor Day weekend", url: PT + "carolina-motorsports-park-track-day-sept-4-5-6th-2027/" },
  { d: "2027-09-05", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-9-5-27" },
  { d: "2027-09-13", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-11/" },
  { d: "2027-09-18", e: "2027-09-19", t: "ncbike", org: "N2 Track Days", type: "day", url: N2 + "ncbike-12/" },
  { d: "2027-10-02", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", note: "MotoGladiator races run the same weekend", url: EG + "NCBIKE-10-2-27" },
  { d: "2027-10-03", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", note: "MotoGladiator races run the same weekend", url: EG + "NCBIKE-10-3-27" },
  { d: "2027-10-04", t: "summit", cfg: "Main", org: "N2 Track Days", type: "day", url: N2 + "summit-point-motorsports-park-main-12/" },
  { d: "2027-10-10", t: "summit", cfg: "Shenandoah", org: "Evolve GT", type: "day", price: "From $200", url: EG + "SPC-SHENANDOAH-10-10-27" },
  { d: "2027-10-11", t: "summit", cfg: "Main", org: "Evolve GT", type: "day", price: "From $250", url: EG + "SPC-MAIN-10-11-27-M" },
  { d: "2027-10-16", e: "2027-10-17", t: "cmp", org: "N2 Track Days", type: "day", url: N2 + "carolina-motorsports-park-10/" },
  { d: "2027-10-16", e: "2027-10-17", t: "roebling", org: "Precision Track Days", type: "day", price: "$225/day, $449 weekend", url: PT + "roebling-road-raceway-track-weekend-oct-16-17th-2027/" },
  { d: "2027-10-23", e: "2027-10-24", t: "ncbike", org: "N2 Track Days", type: "day", url: N2 + "ncbike-13/" },
  { d: "2027-10-30", e: "2027-10-31", t: "amp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "atlanta-motorsports-park-track-day-2-days-oct-23-24th-2027/" },
  { d: "2027-11-01", t: "vir", cfg: "North", org: "N2 Track Days", type: "day", url: N2 + "virginia-international-raceway-north-course/" },
  { d: "2027-11-06", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-11-6-27" },
  { d: "2027-11-07", t: "ncbike", org: "Evolve GT", type: "day", price: "From $195", url: EG + "NCBIKE-11-7-27" },
  { d: "2027-11-13", e: "2027-11-14", t: "roebling", org: "Precision Track Days", type: "day", price: "$225/day, $440 weekend", url: PT + "roebling-road-raceway-track-weekend-nov-13-14th-2027/" },
  { d: "2027-11-20", e: "2027-11-21", t: "cmp", org: "Precision Track Days", type: "day", price: "$249/day, $499 weekend", url: PT + "carolina-motorsports-park-track-day-nov-20-21st-2027/" }
];

window.BIKE_RULES = {};
window.LEVELS = {
  "N2 Track Days": "All levels · 3 groups",
  "Precision Track Days": "All levels · 4 groups",
  "Evolve GT": "All levels · 4 groups",
  "PRE": "All levels · 3 groups",
  "California Superbike School": "School · coaching"
};
window.ORGS = [];

// Organizers section facts, from each organizer's own pages. null shows as "Not posted".
window.ORG_FACTS_CHECKED = "2026-12-24";
window.ORG_FACTS = [
  { n: "N2 Track Days", u: "https://www.n2td.org/calendar/", w: "VIR · NCBike · CMP · Summit Point · Roebling · Road Atlanta", t: "day",
    f: "Sessions, about 20 min each", g: "Novice, Intermediate, Advanced",
    c: "Classroom and small groups for Novice. Free Intro program: classroom plus two 20 min sessions, usually 5 riders a day",
    p: "Member prices $205 to $310 on the dates we checked", x: "Refund less $5 if 30+ days out. 15 to 30 days: account credit. Under 15 days: sell or transfer your spot" },
  { n: "Precision Track Days", u: "https://precisiontrackday.org/upcoming-track-days/", w: "CMP · VIR · Roebling · Road Atlanta · AMP", t: "day",
    f: "Sessions, 15 to 20 min, 6 to 8 a day", g: "4 groups: A (expert), B, C, D (new riders)",
    c: "Free group coaching. All day 1 on 1 coach costs extra. Bike rentals offered",
    p: "$225 to $299 a day, weekends $440 to $499", x: "Refund less card fee if 30+ days out. 16 to 29 days: credit. 8 to 15 days: move it for a fee. 7 days or less: nothing for non members" },
  { n: "Evolve GT", u: "https://evolvegt.com/events/", w: "NCBike · CMP · Summit Point", t: "day",
    f: "Sessions, 20 min rotations", g: "E1 (Novice), E2, E3, E4 (Pro)",
    c: "GT1 class is mandatory for first timers. First E1 and E2 rotation is coach led. Limited suit, boot and glove rentals, reserve 10+ days ahead",
    p: "From $195 to $250", x: "No cash refunds. Store credit up to the day of the event, depending on membership" },
  { n: "PRE (Performance Riding Experience)", u: "https://ridepre.com/events/", w: "VIR · CMP · Road Atlanta", t: "day",
    f: "Sessions, about 20 min, 7 AM to 5:30 PM", g: "Novice, Intermediate, Advanced",
    c: "New accounts start in Novice. Riders should already be proficient on the street",
    p: "$250 to $335. Book more than 10 days ahead to save $30 a day", x: "Refund less $10 up to 11 days out. Nothing after that" },
  { n: "California Superbike School", u: "https://superbikeschool.com/schedule/", w: "VIR", t: "school",
    f: "One day schools and two day camps", g: "Levels 1 to 4 in order. Everyone starts at Level 1",
    c: "Not for brand new riders. BMW S1000RR rental",
    p: "One day from $675 own bike, $875 on theirs. Camps from $2,895", x: "Full refund less 3% if 15+ days out. 8 to 14 days: lose deposit. 7 days or less: lose all" },
  { n: "AHRMA", u: "https://www.ahrma.org/schedules-results/", w: "Roebling", t: "day",
    f: "One track day before the February race weekend", g: null, c: null, p: null, x: null }
];
