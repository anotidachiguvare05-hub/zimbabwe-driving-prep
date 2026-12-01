window.VID_DATA = {
  ADMIN_PIN: "263784",
  BASE_CODES: {
    "ZIM3-1001": { l: "$3 Pass (30 Days)", d: 30 },
    "ZIM3-2026": { l: "$3 Pass (30 Days)", d: 30 },
    "VID3-PASS": { l: "$3 Pass (30 Days)", d: 30 },
    "ZIM5-LIFE": { l: "$5 Lifetime Pass", d: 36500 },
    "ZIM5-9999": { l: "$5 Lifetime Pass", d: 36500 },
    "ANOTIDA5": { l: "$5 Lifetime Pass", d: 36500 }
  },
  CLASSES: [
    {
      id: "class-a",
      name: "Class A: Warning",
      heading: "Class A — Danger Warning Signs (Red Triangles)",
      notes: [
        "Red-bordered triangular signs warn drivers of upcoming junctions, sharp bends, crossings, or hazards ahead.",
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
      heading: "Class B — Regulatory, Prohibition & Command Signs",
      notes: [
        "Regulatory signs enforce strict traffic laws—disobeying any Class B sign is an automatic VID failure.",
        "STOP (R1): Bring all wheels to a full halt behind the white stop line before proceeding.",
        "GIVE WAY (R2): Slow down and yield right-of-way to all traffic on the priority road.",
        "Blue circular Command signs indicate compulsory actions (Keep Left, Buses Only, Minimum Speed)."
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
        "Selective plates below signs specify Daytime (Sun), Nighttime (Moon), distance (For 5km), or vehicle class."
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
        "Robot sequence in Zimbabwe: Red (Stop) -> Green (Proceed if clear) -> Amber (Stop unless unsafe) -> Red.",
        "Flashing Amber Robot: Proceed with caution and yield to traffic approaching from your right.",
        "Railway Level Crossing: Stop at least 5 meters before the nearest rail when red lights flash."
      ],
      signs: [
        { t: "ROBOT TRAFFIC SIGNAL", d: "Red = Stop behind line; Amber = Stop unless unsafe; Green = Proceed if clear.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="34" y="10" width="32" height="80" rx="8" fill="#0f172a"/><circle cx="50" cy="27" r="8" fill="#ef4444"/><circle cx="50" cy="50" r="8" fill="#f59e0b"/><circle cx="50" cy="73" r="8" fill="#22c55e"/></svg>` },
        { t: "ROBOT WITH GREEN FILTER ARROW", d: "Proceed only in the direction of the green arrow after yielding to pedestrians.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="24" y="10" width="52" height="80" rx="8" fill="#0f172a"/><circle cx="40" cy="27" r="7" fill="#ef4444"/><circle cx="40" cy="50" r="7" fill="#475569"/><circle cx="40" cy="73" r="7" fill="#475569"/><polygon points="55,73 67,65 67,70 73,70 73,76 67,76 67,81" fill="#22c55e"/></svg>` },
        { t: "RAILWAY LEVEL CROSSING", d: "Stop at least 5 meters from the rail track when red lights flash.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="10"/><line x1="80" y1="20" x2="20" y2="80" stroke="#dc2626" stroke-width="10"/><circle cx="35" cy="78" r="7" fill="#ef4444"/><circle cx="65" cy="78" r="7" fill="#ef4444"/></svg>` }
      ]
    },
    {
      id: "class-e",
      name: "Class E: Markings & Signals",
      heading: "Class E — Carriageway Markings & Police Hand Signals",
      notes: [
        "Continuous Solid White Line: Strictly prohibits overtaking or crossing onto the opposite lane.",
        "Broken White Line: Overtaking is permitted only when the road ahead is clear and safe.",
        "Police Hand Signals: A traffic officer's hand signals legally override both robot lights and road signs."
      ],
      signs: [
        { t: "CONTINUOUS SOLID WHITE LINE", d: "Never cross or overtake across a solid continuous white center line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="50" y1="12" x2="50" y2="88" stroke="#fff" stroke-width="6"/></svg>` },
        { t: "BROKEN WHITE CENTER LINE", d: "Divides opposing lanes; you may overtake when the road ahead is clear.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="50" y1="14" x2="50" y2="86" stroke="#fff" stroke-width="6" stroke-dasharray="12,10"/></svg>` },
        { t: "YELLOW NO-PARKING EDGE LINE", d: "Parking and waiting are prohibited along a continuous yellow edge line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="6" fill="#334155"/><line x1="28" y1="12" x2="28" y2="88" stroke="#facc15" stroke-width="6"/></svg>` },
        { t: "POLICE STOP HAND SIGNAL", d: "Raised arm with open palm facing you means STOP immediately behind the line.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#1e293b"/><circle cx="50" cy="30" r="9" fill="#7c4d25"/><rect x="38" y="42" width="24" height="32" rx="6" fill="#84cc16"/><path d="M38 46 L22 28" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="26" r="5" fill="#fff"/></svg>` }
      ]
    },
    {
      id: "car-diagrams",
      name: "🚗 Car Diagrams",
      heading: "Car Intersection & Right-of-Way Diagrams (Keep Left Rule)",
      notes: [
        "Zimbabwe drives on the LEFT side of the road.",
        "Uncontrolled Intersection: Give way to any vehicle approaching from your RIGHT.",
        "Turning Right: Yield to oncoming straight-through traffic before turning right across their path.",
        "Emergency Vehicles (Ambulance, Police, Fire with siren/flashing lights): Always have absolute right of way."
      ],
      signs: [
        { t: "DIAGRAM 1: UNCONTROLLED 4-WAY", d: "Car B (on Car A's right) goes first; Car A yields to traffic from its right.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#f59e0b"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="82" y="48" width="18" height="10" rx="2" fill="#22c55e"/><text x="91" y="56" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>` },
        { t: "DIAGRAM 2: T-JUNCTION PRIORITY", d: "Car A on the continuing through-road goes first; Car B on the terminating stem yields.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="0" y="36" width="120" height="32" fill="#334155"/><rect x="44" y="68" width="32" height="52" fill="#334155"/><rect x="20" y="54" width="18" height="10" rx="2" fill="#22c55e"/><text x="29" y="62" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="48" y="84" width="10" height="18" rx="2" fill="#ef4444"/><text x="53" y="96" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">B</text></svg>` },
        { t: "DIAGRAM 3: TURNING RIGHT ACROSS TRAFFIC", d: "Car B going straight ahead has priority; Car A turning right must wait until clear.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#ef4444"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">A</text><rect x="62" y="18" width="10" height="18" rx="2" fill="#22c55e"/><text x="67" y="30" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>` },
        { t: "DIAGRAM 4: ROUNDABOUT RIGHT-OF-WAY", d: "Car B already circulating inside the roundabout from the right goes before entering Car A.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><circle cx="60" cy="60" r="34" fill="#334155"/><circle cx="60" cy="60" r="14" fill="#16a34a"/><rect x="52" y="82" width="16" height="38" fill="#334155"/><rect x="55" y="94" width="10" height="15" rx="2" fill="#f59e0b"/><text x="60" y="104" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="33" y="54" width="10" height="14" rx="2" fill="#22c55e"/><text x="38" y="64" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>` },
        { t: "DIAGRAM 5: AMBULANCE / EMERGENCY", d: "Emergency vehicle (Car B) with siren active has priority over all vehicles.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#94a3b8"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="18" y="56" width="20" height="11" rx="2" fill="#ef4444"/><text x="28" y="64" font-size="7" font-weight="bold" fill="#fff" text-anchor="middle">AMB</text></svg>` },
        { t: "DIAGRAM 6: ZEBRA CROSSING YIELD", d: "Car A must stop behind the white line to let pedestrians cross safely.", s: `<svg width="96" height="96" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="40" y="0" width="40" height="120" fill="#334155"/><rect x="44" y="46" width="6" height="14" fill="#fff"/><rect x="54" y="46" width="6" height="14" fill="#fff"/><rect x="64" y="46" width="6" height="14" fill="#fff"/><rect x="46" y="76" width="11" height="20" rx="2" fill="#f59e0b"/><text x="51" y="89" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text></svg>` }
      ]
    },
    {
      id: "driving-classes",
      name: "🪪 Driving Classes (BE, C1...)",
      heading: "Updated SADC & Zimbabwe Driving Licence Classes (A1–DE & Class 1–5)",
      notes: [
        "Zimbabwe uses the SADC harmonized licence codes (A1, A, B, BE, C1, C1E, C, CE, D1, D1E, D, DE) alongside legacy Class 1–5 categories.",
        "Class B (Legacy Class 4): Light motor vehicles up to 3,500 kg GVM (plus light trailer up to 750 kg).",
        "Class BE: Light motor vehicle (Class B) towing a heavy trailer or caravan exceeding 750 kg GVM.",
        "Class C1 / C (Legacy Class 2): Medium trucks (3,500–7,500 kg) and heavy goods vehicles over 7,500 kg (CE with heavy trailer).",
        "Class D1 / D (Legacy Class 1): Minibuses/kombis (9–16 passengers) and full buses over 16 passengers (DE with trailer).",
        "Class A1 / A (Legacy Class 3): Motorcycles up to 125cc (A1) and all motorcycles over 125cc (A)."
      ],
      signs: [
        { t: "CLASS B (LIGHT MOTOR VEHICLE)", d: "Cars, pickups & SUVs not exceeding 3,500 kg GVM (plus light trailer <=750 kg). Minimum age: 16.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#0f172a"/><text x="50" y="56" font-size="28" font-weight="900" fill="#f59e0b" text-anchor="middle">B</text><text x="50" y="74" font-size="10" fill="#cbd5e1" text-anchor="middle">&lt;= 3,500 kg</text></svg>` },
        { t: "CLASS BE (CAR + HEAVY TRAILER)", d: "Light motor vehicle (Class B) towing a trailer/caravan exceeding 750 kg GVM.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#1e3a8a"/><text x="50" y="56" font-size="26" font-weight="900" fill="#fff" text-anchor="middle">BE</text><text x="50" y="74" font-size="10" fill="#93c5fd" text-anchor="middle">Trailer &gt;750kg</text></svg>` },
        { t: "CLASS C1 & C1E (MEDIUM TRUCKS)", d: "Goods vehicles between 3,500 kg and 7,500 kg GVM (C1E when towing trailer >750 kg).", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#15803d"/><text x="50" y="56" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">C1/C1E</text><text x="50" y="74" font-size="10" fill="#bbf7d0" text-anchor="middle">3.5t – 7.5t</text></svg>` },
        { t: "CLASS C & CE (HEAVY TRUCKS)", d: "Heavy trucks exceeding 7,500 kg GVM (CE for articulated trucks/haulage trailers). Minimum age: 18.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#b45309"/><text x="50" y="56" font-size="25" font-weight="900" fill="#fff" text-anchor="middle">C / CE</text><text x="50" y="74" font-size="10" fill="#fef3c7" text-anchor="middle">Heavy &gt;7.5t</text></svg>` },
        { t: "CLASS D1, D & DE (BUSES / PSV)", d: "Passenger vehicles: D1 (9–16 seats), D (16+ seat buses), DE (bus + trailer). Requires defensive cert.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#7f1d1d"/><text x="50" y="56" font-size="24" font-weight="900" fill="#fff" text-anchor="middle">D1 / D</text><text x="50" y="74" font-size="10" fill="#fecaca" text-anchor="middle">Passenger PSV</text></svg>` },
        { t: "CLASS A1 & A (MOTORCYCLES)", d: "A1: Motorcycles up to 125cc. A: All motorcycles exceeding 125cc (Legacy Class 3). Min age: 16.", s: `<svg width="64" height="64" viewBox="0 0 100 100"><rect x="10" y="16" width="80" height="68" rx="12" fill="#334155"/><text x="50" y="56" font-size="24" font-weight="900" fill="#f59e0b" text-anchor="middle">A1 / A</text><text x="50" y="74" font-size="10" fill="#e2e8f0" text-anchor="middle">Motorcycles</text></svg>` }
      ]
    }
  ],
  QUESTIONS_1: [
    { q: "What does a Class BE driving licence authorize you to drive in Zimbabwe?", o: ["A light motor vehicle towing a trailer exceeding 750 kg GVM", "A heavy bus carrying over 30 passengers", "A motorcycle over 125cc only", "An articulated haulage truck over 20 tonnes"], a: 0, t: "Class BE covers a Class B light vehicle towing a heavy trailer or caravan over 750 kg." },
    { q: "What is the maximum Gross Vehicle Mass (GVM) allowed under a standard Class B licence (excluding light trailer)?", o: ["1,500 kg", "3,500 kg", "7,500 kg", "10,000 kg"], a: 1, t: "Class B covers light motor vehicles up to 3,500 kg GVM." },
    { q: "Which driving licence class is required for a medium goods tru
