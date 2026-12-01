const { ADMIN_PIN, BASE_CODES, CLASSES, QUESTIONS_1 } = window.VID_DATA;
const { CAR_QUIZ, QUESTIONS_2 } = window.VID_DATA_2;
const ALL_WRITTEN = [...QUESTIONS_1, ...QUESTIONS_2];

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
let qz = { num: 1, list: [], idx: 0, score: 0, done: false, endTime: 0, timer: null };
const isPro = () => Boolean(st.pro && st.pro.exp && Date.now() < st.pro.exp);

function refresh() {
  document.getElementById("d-name").innerText = st.name || "Learner Driver";
  document.getElementById("name-in").value = st.name || "";
  const b = document.getElementById("d-plan"), l = document.getElementById("tests-lbl");
  if (isPro()) {
    b.innerText = st.pro.l; b.className = "badge pro";
    l.innerText = "All 50 Tests Unlocked • Tests 6–15 High-Probability VID Papers";
  } else {
    b.innerText = "Free Plan (Tests 1–3)"; b.className = "badge";
    l.innerText = "Tests 1–3 Free • Tests 6–15 High-Probability VID Papers";
  }
  renderTabs(); renderClass(); renderVideos(); renderTests(); renderAdminCodes();
}

function toggleDrawer() {
  document.getElementById("drawer").classList.toggle("open");
  document.getElementById("backdrop").classList.toggle("hidden");
}

function saveName() {
  const v = document.getElementById("name-in").value.trim();
  if (!v) return;
  st.name = v; setS("vid_n", v); refresh(); alert("Saved: " + v);
}

function tapAdminSecret() {
  if (++secretTaps >= 5) { document.getElementById("admin-panel").classList.remove("hidden"); secretTaps = 0; }
}

function unlockAdmin() {
  if (document.getElementById("admin-pin-in").value.trim() !== ADMIN_PIN) { alert("Incorrect Admin PIN."); return; }
  document.getElementById("admin-pin-box").classList.add("hidden");
  document.getElementById("admin-controls").classList.remove("hidden");
  renderAdminCodes();
}

function genCode() {
  const tier = document.getElementById("gen-tier").value;
  const code = `${tier === "5" ? "ZIM5" : "ZIM3"}-${Math.floor(1000 + Math.random() * 9000)}`;
  const info = tier === "5" ? { l: "$5 Lifetime Pass", d: 36500 } : { l: "$3 Pass (30 Days)", d: 30 };
  st.extraCodes[code] = info; setS("vid_xc", st.extraCodes);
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
  st.extraNotes.unshift({ title, body }); setS("vid_xn", st.extraNotes);
  document.getElementById("note-title-in").value = ""; document.getElementById("note-body-in").value = "";
  renderClass(); alert("Highway Code note published!");
}

function addAdminVideo() {
  const title = document.getElementById("vid-title-in").value.trim();
  const url = document.getElementById("vid-url-in").value.trim();
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  if (!title || !m) { alert("Enter a valid title and YouTube link."); return; }
  st.videos.unshift({ title, embed: `https://www.youtube.com/embed/${m[1]}` }); setS("vid_vids", st.videos);
  document.getElementById("vid-title-in").value = ""; document.getElementById("vid-url-in").value = "";
  renderVideos(); alert("Video lesson published!");
}

function renderVideos() {
  const sec = document.getElementById("videos-sec"), grid = document.getElementById("vid-grid");
  if (!st.videos.length) { sec.classList.add("hidden"); return; }
  sec.classList.remove("hidden");
  grid.innerHTML = st.videos.map(v => `<div class="vid-card"><strong>${v.title}</strong><iframe src="${v.embed}" allowfullscreen></iframe></div>`).join("");
}

function openUnlock() { document.getElementById("unlock-modal").classList.remove("hidden"); }
function closeUnlock() { document.getElementById("unlock-modal").classList.add("hidden"); }

function activateCode(e) {
  e.preventDefault();
  const c = document.getElementById("code-in").value.trim().toUpperCase();
  const p = { ...BASE_CODES, ...st.extraCodes }[c];
  if (!p) { alert("Invalid code. WhatsApp Anotida (+263784476973) for a $3 or $5 Lifetime code."); return; }
  st.pro = { l: p.l, exp: Date.now() + p.d * 864e5 }; setS("vid_p", st.pro);
  document.getElementById("code-in").value = ""; closeUnlock(); refresh(); alert("Activated: " + p.l);
}

function renderTabs() {
  const bar = document.getElementById("class-tabs");
  bar.innerHTML = "";
  CLASSES.forEach(c => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab" + (c.id === activeClass ? " active" : ""); b.innerText = c.name;
    b.onclick = () => { activeClass = c.id; renderTabs(); renderClass(); };
    bar.appendChild(b);
  });
}

