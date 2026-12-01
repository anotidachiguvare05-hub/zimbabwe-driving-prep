window.VID_DATA_2 = {
  CAR_QUIZ: [
    {
      q: "Look at the uncontrolled 4-way intersection diagram. Which car has the right of way first?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#f59e0b"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="82" y="48" width="18" height="10" rx="2" fill="#22c55e"/><text x="91" y="56" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>`,
      o: ["Car B (approaching from Car A's right)", "Car A (approaching from the bottom)", "Both cars enter together", "Whichever car hoots first"],
      a: 0,
      t: "At an uncontrolled intersection, Car A must yield to Car B approaching from its right."
    },
    {
      q: "At this T-junction diagram, Car A is on the continuing main road and Car B is on the side road. Who goes first?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="0" y="36" width="120" height="32" fill="#334155"/><rect x="44" y="68" width="32" height="52" fill="#334155"/><rect x="20" y="54" width="18" height="10" rx="2" fill="#22c55e"/><text x="29" y="62" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="48" y="84" width="10" height="18" rx="2" fill="#ef4444"/><text x="53" y="96" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">B</text></svg>`,
      o: ["Car A on the continuing through-road", "Car B emerging from the side road", "Car B if turning left", "Both must stop"],
      a: 0,
      t: "Traffic on the terminating stem (Car B) must give way to traffic on the continuing road (Car A)."
    },
    {
      q: "In this diagram, Car A wants to turn right while Car B is coming straight ahead from the opposite direction. Who goes first?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#ef4444"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">A</text><rect x="62" y="18" width="10" height="18" rx="2" fill="#22c55e"/><text x="67" y="30" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>`,
      o: ["Car B going straight ahead", "Car A turning right", "Car A if it signals early", "Both stop in the center"],
      a: 0,
      t: "A vehicle turning right (Car A) must yield to oncoming traffic going straight ahead (Car B)."
    },
    {
      q: "Look at the roundabout diagram. Car B is already circulating inside the circle while Car A is waiting to enter. Who has priority?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><circle cx="60" cy="60" r="34" fill="#334155"/><circle cx="60" cy="60" r="14" fill="#16a34a"/><rect x="52" y="82" width="16" height="38" fill="#334155"/><rect x="55" y="94" width="10" height="15" rx="2" fill="#f59e0b"/><text x="60" y="104" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="33" y="54" width="10" height="14" rx="2" fill="#22c55e"/><text x="38" y="64" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>`,
      o: ["Car B already inside the roundabout", "Car A entering the roundabout", "Whichever is in a higher gear", "Car A on the left"],
      a: 0,
      t: "Always yield to vehicles already circulating inside the roundabout from your right (Car B)."
    },
    {
      q: "In this diagram, an ambulance (AMB) with flashing lights and siren approaches while Car A is at the junction. What must Car A do?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><rect x="48" y="82" width="10" height="18" rx="2" fill="#94a3b8"/><text x="53" y="94" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><rect x="18" y="56" width="20" height="11" rx="2" fill="#ef4444"/><text x="28" y="64" font-size="7" font-weight="bold" fill="#fff" text-anchor="middle">AMB</text></svg>`,
      o: ["Stop and give way immediately to the ambulance", "Proceed first because the ambulance is on the left", "Accelerate across before the ambulance arrives", "Flash headlights at the ambulance"],
      a: 0,
      t: "Emergency vehicles sounding sirens or flashing beacons always have absolute right of way."
    },
    {
      q: "Look at the zebra crossing diagram. A pedestrian is stepping onto the crossing ahead of Car A. What must Car A do?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="40" y="0" width="40" height="120" fill="#334155"/><rect x="44" y="46" width="6" height="14" fill="#fff"/><rect x="54" y="46" width="6" height="14" fill="#fff"/><rect x="64" y="46" width="6" height="14" fill="#fff"/><rect x="46" y="76" width="11" height="20" rx="2" fill="#f59e0b"/><text x="51" y="89" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text></svg>`,
      o: ["Stop behind the crossing and allow the pedestrian to cross", "Hoot to warn the pedestrian to run", "Swerve around the pedestrian", "Proceed if no traffic officer is present"],
      a: 0,
      t: "Drivers must always yield and stop for pedestrians on a pedestrian crossing."
    },
    {
      q: "Look at the road marking diagram. Car A wants to overtake Car B across a continuous solid white line. Is this legal?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="36" y="0" width="48" height="120" fill="#334155"/><line x1="60" y1="0" x2="60" y2="120" stroke="#fff" stroke-width="4"/><rect x="44" y="34" width="10" height="18" rx="2" fill="#94a3b8"/><text x="49" y="46" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text><rect x="44" y="72" width="10" height="18" rx="2" fill="#ef4444"/><text x="49" y="84" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">A</text></svg>`,
      o: ["No, crossing a solid white line to overtake is strictly prohibited", "Yes, if no oncoming car is visible", "Yes, during daytime only", "Yes, if Car B is driving slowly"],
      a: 0,
      t: "Never cross a continuous solid white line to overtake."
    },
    {
      q: "In this diagram, Car A has a solid white STOP line across its lane while Car B is on the main road. What must Car A do?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="44" y="0" width="32" height="120" fill="#334155"/><rect x="0" y="44" width="120" height="32" fill="#334155"/><line x1="44" y1="76" x2="60" y2="76" stroke="#fff" stroke-width="4"/><rect x="47" y="82" width="10" height="18" rx="2" fill="#ef4444"/><text x="52" y="94" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">A</text><rect x="20" y="61" width="18" height="10" rx="2" fill="#22c55e"/><text x="29" y="69" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>`,
      o: ["Come to a complete halt behind the stop line and wait for Car B", "Slow down and roll through if clear", "Proceed first because Car B is on the left", "Stop past the white line"],
      a: 0,
      t: "A STOP line requires a complete halt behind the line before yielding to all cross traffic."
    },
    {
      q: "Look at the dual-carriageway diagram. Which lane should Car A normally occupy when not overtaking?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="30" y="0" width="60" height="120" fill="#334155"/><line x1="60" y1="0" x2="60" y2="120" stroke="#facc15" stroke-width="3"/><line x1="45" y1="0" x2="45" y2="120" stroke="#fff" stroke-width="2" stroke-dasharray="8,8"/><rect x="33" y="64" width="9" height="18" rx="2" fill="#22c55e"/><text x="37" y="76" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text></svg>`,
      o: ["The left-hand lane", "The right-hand fast lane at all times", "Straddling the broken line", "The emergency shoulder"],
      a: 0,
      t: "Keep to the left-hand lane unless overtaking or preparing to turn right."
    },
    {
      q: "In this diagram, Car A is reversing out of a driveway onto a public road while Car B is approaching. Who has right of way?",
      s: `<svg width="110" height="110" viewBox="0 0 120 120"><rect width="120" height="120" rx="8" fill="#e2e8f0"/><rect x="0" y="42" width="120" height="34" fill="#334155"/><rect x="52" y="76" width="16" height="44" fill="#94a3b8"/><rect x="55" y="84" width="10" height="16" rx="2" fill="#ef4444"/><text x="60" y="95" font-size="8" font-weight="bold" fill="#fff" text-anchor="middle">A</text><rect x="20" y="60" width="18" height="10" rx="2" fill="#22c55e"/><text x="29" y="68" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">B</text></svg>`,
      o: ["Car B traveling along the public road", "Car A reversing from the driveway", "Whichever vehicle is bigger", "Car A if its hazard lights are on"],
      a: 0,
      t: "A driver reversing or entering from a driveway must yield to all road traffic (Car B)."
    }
  ],
  QUESTIONS_2: [
    { q: "On a dual carriageway in Zimbabwe, which lane must you normally keep to?", o: ["Right-hand lane", "Left-hand lane", "Center line", "Emergency shoulder"], a: 1, t: "Zimbabwe drives on the left—keep left unless overtaking or preparing to turn right." },
    { q: "What is the maximum permitted length of a tow rope or chain between two vehicles?", o: ["3.5 meters", "7 meters", "10 meters", "1.2 meters"], a: 0, t: "A tow rope or chain must not exceed 3.5 meters and must display a warning flag." },
    { q: "Where must red reflective warning triangles be placed if your vehicle breaks down outside a town?", o: ["At least 45 meters from the vehicle", "2 meters behind the bumper", "On the roof", "Inside the rear window"], a: 0, t: "Place warning triangles at least 45 meters away to warn approaching traffic early." },
    { q: "When may you overtake another vehicle on its left side?", o: ["Whenever traffic is slow", "When the driver ahead has signaled and positioned to turn right, and it is safe", "On blind hills", "Inside roundabouts"], a: 1, t: "Passing on the left is only permitted when the vehicle ahead is turning right." },
    { q: "How does wet weather affect your vehicle's braking distance?", o: ["No effect", "At least doubles stopping distance", "Reduces stopping distance", "Only affects trucks"], a: 1, t: "Wet asphalt reduces tire traction and at least doubles stopping distance." },
    { q: "What does a yellow painted curb line along the edge of the road mean?", o: ["Free parking zone", "No parking or waiting", "Bus lane only", "Loading bay"], a: 1, t: "Continuous yellow edge lines prohibit parking and waiting." },
    { q: "What is the proper sequence of actions before turning or changing lanes?", o: ["Signal – Brake – Mirror", "Mirror – Signal – Maneuver", "Horn – Turn – Mirror", "Accelerate – Signal – Brake"], a: 1, t: "Check mirrors and blind spots first, signal clearly, then maneuver safely." },
    { q: "What is the safe minimum following distance rule on dry roads?", o: ["1-second rule", "2-second rule", "Half a meter", "10-second rule"], a: 1, t: "Use the 2-second rule in dry weather and double it (4 seconds) in wet conditions." },
    { q: "When approaching the crest of a hill or a blind curve, what must you NEVER do?", o: ["Overtake another vehicle", "Keep to the left", "Reduce speed", "Check mirrors"], a: 0, t: "Never overtake near a blind rise or curve where oncoming traffic is hidden." },
    { q: "What is the minimum legal tread depth required across the main tread of vehicle tires in Zimbabwe?", o: ["0.5 mm", "1.0 mm", "3.0 mm", "5.0 mm"], a: 1, t: "Vehicle tires must have at least 1.0 mm of clear tread depth across the width." },
    { q: "When parking facing downhill on a steep road, which way should you turn your front wheels?", o: ["Toward the curb / left edge of the road", "Away from the curb into traffic", "Straight ahead only", "It does not matter"], a: 0, t: "Turn front wheels toward the curb when facing downhill so the curb stops any roll." },
    { q: "When parking facing uphill against a curb, which way should you turn your front wheels?", o: ["Away from the curb (to the right)", "Toward the curb (to the left)", "Straight ahead", "Lock steering left"], a: 0, t: "Turn front wheels away from the curb when facing uphill so the tire rests against the curb." },
    { q: "What should you do when an emergency vehicle with flashing beacons and siren approaches from behind?", o: ["Pull over safely to the left and stop if necessary", "Speed up to stay ahead of it", "Stop abruptly in the middle of the lane", "Follow closely behind it"], a: 0, t: "Move left safely and stop to give emergency vehicles a clear path." },
    { q: "What color reflectors must be fitted to the rear of every motor vehicle in Zimbabwe?", o: ["Red", "White", "Amber", "Blue"], a: 0, t: "Vehicles must display red reflectors at the rear and white reflectors at the front." },
    { q: "When are you permitted to sound your vehicle's horn in a built-up urban area?", o: ["Only to warn of immediate danger", "To greet friends on the sidewalk", "To force slow traffic out of your way", "Outside hospitals at night"], a: 0, t: "Use the horn strictly as an audible warning of danger, never out of impatience." },
    { q: "If your vehicle's front tire bursts while driving at high speed, what should you do?", o: ["Grip the steering wheel firmly, ease off the accelerator, and brake gently", "Slam the brakes hard immediately", "Pull the handbrake violently", "Switch off the ignition immediately"], a: 0, t: "Hold steering steady, ease off gas, and slow down gradually without harsh braking." },
    { q: "What does a green traffic light (robot) actually mean?", o: ["Proceed if the intersection is clear and safe", "Accelerate at maximum speed", "Ignore pedestrians crossing", "Right-of-way even if a police officer says stop"], a: 0, t: "Green means proceed with caution only after checking that the intersection is clear." },
    { q: "What must you do when approaching an amber traffic light that has just turned from green?", o: ["Stop behind the white line unless you are so close that stopping is unsafe", "Accelerate to beat the red light", "Hoot and drive through", "Reverse back"], a: 0, t: "Amber means stop unless stopping would cause a collision." },
    { q: "Which side of the road must pedestrians walk on where there is no sidewalk or pavement?", o: ["On the right-hand side facing oncoming traffic", "On the left-hand side with backs to traffic", "Down the center line", "Anywhere on the tar"], a: 0, t: "Pedestrians without a footpath must walk on the right facing oncoming vehicles." },
    { q: "At an intersection where all four directions have STOP signs, who goes first?", o: ["The vehicle that arrived and stopped first", "The largest vehicle", "The vehicle turning right", "Whoever flashes lights"], a: 0, t: "At a 4-way stop, vehicles proceed in the order they arrived and stopped." },
    { q: "When driving past parked cars along a busy street, what hazard should you watch for?", o: ["Doors opening suddenly or pedestrians stepping out", "Streetlights turning off", "Speed limit increasing to 120 km/h", "Broken white lines"], a: 0, t: "Leave a door's width clearance and watch for pedestrians stepping between parked cars." },
    { q: "What is the legal blood alcohol limit rule for public service vehicle (PSV) and learner drivers?", o: ["Zero tolerance (do not drink and drive)", "Up to 4 beers allowed", "Allowed at night only", "Allowed on rural roads"], a: 0, t: "Never consume alcohol before driving; impairment causes immediate licence suspension." },
    { q: "Before opening your car door on the traffic side after parking, what should you do?", o: ["Check mirrors and look over your shoulder for cyclists and cars", "Push the door open quickly", "Sound your horn", "Turn on bright headlights"], a: 0, t: "Always check mirrors and blind spots before opening a door into traffic." },
    { q: "What does a broken yellow line along the road edge indicate?", o: ["Temporary stopping to pick up or drop off passengers is permitted, but no parking", "Overtaking zone", "120 km/h speed zone", "Cycle track only"], a: 0, t: "A broken yellow edge line allows brief loading/unloading but prohibits parking." },
    { q: "How should you carry a load that projects more than 30 cm beyond the rear of your vehicle?", o: ["Attach a bright red cloth (30x30 cm) by day and a red light at night", "Tie a plastic bag to it", "Drive with hazard lights only", "No marker is needed"], a: 0, t: "Projecting rear loads require a red warning flag by day and a red lamp at night." },
    { q: "When descending a steep hill in a manual or heavy vehicle, what is the safest technique?", o: ["Engage a lower gear before starting down the slope", "Coast in neutral to save fuel", "Keep the clutch pressed all the way down", "Switch off the engine"], a: 0, t: "Use a lower gear for engine braking so your brakes do not overheat." },
    { q: "What must you do if you miss your exit on a freeway or dual carriageway?", o: ["Continue to the next safe exit or interchange", "Reverse back along the shoulder", "Make a U-turn across the median", "Stop in the right lane"], a: 0, t: "Never reverse or make a U-turn on a freeway; proceed to the next exit." },
    { q: "When are hazard warning lights permitted to be used while driving?", o: ["To warn traffic behind of a sudden hazard or obstruction ahead", "When double-parking illegally", "Whenever driving in rain", "To park on a yellow line"], a: 0, t: "Use hazards only when stationary due to breakdown or to warn of sudden danger ahead." },
    { q: "What should you do when approaching cattle, goats, or wild animals on or near the road?", o: ["Slow down, avoid hooting, and be prepared to stop", "Hoot loudly to scatter them", "Speed past before they cross", "Flash bright beams rapidly"], a: 0, t: "Animals panic at loud horns—slow down calmly and give them room." },
    { q: "Why should you leave a larger gap behind a heavy truck on an uphill slope?", o: ["The truck may roll back slightly when changing gears or starting", "Trucks have faster acceleration", "To use bright headlights", "Because speed limit is 120 km/h"], a: 0, t: "Heavy trucks can roll backward on steep gradients and have large blind spots." }
  ]
};
  
