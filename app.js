const CODES = {
  "ZIM3-1001": { l: "$3 Pass (30 Days)", d: 30 },
  "ZIM3-2026": { l: "$3 Pass (30 Days)", d: 30 },
  "VID3-PASS": { l: "$3 Pass (30 Days)", d: 30 },
  "ZIM5-LIFE": { l: "$5 Lifetime Pass", d: 36500 },
  "ZIM5-9999": { l: "$5 Lifetime Pass", d: 36500 },
  "ANOTIDA5": { l: "$5 Lifetime Pass", d: 36500 }
};

const SIGNS = [
  { t: "STOP Sign (R1)", d: "Come to a complete halt behind the stop line before proceeding.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="#dc2626" stroke="#fff" stroke-width="4"/><text x="50" y="58" font-size="22" font-weight="bold" fill="#fff" text-anchor="middle">STOP</text></svg>` },
  { t: "GIVE WAY / YIELD (R2)", d: "Slow down and give right-of-way to all cross traffic.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="10,15 90,15 50,88" fill="#fff" stroke="#dc2626" stroke-width="10"/></svg>` },
  { t: "NO ENTRY (R3)", d: "No vehicles are permitted to enter beyond this sign.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#dc2626"/><rect x="20" y="42" width="60" height="16" fill="#fff"/></svg>` },
  { t: "ROUNDABOUT AHEAD", d: "Give way to vehicles approaching from your right inside the circle.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><polygon points="50,10 92,85 8,85" fill="#fff" stroke="#dc2626" stroke-width="8"/><circle cx="50" cy="58" r="14" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="16,6"/></svg>` },
  { t: "SPEED LIMIT 60 km/h", d: "Maximum legal speed in urban areas unless posted otherwise.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#dc2626" stroke-width="10"/><text x="50" y="60" font-size="30" font-weight="bold" fill="#0f172a" text-anchor="middle">60</text></svg>` },
  { t: "KEEP LEFT ONLY", d: "Mandatory instruction to pass or keep to the left side.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#2563eb"/><polygon points="28,50 56,32 56,44 74,44 74,56 56,56 56,68" fill="#fff"/></svg>` }
];

const QS = [
  { q: "At an uncontrolled intersection in Zimbabwe, which vehicle has the right of way?", o: ["Traffic approaching from your right", "Traffic approaching from your left", "The fastest vehicle", "The largest vehicle"], a: 0, t: "Always yield to traffic approaching from your right." },
  { q: "What is the general urban speed limit in Zimbabwe unless otherwise indicated?", o: ["50 km/h", "60 km/h", "80 km/h", "100 km/h"], a: 1, t: "The standard urban speed limit in Zimbabwe is 60 km/h." },
  { q: "When a traffic officer raises one arm with palm facing you, what must you do?", o: ["Proceed with caution", "Stop before the intersection", "Turn left only", "Sound your horn"], a: 1, t: "A raised hand with palm facing oncoming traffic is a mandatory STOP signal." },
  { q: "When entering a roundabout in Zimbabwe, to whom must you give way?", o: ["Traffic from your left", "Traffic already circulating from your right", "Only heavy trucks", "No one"], a: 1, t: "Yield to vehicles already inside the roundabout coming from your right." },
  { q: "What does a continuous solid white line along the center of the road prohibit?", o: ["Driving under 40 km/h", "Overtaking or crossing the line", "Using headlights", "Driving in the left lane"], a: 1, t: "Never cross or overtake across a continuous solid white center line." },
  { q: "At what distance before meeting an oncoming vehicle at night should you dip headlights?", o: ["At least 150 meters", "20 meters", "500 meters", "Only inside towns"], a: 0, t: "Dip headlights around 150 meters ahead so oncoming drivers are not dazzled." },
  { q: "What is the minimum legal age to apply for a Class 4 or Class 3 learner's license?", o: ["16 years", "17 years", "18 years", "21 years"], a: 0, t: "Applicants aged 16 and above may take the Class 3 or Class 4 provisional test." },
  { q: "What does a flashing amber traffic light indicate?", o: ["Stop and switch off engine", "Proceed with caution and observe right-of-way rules", "Accelerate before red", "Road closed"], a: 1, t: "Flashing amber means proceed carefully while yielding according to priority rules." },
  { q: "How close to a fire hydrant is parking strictly prohibited?", o: ["Within 1.5 meters", "Within 5 meters", "Within 10 meters", "Within 12 meters"], a: 0, t: "Do not park within 1.5 meters on either side of a fire hydrant." },
  { q: "How far on the approach side of a pedestrian crossing is parking prohibited?", o: ["Within 3 meters", "Within 9 meters", "Within 1 meter", "Within 25 meters"], a: 1, t: "Parking within 9 meters of a pedestrian crossing blocks visibility and is illegal." },
  { q: "On a dual carriageway in Zimbabwe, which lane must you normally keep to?", o: ["Right-hand lane", "Left-hand lane", "Center line", "Emergency shoulder"], a: 1, t: "Zimbabwe drives on the left—keep left unless overtaking or turning right." },
  { q: "What is the maximum permitted length of a tow rope or chain between two vehicles?", o: ["3.5 meters", "7 meters", "10 meters", "1.2 meters"], a: 0, t: "A tow rope or chain must not exceed 3.5 meters and must display a warning flag." },
  { q: "What is the safe minimum following distance rule on dry roads?", o: ["1-second rule", "2-second rule", "Half a meter", "10-second rule"], a: 1, t: "Use the 2-second rule in dry weather and double it in wet conditions." },
  { q: "Where must red warning triangles be placed if your vehicle breaks down outside a town?", o: ["At least 45 meters from the vehicle", "2 meters behind the bumper", "On the roof", "Inside the rear window"], a: 0, t: "Place warning triangles at least 45 meters away to warn approaching traffic early." },
  { q: "When may you overtake another vehicle on its left side?", o: ["Whenever traffic is slow", "When the driver ahead has signaled and positioned to turn right, and it is safe", "On blind hills", "Inside roundabouts"], a: 1, t: "Passing on the left is only permitted when the vehicle ahead is turning right." },
  { q: "How does wet weather affect your vehicle's braking distance?", o: ["No effect", "At least doubles stopping distance", "Reduces stopping distance", "Only affects trucks"], a: 1, t: "Wet asphalt reduces tire traction and at least doubles stopping distance." },
  { q: "Which order of actions should you follow before turning or changing lanes?", o: ["Signal – Brake – Mirror", "Mirror – Signal – Maneuver", "Horn – Turn – Mirror", "Accelerate – Signal – Brake"], a: 1, t: "Check mirrors and blind spots first, signal clearly, then maneuver safely." },
  { q: "If a traffic officer's signal conflicts with a green traffic light, what must you obey?", o: ["The green light", "The traffic officer's signal", "Neither", "Sound horn and go"], a: 1, t: "Traffic officer directions legally override traffic lights and road signs." },
  { q: "What does a yellow painted curb line along the edge of the road mean?", o: ["Free parking zone", "No parking or waiting", "Bus lane only", "Loading bay"], a: 1, t: "Yellow edge lines prohibit parking and waiting." },
  { q: "What score out of 20 is required to pass the Zimbabwe VID oral/provisional test?", o: ["12 / 20", "14 / 20", "16 / 20", "10 / 20"], a: 2, t: "You must score at least 16 out of 20 (80%) to pass the VID provisional test." }
];

const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
let st = { name: getS("vid_n", ""), pro: getS("vid_p", null), sc: getS("vid_s", {}) };
let qz = { num: 1, list: [], idx: 0, score: 0, done: false };
const isPro = () => Boolean(st.pro && st.pro.exp && Date.now() < st.pro.exp);

function refresh() {
  document.getElementById("d-name").innerText = st.name || "Learner Driver";
  document.getElementById("name-in").value = st.name || "";
  const b = document.getElementById("d-plan"), l = document.getElementById("tests-lbl");
  if (isPro()) { b.innerText = st.pro.l; b.className = "badge pro"; l.innerText = "All 50 Tests & Road Signs Unlocked"; }
  else { b.innerText = "Free Plan (Tests 1–3)"; b.className = "badge"; l.innerText = "Tests 1–3 Free • Tests 4–50 Premium"; }
  renderSigns();
  renderTests();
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

function openUnlock() { document.getElementById("unlock-modal").classList.remove("hidden"); }
function closeUnlock() { document.getElementById("unlock-modal").classList.add("hidden"); }

function activateCode(e) {
  e.preventDefault();
  const c = document.getElementById("code-in").value.trim().toUpperCase(), p = CODES[c];
  if (!p) { alert("Invalid code. WhatsApp Anotida (+263784476973) for a $3 or $5 Lifetime code."); return; }
  st.pro = { l: p.l, exp: Date.now() + p.d * 864e5 };
  setS("vid_p", st.pro);
  document.getElementById("code-in").value = "";
  closeUnlock();
  refresh();
  alert("Activated: " + p.l);
}

function renderSigns() {
  const g = document.getElementById("signs-grid"), u = isPro();
  g.innerHTML = "";
  SIGNS.forEach((x, i) => {
    const lk = i >= 3 && !u, el = document.createElement("div");
    el.className = "sign-card" + (lk ? " locked" : "");
    if (lk) {
      el.onclick = openUnlock;
      el.innerHTML = `<div>${x.s}</div><h4>${x.t}</h4><p>Premium Sign</p><div class="lock-cover"><strong>🔒 Locked Sign</strong><span style="font-size:.74rem">Tap to unlock ($3 / $5)</span></div>`;
    } else {
      el.innerHTML = `<div>${x.s}</div><h4>${x.t}</h4><p>${x.d}</p>`;
    }
    g.appendChild(el);
  });
}

function renderTests() {
  const g = document.getElementById("tests-grid"), u = isPro();
  g.innerHTML = "";
  for (let i = 1; i <= 50; i++) {
    const ok = i <= 3 || u, b = st.sc[i], el = document.createElement("button");
    el.type = "button";
    el.className = "test-tile";
    el.onclick = () => ok ? startTest(i) : openUnlock();
    const tag = i <= 3 ? `<span class="tag">FREE</span>` : (u ? `<span class="tag pro">PRO</span>` : `<span class="tag lock">🔒</span>`);
    el.innerHTML = `<div class="tile-top"><span>Test #${i}</span>${tag}</div><div class="tile-meta">${b !== undefined ? "Best: " + b + "/20" : "20 Questions"}</div>`;
    g.appendChild(el);
  }
}

function startTest(num) {
  const sq = SIGNS.map(x => {
    const o = [x.d, ...SIGNS.filter(y => y.t !== x.t).map(y => y.d).sort(() => Math.random() - .5).slice(0, 3)].sort(() => Math.random() - .5);
    return { q: `What is the rule for ${x.t}?`, s: x.s, o, a: o.indexOf(x.d), t: `${x.t}: ${x.d}` };
  });
  const pool = [...QS, ...sq], list = pool.map((_, i) => pool[(i + num * 3) % pool.length]).sort(() => Math.random() - .5).slice(0, 20);
  qz = { num, list, idx: 0, score: 0, done: false };
  ["home-view", "signs-sec", "tests-sec", "res-view"].forEach(id => document.getElementById(id).classList.add("hidden"));
  document.getElementById("quiz-view").classList.remove("hidden");
  renderQ();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQ() {
  const item = qz.list[qz.idx];
  qz.done = false;
  document.getElementById("q-test").innerText = "Test #" + qz.num;
  document.getElementById("q-prog").innerText = `Question ${qz.idx + 1} of 20`;
  document.getElementById("q-score").innerText = qz.score;
  document.getElementById("bar-fill").style.width = ((qz.idx + 1) / 20 * 100) + "%";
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
  tp.innerHTML = "<strong>Highway Code Tip:</strong> " + item.t;
  tp.classList.remove("hidden");
  const nb = document.getElementById("next-btn");
  nb.innerText = qz.idx === 19 ? "Finish Test 🏁" : "Next Question →";
  nb.classList.remove("hidden");
}

function nextQ() {
  if (qz.idx < 19) { qz.idx++; renderQ(); return; }
  if (qz.score > (st.sc[qz.num] || 0)) { st.sc[qz.num] = qz.score; setS("vid_s", st.sc); }
  document.getElementById("quiz-view").classList.add("hidden");
  document.getElementById("res-view").classList.remove("hidden");
  document.getElementById("res-num").innerText = qz.score;
  document.getElementById("res-sub").innerText = `${st.name || "Learner Driver"} • Test #${qz.num}`;
  const rs = document.getElementById("res-status");
  if (qz.score >= 16) { rs.innerText = "PASS! You scored 16+/20 (VID Passing Standard)."; rs.style.color = "#16a34a"; }
  else { rs.innerText = "FAILED — Review Road Signs and aim for 16+/20."; rs.style.color = "#dc2626"; }
  document.getElementById("retry-btn").onclick = () => startTest(qz.num);
}

function exitQuiz() {
  ["quiz-view", "res-view"].forEach(id => document.getElementById(id).classList.add("hidden"));
  ["home-view", "signs-sec", "tests-sec"].forEach(id => document.getElementById(id).classList.remove("hidden"));
  renderTests();
}

refresh();
   