function renderClass() {
  const cls = CLASSES.find(c => c.id === activeClass) || CLASSES[0];
  const extraHtml = st.extraNotes.map(n => `<li><strong>${n.title}:</strong> ${n.body}</li>`).join("");
  document.getElementById("class-notes").innerHTML = `<h3>📖 ${cls.heading}</h3><ul>${cls.notes.map(n => `<li>${n}</li>`).join("")}${extraHtml}</ul>`;

  const g = document.getElementById("signs-grid"), u = isPro();
  g.innerHTML = "";
  cls.signs.forEach((x, idx) => {
    const lk = idx >= 3 && !u, el = document.createElement("div");
    el.className = "sign-card" + (lk ? " locked" : "");
    if (lk) {
      el.onclick = openUnlock;
      el.innerHTML = `<div>${x.s}</div><h4>${x.t}</h4><p>Premium Item</p><div class="lock-cover"><strong>🔒 Locked</strong><span style="font-size:.73rem">Tap to unlock ($3 / $5)</span></div>`;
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
    const ok = i <= 3 || u, b = st.sc[i], isHot = i >= 6 && i <= 15;
    const el = document.createElement("button");
    el.type = "button"; el.className = "test-tile";
    el.onclick = () => ok ? startTest(i) : openUnlock();
    let tag = `<span class="tag">FREE</span>`;
    if (i > 3 && u) tag = isHot ? `<span class="tag hot">VID HOT</span>` : `<span class="tag pro">PRO</span>`;
    else if (!ok) tag = isHot ? `<span class="tag lock">🔒 VID HOT</span>` : `<span class="tag lock">🔒</span>`;
    el.innerHTML = `<div class="tile-top"><span>Test #${i}</span>${tag}</div><div class="tile-meta">${b !== undefined ? "Best: " + b + "/25" : "10m • 25 Qs"}</div>`;
    g.appendChild(el);
  }
}

function buildExamList(num) {
  const signCards = CLASSES.filter(c => c.id !== "car-diagrams").flatMap(c => c.signs);
  const signQs = signCards.map(x => {
    const others = signCards.filter(y => y.t !== x.t).map(y => y.d).sort(() => Math.random() - 0.5).slice(0, 3);
    const o = [x.d, ...others].sort(() => Math.random() - 0.5);
    return { q: `Identify this sign/licence category and its rule (${x.t}):`, s: x.s, o, a: o.indexOf(x.d), t: `${x.t}: ${x.d}` };
  });

  const writtenPart = ALL_WRITTEN.map((_, i) => ALL_WRITTEN[(i + num * 5) % ALL_WRITTEN.length]).slice(0, 15);
  const carPart = CAR_QUIZ.map((_, i) => CAR_QUIZ[(i + num * 2) % CAR_QUIZ.length]).slice(0, 4);
  const signPart = signQs.map((_, i) => signQs[(i + num * 3) % signQs.length]).slice(0, 6);
  return [...writtenPart, ...carPart, ...signPart].sort(() => Math.random() - 0.5);
}

function tickTimer() {
  const rem = Math.max(0, Math.ceil((qz.endTime - Date.now()) / 1000));
  const m = String(Math.floor(rem / 60)).padStart(2, "0");
  const s = String(rem % 60).padStart(2, "0");
  const el = document.getElementById("q-timer");
  if (el) { el.innerText = `⏱ ${m}:${s}`; el.classList.toggle("low", rem <= 60); }
  if (rem <= 0) {
    clearInterval(qz.timer); qz.timer = null;
    alert("Time's up! Your 10-minute VID exam has been submitted.");
    finishTest();
  }
}

function startTest(num) {
  if (qz.timer) clearInterval(qz.timer);
  qz = { num, list: buildExamList(num), idx: 0, score: 0, done: false, endTime: Date.now() + 600000, timer: null };
  ["home-view", "signs-sec", "videos-sec", "tests-sec", "res-view"].forEach(id => document.getElementById(id).classList.add("hidden"));
  document.getElementById("quiz-view").classList.remove("hidden");
  renderQ();
  tickTimer();
  qz.timer = setInterval(tickTimer, 1000);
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
    b.type = "button"; b.className = "opt"; b.innerText = `${String.fromCharCode(65 + i)}. ${opt}`;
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
  tp.innerHTML = "<strong>Highway Code Rule:</strong> " + item.t; tp.classList.remove("hidden");
  const nb = document.getElementById("next-btn");
  nb.innerText = qz.idx === 24 ? "Finish Test 🏁" : "Next Question →"; nb.classList.remove("hidden");
}

function nextQ() { qz.idx < 24 ? (qz.idx++, renderQ()) : finishTest(); }

function finishTest() {
  if (qz.timer) { clearInterval(qz.timer); qz.timer = null; }
  if (qz.score > (st.sc[qz.num] || 0)) { st.sc[qz.num] = qz.score; setS("vid_s", st.sc); }
  document.getElementById("quiz-view").classList.add("hidden");
  document.getElementById("res-view").classList.remove("hidden");
  document.getElementById("res-num").innerText = qz.score;
  document.getElementById("res-sub").innerText = `${st.name || "Learner Driver"} • Test #${qz.num}`;
  const rs = document.getElementById("res-status");
  if (qz.score >= 22) { rs.innerText = "PASS! You scored 22+/25 (Official VID Passing Standard)."; rs.style.color = "#16a34a"; }
  else { rs.innerText = "FAILED — Review the Road Signs, Car Diagrams & Driving Classes and aim for 22+/25."; rs.style.color = "#dc2626"; }
  document.getElementById("retry-btn").onclick = () => startTest(qz.num);
}

function exitQuiz() {
  if (qz.timer) { clearInterval(qz.timer); qz.timer = null; }
  ["quiz-view", "res-view"].forEach(id => document.getElementById(id).classList.add("hidden"));
  ["home-view", "signs-sec", "tests-sec"].forEach(id => document.getElementById(id).classList.remove("hidden"));
  renderVideos(); renderTests();
}

refresh();
