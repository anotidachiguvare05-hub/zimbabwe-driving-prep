const ADMIN_PIN = "263784";

const BASE_CODES = {
  "ZIM3-1001": { l: "$3 Pass (30 Days)", d: 30 },
  "ZIM3-2026": { l: "$3 Pass (30 Days)", d: 30 },
  "VID3-PASS": { l: "$3 Pass (30 Days)", d: 30 },
  "ZIM5-LIFE": { l: "$5 Lifetime Pass", d: 36500 },
  "ZIM5-9999": { l: "$5 Lifetime Pass", d: 36500 },
  "ANOTIDA5": { l: "$5 Lifetime Pass", d: 36500 }
};

const CLASSES = [
  {
    id: "class-a",
    name: "Class A: Warning",
    heading: "Class A — Danger Warning Signs (Red Triangles)",
    notes: [
      "Red-bordered triangular signs warn drivers of upcoming junctions, curves, crossings, or hazards ahead.",
      "Reduce speed early, check mirrors, and prepare to yield or stop safely.",
      "At an uncontrolled crossroad or T-junction, yield to traffic approaching from your right."
    ],
    signs: [
      { t: "CROSSROAD / INTERSECTION AHEAD", d: "Yield to traffic approaching from your right unless controlled by signs.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><rect x="46" y="38" width="8" height="34" fill="#0f172a"/><rect x="33" y="51" width="34" height="8" fill="#0f172a"/></svg>` },
      { t: "T-JUNCTION AHEAD", d: "The road ends ahead at a T-junction; slow down and give way to cross traffic.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><rect x="33" y="42" width="34" height="8" fill="#0f172a"/><rect x="46" y="46" width="8" height="28" fill="#0f172a"/></svg>` },
      { t: "ROUNDABOUT AHEAD", d: "Slow down and give way to vehicles already circulating from your right.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><circle cx="50" cy="58" r="14" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="16,6"/></svg>` },
      { t: "TWO-WAY TRAFFIC AHEAD", d: "Single carriageway ahead carries oncoming traffic in both directions.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><polygon points="40,38 33,48 37,48 37,72 43,72 43,48 47,48" fill="#0f172a"/><polygon points="60,72 53,62 57,62 57,38 63,38 63,62 67,62" fill="#0f172a"/></svg>` },
      { t: "PEDESTRIAN CROSSING AHEAD", d: "Watch for pedestrians crossing ahead and be ready to stop.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><circle cx="50" cy="40" r="5" fill="#0f172a"/><line x1="50" y1="46" x2="50" y2="62" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="62" x2="42" y2="75" stroke="#0f172a" stroke-width="4"/><line x1="50" y1="62" x2="58" y2="75" stroke="#0f172a" stroke-width="4"/></svg>` }
    ]
  },
  {
    id: "class-b",
    name: "Class B: Regulatory",
    heading: "Class B — Regulatory, Command & Prohibition Signs",
    notes: [
      "Regulatory signs enforce strict traffic laws—disobeying any Class B sign is an automatic VID test failure.",
      "STOP (R1): Bring all wheels to a full halt behind the stop line before proceeding.",
      "GIVE WAY (R2): Slow down and yield right-of-way to all traffic on the priority road.",
      "Blue circular Command signs indicate compulsory actions (e.g., Keep Left, Buses Only)."
    ],
    signs: [
      { t: "STOP SIGN (R1)", d: "Come to a complete halt behind the white stop line before moving.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#dc2626" stroke="#fff" stroke-width="4"/><text x="50" y="58" font-size="22" font-weight="bold" fill="#fff" text-anchor="middle">STOP</text></svg>` },
      { t: "GIVE WAY / YIELD (R2)", d: "Slow down and give right-of-way to traffic on the main road.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="10,15 90,15 50,88" fill="#fff" stroke="#dc2626" stroke-width="10"/></svg>` },
      { t: "NO ENTRY", d: "No vehicles are permitted to enter beyond this sign.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#dc2626"/><rect x="20" y="42" width="60" height="16" fill="#fff"/></svg>` },
      { t: "NO RIGHT TURN", d: "Turning to the right at this intersection is strictly prohibited.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#dc2626" stroke-width="9"/><path d="M40 70 V45 H62" fill="none" stroke="#0f172a" stroke-width="7"/><polygon points="60,36 74,45 60,54" fill="#0f172a"/><line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="8"/></svg>` },
      { t: "SPEED LIMIT 60 km/h", d: "Maximum legal speed in Zimbabwe urban areas unless posted otherwise.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#dc2626" stroke-width="10"/><text x="50" y="60" font-size="30" font-weight="bold" fill="#0f172a" text-anchor="middle">60</text></svg>` },
      { t: "KEEP LEFT ONLY (COMMAND)", d: "Compulsory instruction to keep to the left of an island or obstruction.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#2563eb"/><polygon points="28,50 56,32 56,44 74,44 74,56 56,56 56,68" fill="#fff"/></svg>` }
    ]
  },
  {
    id: "class-c",
    name: "Class C: Informative",
    heading: "Class C — Informative & Route Guidance Signs",
    notes: [
      "Rectangular blue, green, or brown signs provide route directions, one-way flow, hospital/police notices, and tourism landmarks.",
      "Select the correct lane early before junctions so you never cross solid white lane lines."
    ],
    signs: [
      { t: "ONE-WAY ROADWAY", d: "Traffic may travel only in the single direction shown by the arrow.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="14" y="24" width="72" height="52" rx="8" fill="#1d4ed8"/><polygon points="26,50 60,50 60,38 78,50 60,62 60,50" fill="#fff"/></svg>` },
      { t: "HOSPITAL / FIRST AID", d: "Indicates a hospital or medical emergency station ahead; avoid unnecessary hooting.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="14" y="18" width="72" height="64" rx="8" fill="#1d4ed8"/><text x="50" y="64" font-size="42" font-weight="bold" fill="#fff" text-anchor="middle">H</text></svg>` },
      { t: "FREEWAY / ROUTE DIRECTION", d: "Shows destination route numbers and lane direction ahead.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="22" width="80" height="56" rx="6" fill="#15803d"/><text x="50" y="48" font-size="14" font-weight="bold" fill="#fff" text-anchor="middle">R2 HARARE</text><polygon points="30,62 65,62 65,56 76,64 65,72 65,66 30,66" fill="#fff"/></svg>` }
    ]
  },
  {
    id: "class-d",
    name: "Class D: Robots & Rail",
    heading: "Class D — Traffic Light Signals (Robots) & Level Crossings",
    notes: [
      "Robot sequence in Zimbabwe: Red (Stop) -> Green (Proceed if clear) -> Amber (Prepare to stop) -> Red.",
      "Flashing Amber Robot: Proceed with caution and apply uncontrolled intersection right-of-way rules.",
      "Robot with Green Filter Arrow: You may turn in the direction of the green arrow even when the main red light is on, provided you yield to pedestrians and cross traffic.",
      "Railway Level Crossing: Stop at least 5 meters before the nearest rail when red lights flash or a train approaches."
    ],
    signs: [
      { t: "ROBOT TRAFFIC SIGNAL", d: "Red = Stop behind line; Amber = Stop unless unsafe; Green = Proceed if clear.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="34" y="10" width="32" height="80" rx="8" fill="#0f172a"/><circle cx="50" cy="27" r="8" fill="#ef4444"/><circle cx="50" cy="50" r="8" fill="#f59e0b"/><circle cx="50" cy="73" r="8" fill="#22c55e"/></svg>` },
      { t: "ROBOT WITH GREEN FILTER ARROW", d: "Proceed only in the direction of the green arrow after yielding to pedestrians.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="24" y="10" width="52" height="80" rx="8" fill="#0f172a"/><circle cx="40" cy="27" r="7" fill="#ef4444"/><circle cx="40" cy="50" r="7" fill="#475569"/><circle cx="40" cy="73" r="7" fill="#475569"/><polygon points="55,73 67,65 67,70 73,70 73,76 67,76 67,81" fill="#22c55e"/></svg>` },
      { t: "RAILWAY LEVEL CROSSING", d: "Stop at least 5 meters from the rail track when red lights flash.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="10"/><line x1="80" y1="20" x2="20" y2="80" stroke="#dc2626" stroke-width="10"/><circle cx="35" cy="78" r="7" fill="#ef4444"/><circle cx="65" cy="78" r="7" fill="#ef4444"/></svg>` }
    ]
  },
  {
    id: "class-e",
    name: "Class E: Markings & Hand Signals",
    heading: "Class E — Carriageway Markings & Police Hand Signals",
    notes: [
      "Continuous Solid White Center Line: Strictly prohibits overtaking or crossing onto the opposite lane.",
      "Broken White Center Line: Overtaking is permitted only when the road ahead is clear and safe.",
      "Yellow Painted Curb Line: Prohibits parking or waiting along that edge of the road.",
      "Police Hand Signals: A traffic officer's hand signals legally override both robot lights and road signs."
    ],
    signs: [
      { t: "CONTINUOUS SOLID WHITE LINE", d: "Never cross or overtake across a solid continuous white center line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="50" y1="12" x2="50" y2="88" stroke="#fff" stroke-width="6"/></svg>` },
      { t: "BROKEN WHITE CENTER LINE", d: "Divides opposing lanes; you may overtake when the road ahead is clear.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="50" y1="14" x2="50" y2="86" stroke="#fff" stroke-width="6" stroke-dasharray="12,10"/></svg>` },
      { t: "YELLOW NO-PARKING EDGE LINE", d: "Parking and waiting are prohibited along a continuous yellow edge line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="28" y1="12" x2="28" y2="88" stroke="#facc15" stroke-width="6"/></svg>` },
      { t: "POLICE STOP HAND SIGNAL", d: "Raised arm with open palm facing you means STOP immediately behind the line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#1e293b"/><circle cx="50" cy="30" r="9" fill="#7c4d25"/><rect x="38" y="42" width="24" height="32" rx="6" fill="#84cc16"/><path d="M38 46 L22 28" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="26" r="5" fill="#fff"/></svg>` }
    ]
  }
];

const VID_HOT_QUESTIONS = [
  { q: "At an uncontrolled intersection in Zimbabwe, which vehicle has the right of way?", o: ["Traffic approaching from your right", "Traffic approaching from your left", "The fastest vehicle", "The heaviest vehicle"], a: 0, t: "Always yield to traffic approaching from your right at uncontrolled intersections." },
  { q: "What is the general urban speed limit in Zimbabwe unless otherwise posted?", o: ["50 km/h", "60 km/h", "80 km/h", "100 km/h"], a: 1, t: "The standard urban speed limit in Zimbabwe is 60 km/h." },
  { q: "What is the general maximum speed limit on wide tarred highways outside urban areas in Zimbabwe?", o: ["80 km/h", "100 km/h", "120 km/h", "60 km/h"], a: 2, t: "Light motor vehicles may travel up to 120 km/h on wide tarred roads unless posted otherwise." },
  { q: "If a traffic officer's hand signal conflicts with a green robot light, what must you obey?", o: ["The green robot light", "The traffic officer's hand signal", "Neither", "Hoot and proceed"], a: 1, t: "Traffic officer signals legally override traffic lights and road signs." },
  { q: "When a traffic officer raises one arm with the palm facing toward you, what must you do?", o: ["Proceed slowly", "Stop before the intersection", "Turn left only", "Flash headlights"], a: 1, t: "A raised hand with open palm facing oncoming traffic is a mandatory STOP signal." },
  { q: "When entering a roundabout in Zimbabwe, to whom must you give way?", o: ["Traffic entering from your left", "Traffic already circulating from your right", "Only heavy lorries", "No one"], a: 1, t: "Give way to vehicles already inside the roundabout coming from your right." },
  { q: "What does a continuous solid white line along the center of the road prohibit?", o: ["Driving under 40 km/h", "Overtaking or crossing the line", "Using headlights", "Driving in the left lane"], a: 1, t: "Never cross or overtake across a continuous solid white center line." },
  { q: "At a robot showing a red light together with a green right-filter arrow, what may you do?", o: ["Go straight ahead", "Turn right after yielding to pedestrians and cross traffic", "Make a U-turn", "Stop until main green"], a: 1, t: "A green filter arrow allows movement in the arrow's direction after yielding to pedestrians." },
  { q: "What does a flashing amber traffic light indicate?", o: ["Stop and switch off engine", "Proceed with caution and observe right-of-way rules", "Accelerate before red", "Road closed"], a: 1, t: "Flashing amber means proceed carefully while yielding to traffic on your right." },
  { q: "At what minimum distance from a railway level crossing must you stop when red lights flash?", o: ["At least 5 meters", "1 meter", "15 meters", "30 meters"], a: 0, t: "Stop at least 5 meters before the nearest rail track when warning lights flash." },
  { q: "At what distance before meeting an oncoming vehicle at night should you dip bright headlights?", o: ["At least 150 meters", "20 meters", "500 meters", "Only inside towns"], a: 0, t: "Dip headlights around 150 meters ahead so oncoming drivers are not dazzled." },
  { q: "How close to a fire hydrant is parking strictly prohibited?", o: ["Within 1.5 meters", "Within 5 meters", "Within 10 meters", "Within 12 meters"], a: 0, t: "Do not park within 1.5 meters on either side of a fire hydrant." },
  { q: "How far on the approach side of a pedestrian crossing is parking prohibited?", o: ["Within 3 meters", "Within 9 meters", "Within 1 meter", "Within 25 meters"], a: 1, t: "Parking within 9 meters of a pedestrian crossing blocks visibility and is illegal." },
  { q: "How close to a road corner or intersection is parking prohibited?", o: ["Within 7.5 meters", "Within 1 meter", "Within 20 meters", "Within 2 meters"], a: 0, t: "Do not park within 7.5 meters of a corner or intersection." },
  { q: "On a dual carriageway in Zimbabwe, which lane must you normally keep to?", o: ["Right-hand lane", "Left-hand lane", "Center line", "Emergency shoulder"], a: 1, t: "Zimbabwe drives on the left—keep left unless overtaking or preparing to turn right." },
  { q: "What is the maximum permitted length of a tow rope or chain between two vehicles?", o: ["3.5 meters", "7 meters", "10 meters", "1.2 meters"], a: 0, t: "A tow rope or chain must not exceed 3.5 meters and must display a warning flag." },
  { q: "Where must red reflective warning triangles be placed if your vehicle breaks down outside a town?", o: ["At least 45 meters from the vehicle", "2 meters behind the bumper", "On the roof", "Inside the rear window"], a: 0, t: "Place warning triangles at least 45 meters away to warn approaching traffic early." },
  { q: "When may you overtake another vehicle on its left side?", o: ["Whenever traffic is slow", "When the driver ahead has signaled and positioned to turn right, and it is safe", "On blind hills", "Inside roundabouts"], a: 1, t: "Passing on the left is only permitted when the vehicle ahead is turning right." },
  { q: "How does wet weather affect your vehicle's braking distance?", o: ["No effect", "At least doubles stopping distance", "Reduces stopping distance", "Only affects trucks"], a: 1, t: "Wet asphalt reduces tire traction and at least doubles stopping distance." },
  { q: "What does a yellow painted curb line along the edge of the road mean?", o: ["Free parking zone", "No parking or waiting", "Bus lane only", "Loading bay"], a: 1, t: "Continuous yellow edge lines prohibit parking and waiting." },
  { q: "What score out of 25 is required to pass the Zimbabwe VID oral/provisional test?", o: ["18 / 25", "20 / 25", "22 / 25", "15 / 25"], a: 2, t: "You must score at least 22 out of 25 (88%) to pass the VID provisional test." },
  { q: "What is the minimum legal age to apply for a Class 4 or Class 3 learner's license in Zimbabwe?", o: ["16 years", "17 years", "18 years", "21 years"], a: 0, t: "Applicants aged 16 and above may take the Class 3 or Class 4 provisional test." },
  { q: "When driving with a learner's license in Zimbabwe, what must be displayed on the vehicle?", o: ["Red 'L' plates on front and rear", "Green 'P' plate only", "Hazard lights flashing", "No sign needed"], a: 0, t: "A learner driver must display red 'L' plates on a white background front and rear." },
  { q: "What is the proper sequence of actions before turning or changing lanes?", o: ["Signal – Brake – Mirror", "Mirror – Signal – Maneuver", "Horn – Turn – Mirror", "Accelerate – Signal – Brake"], a: 1, t: "Check mirrors and blind spots first, signal clearly, then maneuver safely." },
  { q: "What is the safe minimum following distance rule on dry roads?", o: ["1-second rule", "2-second rule", "Half a meter", "10-second rule"], a: 1, t: "Use the 2-second rule in dry weather and double it in wet conditions." }
];

const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

let st = {
  name: getS("vid_n", ""),
  pro: getS("vid_p", null),
  sc: getS("vid_s", {}),
  extraCodes: getS("vid_xc", {}),
  extraNotes: getS("vid_xn", []),
  videos: getS("vid_vids", [])
};

let activeClass = CLASSES[0].id;
let secretTaps = 0;
let qz = { num: 1, list: [], idx: 0, score: 0, done: false, sec: 600, endTime: 0, timer: null };

const isPro = () => Boolean(st.pro && st.pro.exp && Date.now() < st.pro.exp);

function refresh() {
  document.getElementById("d-name").innerText = st.name || "Learner Driver";
  document.getElementById("name-in").value = st.name || "";
  const b = document.getElementById("d-plan"), l = document.getElementById("tests-lbl");
  if (isPro()) {
    b.innerText = st.pro.l;
    b.className = "badge pro";
    l.innerText = "All 50 Tests Unlocked • Tests 6–15 High-Probability VID Papers";
  } else {
    b.innerText = "Free Plan (Tests 1–3)";
    b.className = "badge";
    l.innerText = "Tests 1–3 Free • Tests 6–15 High-Probability VID Papers";
  }
  renderTabs();
  renderClass();
  renderVideos();
  renderTests();
  renderAdminCodes();
}

function toggleDrawer() {
  document.getElementById("drawer").classList.toggle("open");
  document.getElementById("backdrop").classList.toggle("hidden");
}

function saveName() {
  const v = document.getElementById("name-in").value.trim();
  if (!v) return;
  st.name = v;
  setS("vid_n", v);
  refresh();
  alert("Saved: " + v);
}

function tapAdminSecret() {
  secretTaps++;
  if (secretTaps >= 5) {
    const p = document.getElementById("admin-panel");
    if (p) p.classList.remove("hidden");
    secretTaps = 0;
  }
}

function unlockAdmin() {
  const pin = document.getElementById("admin-pin-in").value.trim();
  if (pin !== ADMIN_PIN) { alert("Incorrect Admin PIN."); return; }
  document.getElementById("admin-pin-box").classList.add("hidden");
  document.getElementById("admin-controls").classList.remove("hidden");
  renderAdminCodes();
}

function genCode() {
  const tier = document.getElementById("gen-tier").value;
  const rand = Math.floor(1000 + Math.random() * 9000);
  const code = tier === "5" ? `ZIM5-${rand}` : `ZIM3-${rand}`;
  const info = tier === "5" ? { l: "$5 Lifetime Pass", d: 36500 } : { l: "$3 Pass (30 Days)", d: 30 };
  st.extraCodes[code] = info;
  setS("vid_xc", st.extraCodes);
  document.getElementById("gen-code-out").innerHTML = `New Code: <strong>${code}</strong> (${info.l})`;
  renderAdminCodes();
}

function renderAdminCodes() {
  const box = document.getElementById("admin-codes-list");
  if (!box) return;
  const keys = Object.keys(st.extraCodes);
  box.innerHTML = keys.length ? "Generated: " + keys.map(k => `<strong>${k}</strong>`).join(", ") : "";
}

function addAdminNote() {
  const title = document.getElementById("note-title-in").value.trim();
  const body = document.getElementById("note-body-in").value.trim();
  if (!title || !body) return;
  st.extraNotes.unshift({ title, body });
  setS("vid_xn", st.extraNotes);
  document.getElementById("note-title-in").value = "";
  document.getElementById("note-body-in").value = "";
  renderClass();
  alert("Highway Code note published!");
}

function parseYouTubeEmbed(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : "";
}

function addAdminVideo() {
  const title = document.getElementById("vid-title-in").value.trim();
  const url = document.getElementById("vid-url-in").value.trim();
  const embed = parseYouTubeEmbed(url);
  if (!title || !embed) { alert("Enter a valid title and YouTube link."); return; }
  st.videos.unshift({ title, embed });
  setS("vid_vids", st.videos);
  document.getElementById("vid-title-in").value = "";
  document.getElementById("vid-url-in").value = "";
  renderVideos();
  alert("Video lesson published!");
}

function renderVideos() {
  const sec = document.getElementById("videos-sec");
  const grid = document.getElementById("vid-grid");
  if (!sec || !grid) return;
  if (!st.videos.length) { sec.classList.add("hidden"); return; }
  sec.classList.remove("hidden");
  grid.innerHTML = st.videos.map(v => `<div class="vid-card"><strong>${v.title}</strong><iframe src="${v.embed}" allowfullscreen></iframe></div>`).join("");
}

function openUnlock() { document.getElementById("unlock-modal").classList.remove("hidden"); }
function closeUnlock() { document.getElementById("unlock-modal").classList.add("hidden"); }

function activateCode(e) {
  e.preventDefault();
  const c = document.getElementById("code-in").value.trim().toUpperCase();
  const allCodes = { ...BASE_CODES, ...st.extraCodes };
  const p = allCodes[c];
  if (!p) { alert("Invalid code. WhatsApp Anotida (+263784476973) for a $3 or $5 Lifetime code."); return; }
  st.pro = { l: p.l, exp: Date.now() + p.d * 864e5 };
  setS("vid_p", st.pro);
  document.getElementById("code-in").value = "";
  closeUnlock();
  refresh();
  alert("Activated: " + p.l);
}

function renderTabs() {
  const bar = document.getElementById("class-tabs");
  if (!bar) return;
  bar.innerHTML = "";
  CLASSES.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab" + (c.id === activeClass ? " active" : "");
    b.innerText = c.name;
    b.onclick = () => { activeClass = c.id; renderTabs(); renderClass(); };
    bar.appendChild(b);
  });
}

function renderClass() {
  const cls = CLASSES.find(c => c.id === activeClass) || CLASSES[0];
  const notesBox = document.getElementById("class-notes");
  if (notesBox) {
    const extraHtml = st.extraNotes.map(n => `<li><strong>${n.title}:</strong> ${n.body}</li>`).join("");
    notesBox.innerHTML = `<h3>📖 ${cls.heading}</h3><ul>${cls.notes.map(n => `<li>${n}</li>`).join("")}${extraHtml}</ul>`;
  }

  const g = document.getElementById("signs-grid"), u = isPro();
  g.innerHTML = "";
  let globalIdx = 0;
  CLASSES.forEach(group => {
    group.signs.forEach(x => {
      if (group.id !== cls.id) { globalIdx++; return; }
      const lk = globalIdx >= 3 && !u;
      const el = document.createElement("div");
      el.className = "sign-card" + (lk ? " locked" : "");
      if (lk) {
        el.onclick = openUnlock;
        el.innerHTML = `<div>${x.s}</div><h4>${x.t}</h4><p>Premium Sign</p><div class="lock-cover"><strong>🔒 Locked Sign</strong><span style="font-size:.73rem">Tap to unlock ($3 / $5)</span></div>`;
      } else {
        el.innerHTML = `<div>${x.s}</div><h4>${x.t}</h4><p>${x.d}</p>`;
      }
      g.appendChild(el);
      globalIdx++;
    });
  });
}

function renderTests() {
  const g = document.getElementById("tests-grid"), u = isPro();
  g.innerHTML = "";
  for (let i = 1; i <= 50; i++) {
    const ok = i <= 3 || u, b = st.sc[i], isHot = i >= 6 && i <= 15;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "test-tile";
    el.onclick = () => ok ? startTest(i) : openUnlock();
    let tag = `<span class="tag">FREE</span>`;
    if (i > 3 && u) tag = isHot ? `<span class="tag hot">VID HOT</span>` : `<span class="tag pro">PRO</span>`;
    else if (!ok) tag = isHot ? `<span class="tag lock">🔒 VID HOT</span>` : `<span class="tag lock">🔒</span>`;
    el.innerHTML = `<div class="tile-top"><span>Test #${i}</span>${tag}</div><div class="tile-meta">${b !== undefined ? "Best: " + b + "/25" : "10m • 25 Qs"}</div>`;
    g.appendChild(el);
  }
}

function buildExamList(num) {
  const allSigns = CLASSES.flatMap(c => c.signs);
  const signQs = allSigns.map(x => {
    const others = allSigns.filter(y => y.t !== x.t).map(y => y.d).sort(() => Math.random() - 0.5).slice(0, 3);
    const o = [x.d, ...others].sort(() => Math.random() - 0.5);
    return { q: `Identify this road sign/marking and its rule (${x.t}):`, s: x.s, o, a: o.indexOf(x.d), t: `${x.t}: ${x.d}` };
  });

  if (num >= 6 && num <= 15) {
    const hotSlice = VID_HOT_QUESTIONS.map((_, i) => VID_HOT_QUESTIONS[(i + (num - 6) * 2) % VID_HOT_QUESTIONS.length]).slice(0, 17);
    const signSlice = signQs.map((_, i) => signQs[(i + num) % signQs.length]).slice(0, 8);
    return [...hotSlice, ...signSlice].sort(() => Math.random() - 0.5);
  }

  const pool = [...VID_HOT_QUESTIONS, ...signQs];
  return pool.map((_, i) => pool[(i + num * 3) % pool.length]).sort(() => Math.random() - 0.5).slice(0, 25);
}

function ensureTimerEl() {
  let el = document.getElementById("q-timer");
  if (!el) {
    const badge = document.getElementById("q-test");
    if (badge && badge.parentNode) {
      el = document.createElement("span");
      el.id = "q-timer";
      el.className = "timer-pill";
      badge.parentNode.insertBefore(el, badge.nextSibling);
    }
  }
  return el;
}

function updateTimerUI() {
  const rem = Math.max(0, Math.ceil((qz.endTime - Date.now()) / 1000));
  qz.sec = rem;
  const m = Math.floor(rem / 60);
  const s = rem % 60;
  const el = ensureTimerEl();
  if (el) {
    el.innerText = `⏱ ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("low", rem <= 60);
    el.style.cssText = rem <= 60
      ? "background:#fee2e2;color:#991b1b;padding:3px 9px;border-radius:20px;font-weight:800;font-size:.82rem;margin-left:6px;"
      : "background:#fef3c7;color:#92400e;padding:3px 9px;border-radius:20px;font-weight:800;font-size:.82rem;margin-left:6px;";
  }
  return rem;
}

function startTest(num) {
  if (qz.timer) { clearInterval(qz.timer); qz.timer = null; }
  qz = {
    num,
    list: buildExamList(num),
    idx: 0,
    score: 0,
    done: false,
    sec: 600,
    endTime: Date.now() + 600000,
    timer: null
  };
  ["home-view", "signs-sec", "videos-sec", "tests-sec", "res-view"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  });
  document.getElementById("quiz-view").classList.remove("hidden");

  renderQ();
  updateTimerUI();
  qz.timer = setInterval(() => {
    const rem = updateTimerUI();
    if (rem <= 0) {
      clearInterval(qz.timer);
      qz.timer = null;
      alert("Time's up! Your 10-minute VID exam has been submitted.");
      finishTest();
    }
  }, 250);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQ() {
  const item = qz.list[qz.idx];
  qz.done = false;
  document.getElementById("q-test").innerText = (qz.num >= 6 && qz.num <= 15) ? `Test #${qz.num} (VID HOT)` : `Test #${qz.num}`;
  document.getElementById("q-prog").innerText = `${qz.idx + 1}/25`;
  document.getElementById("q-score").innerText = qz.score;
  document.getElementById("bar-fill").style.width = ((qz.idx + 1) / 25 * 100) + "%";
  const sb = document.getElementById("q-svg");
  if (item.s) { sb.innerHTML = item.s; sb.classList.remove("hidden"); } else { sb.innerHTML = ""; sb.classList.add("hidden"); }
  document.getElementById("q-txt").innerText = item.q;
  document.getElementById("q-tip").classList.add("hidden");
  document.getElementById("next-btn").classList.add("hidden");
  const box = document.getElementById("q-opts");
  box.innerHTML = "";
  item.o.forEach((opt, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.innerText = `${String.fromCharCode(65 + i)}. ${opt}`;
    b.onclick = () => pick(i, b);
    box.appendChild(b);
  });
}

function pick(ci, btn) {
  if (qz.done) return;
  qz.done = true;
  const item = qz.list[qz.idx];
  document.querySelectorAll(".opt").forEach((b, i) => { b.disabled = true; if (i === item.a) b.classList.add("ok"); });
  if (ci === item.a) { qz.score++; document.getElementById("q-score").innerText = qz.score; } else { btn.classList.add("no"); }
  const tp = document.getElementById("q-tip");
  tp.innerHTML = "<strong>Highway Code Rule:</strong> " + item.t;
  tp.classList.remove("hidden");
  const nb = document.getElementById("next-btn");
  nb.innerText = qz.idx === 24 ? "Finish Test 🏁" : "Next Question →";
  nb.classList.remove("hidden");
}

function nextQ() {
  if (qz.idx < 24) { qz.idx++; renderQ(); return; }
  finishTest();
}

function finishTest() {
  if (qz.timer) { clearInterval(qz.timer); qz.timer = null; }
  if (qz.score > (st.sc[qz.num] || 0)) { st.sc[qz.num] = qz.score; setS("vid_s", st.sc); }
  document.getElementById("quiz-view").classList.add("hidden");
  document.getElementById("res-view").classList.remove("hidden");
  document.getElementById("res-num").innerText = qz.score;
  document.getElementById("res-sub").innerText = `${st.name || "Learner Driver"} • Test #${qz.num}`;
  const rs = document.getElementById("res-status");
  if (qz.score >= 22) { rs.innerText = "PASS! You scored 22+/25 (Official VID Passing Standard)."; rs.style.color = "#16a34a"; }
  else { rs.innerText = "FAILED — Study the Class A–E Highway Code notes and aim for 22+/2
