// All project content lives here. The home index and project.html both read it.
// To add a project: copy one object, change the id, add images to assets/projects/<id>/.
// Text wrapped in [[double brackets]] shows up highlighted as a TODO on the page.
// Facts below come from your project-context docs; anything unconfirmed is a TODO.

export const projects = [
  {
    id: 'polycene',
    title: 'Interface for the Polycene',
    year: '2026',
    context: 'Harvard MDE · STU 1231 Studio I, Project 1',
    role: 'Solo: research, systems mapping, concept, physical/visual design, writing',
    duration: 'One-week sprint, Sept 2026',
    tags: ['systems mapping', 'speculative design', 'information design'],   // still used on the home list
    hideTags: true,
    skills: ['Research', 'Systems mapping', 'Speculative design', 'Information design', 'Illustration', 'Writing'],
    tools: ['Figma'],
    oneLiner: 'A speculative civic interface that makes the water, health and land costs of data centers physically tangible.',
    hero: 'assets/projects/polycene/hero.jpg',   // home-list image
    // overview screen: the finished boards, stacked
    gallery: [
      { title: 'Invisible Architecture with Tangible Costs', img: 'assets/projects/polycene/hero.jpg' },
      { essay: {
        title: 'Invisible Architecture with Tangible Costs',
        body: [
          'Data storage is fundamentally Polycene in nature. It spans planetary-scale systems, like commercial ecological extraction and global economic networks, while also impacting localities via noise pollution, health disruptions, and rising residential electricity bills. Yet, for an industry so resource-intensive and expansive, the end-user’s perception of digital computation usually feels weightless and immaterial.',
          'Through the lens of agnotology, the study of culturally induced ignorance, it can be argued that these infrastructures are designed to resist scrutiny. I have categorized four ways data storage has been strategically dematerialized. Physically, server facilities disappear behind windowless facades, strategic landscaping, and an absence of corporate signage. Institutionally, operations are shielded by non-disclosure agreements, trade-secret exemptions, and shell LLCs that block public oversight. Numerically, efficiency metrics like Power Usage Effectiveness (PUE) obscure absolute resource draws, hiding the true scale of water and energy consumption. Symbolically, language and culture condition us to forget the physicality of data storage, reducing massive, resource-intensive data “farms” to an ethereal “cloud.” Together these produce a profound compression of time, space, and scale.',
          'Hogan (2023) positions data center art as a critical intervention to expose the cloud’s hidden materiality. Education through visual, auditory, and tangible media may be able to do what case studies and technical reports cannot.',
          'My project takes a dual-interface approach. The first is a machine that functions as a metaphorical data center. Unlike the black-boxed servers it critiques, it is completely transparent and entirely analog by design. The user inserts “tokens,” another instance of the language around the internet abstracting and gamifying the act, and the machine dispenses miniatures that are tangible analogues of the hidden costs of computation. This exchange materializes the systemic damage across environmental, communal, and personal scales described by Gour et al. (2026). The second interface, a printed pamphlet, mediates between the reader and the physical realities of data centers. Paired, the two make those costs audible, tangible, and readable.',
          'Ultimately, this interface is meant to provoke. Today, the internet runs on privately owned data centers driven by unscrutinized resource extraction. What would it look like if they were governed as a public good?',
        ],
        refs: [
          'Gour, N., Ortiz, L., &amp; Maibach, E. (2026). Health implications of the rapid rise of data centers in Virginia: An exploratory assessment. <i>Frontiers in Climate, 8</i>, 1648912. <a href="https://doi.org/10.3389/fclim.2026.1648912" target="_blank" rel="noopener">doi.org/10.3389/fclim.2026.1648912</a>',
          'Hogan, M. (2023). “Environmental media” in the cloud: The making of critical data center art. <i>New Media &amp; Society, 25</i>(2), 384–404. <a href="https://doi.org/10.1177/14614448221149942" target="_blank" rel="noopener">doi.org/10.1177/14614448221149942</a>',
        ],
      } },
      { title: 'Systems map', img: 'assets/projects/polycene/process/systems-map-vertical.jpg', half: true },
      { title: 'Systems map, flows', img: 'assets/projects/polycene/process/systems-map-flows.jpg', half: true },
      { title: 'Data centers are elusive, by design', img: 'assets/projects/polycene/process/camouflage-map.jpg' },
    ],
    sections: [],
    // case-study outline, kept for a future deep-dive page (not shown)
    notes: [
      ['Question', '[[The Polycene brief in one line, then your question.]]'],
      ['The Dalles', '[[The withheld-records story and the 12% → ⅓ figure.]]'],
      ['Effects map', '[[The 32-node effects map, plus a detail crop of the “nothing points upward” insight.]]', 'assets/projects/polycene/process/systems-map-vertical.jpg'],
      ['Camouflage map', 'Four bands of concealment: physical, institutional, numerical, symbolic. [[Caption on conditioning vs. concealment.]]', 'assets/projects/polycene/process/camouflage-map.jpg'],
      ['Interface', 'A dispenser and printed pamphlet that turn data center resource use into take-away objects. [[Photos or drawings, sprue pieces, pamphlet in hand.]]', 'assets/projects/polycene/process/systems-map-flows.jpg'],
      ['Iteration', '[[The 141-O terminal as a development step.]]'],
      ['Reflection', '[[Pin-up feedback and what you would do next.]]'],
    ],
  },
  {
    id: 'moving-normal',
    title: 'Boiling Frogs',
    year: '2026',
    context: 'Harvard MDE · Studio I, Project 2: AI-Augmented Storytelling with Data',
    role: 'Visual direction and spec; data pipeline and AI auditing; scroll-story build',
    duration: '4 weeks, jury Oct 7, 2026 · with Gina Hollenbach',
    tags: ['data storytelling', 'scrollytelling', 'D3', 'AI auditing'],   // still used on the home list
    hideTags: true,
    skills: ['Data storytelling', 'Scrollytelling', 'Interaction design', 'Information design', 'Sentiment analysis', 'AI auditing'],
    tools: ['D3.js', 'GSAP ScrollTrigger', 'JavaScript', 'Python', 'OpenAQ', 'Reddit (Arctic Shift)'],
    oneLiner: 'A scroll story asking whether people react to bad air because it’s harmful, or because it’s unusual: nine U.S. cities, their worst week of air, and what they said about it on Reddit.',
    hero: 'assets/projects/moving-normal/hero.jpg',   // home-list image
    link: 'https://dish1186.github.io/studio-dataviz/',
    // overview screen: the visualizations and interactions, as screen recordings
    gallery: [
      { title: 'Opening', img: 'assets/projects/moving-normal/gifs/intro.gif', kicker: 'Opening', cap: 'The frog in the pot sets up the metaphor, then the scroll drops you into the threshold doors.' },
      { title: 'Air talk by city', img: 'assets/projects/moving-normal/gifs/bars.gif', kicker: 'Scroll-driven chart', cap: 'The jump in air talk on local Reddit, city by city, grows in as you read.', half: true },
      { title: 'Bakersfield vs. Indianapolis', img: 'assets/projects/moving-normal/gifs/two-cities.gif', kicker: 'Comparison', cap: 'Same unhealthy air, about twice the reaction. The difference is what each city counts as normal.', half: true },
      { title: 'Study pairs', img: 'assets/projects/moving-normal/gifs/city-pairs.gif', kicker: 'Study design', cap: 'Nine cities split into matched and crossed pairs.', half: true },
      { title: 'Results', img: 'assets/projects/moving-normal/gifs/results.gif', kicker: 'Results', cap: 'In 8 of 9 pairs, the city whose air was more unusual talked more.', half: true },
      { title: 'City explorer', img: 'assets/projects/moving-normal/gifs/city-explorer.gif', kicker: 'City explorer', cap: 'Hover a city for its numbers, click for its card, then step through air quality, response and sentiment.' },
      { title: 'Tone spectrum', img: 'assets/projects/moving-normal/gifs/tone-spectrum.gif', kicker: 'Sentiment', cap: 'Four tones of air talk read like a journey, from alarm to normalizing.', half: true },
      { title: 'How people talked', img: 'assets/projects/moving-normal/gifs/ridgelines.gif', kicker: 'Sortable ridgelines', cap: 'Re-sort the nine cities by any measure and the hills slide into place.', half: true },
      { title: 'What people said', img: 'assets/projects/moving-normal/gifs/quotes.gif', kicker: 'Trembling quotes', cap: 'Quotes shake harder the closer they sit to alarm. Hover to read one in full.', half: true },
      { title: 'The words they chose', img: 'assets/projects/moving-normal/gifs/word-cloud.gif', kicker: 'Filterable word cloud', cap: 'Filter by body and health, protection or visibility.', half: true },
      { title: 'Anchors', img: 'assets/projects/moving-normal/gifs/anchors.gif', kicker: 'Takeaway', cap: 'When our thresholds drift, we need standards that don’t drift with us.', half: true },
      { title: 'Ending', img: 'assets/projects/moving-normal/gifs/ending.gif', kicker: 'Closing', cap: 'In a world where we are all just boiling frogs, who can we turn to?', half: true },
    ],
    ctas: [
      { href: 'https://dish1186.github.io/studio-dataviz/', label: 'Open the live story' },
    ],
    sections: [],
    // case-study outline, kept for a future deep-dive page (not shown)
    notes: [
      ['Question', 'Harmful or abnormal? Wildfire-shocked Eugene, OR against chronically polluted Bakersfield, CA.'],
      ['Process', '[[Brainstorm boards → “anatomy of truth” → thresholds. Show one or two crit pivots.]]'],
      ['Data and method', '[[Four-channel diagram: sensor / embodied / attention / media, plus controls.]]'],
      ['AI auditing', 'Every AI-assigned label shipped with a reasoning note and a blank review column. The 54°F “tipping point” chart looked great and was wrong; it measured seasonality, so it was retired.'],
      ['Design', '[[Visual-language decisions and what you rejected; threshold cards, Heat Body, dot map, porridge gauge.]]'],
      ['Outcome', '[[Jury feedback, video walkthrough, next steps.]]'],
    ],
  },
  {
    id: 'orbit',
    title: 'orb.it',
    year: '2026',
    context: 'Harvard MDE · STU 1231 Collaborative Design Engineering Studio I, Fall 2026',
    role: 'Concept, hardware, haptics, firmware and field testing · with Kate Lee and Ishmam Ahmed',
    duration: 'Fall 2026 · field deployment Dec 4–8',
    link: 'https://orbitthearchive.vercel.app',
    ctas: [
      { href: 'https://orbitthearchive.vercel.app', label: 'Open the archive' },
      { href: 'https://orbitthearchive.vercel.app/firmware/touch_pebble/texture-lab.html', label: 'Try the Texture Lab' },
    ],
    tags: ['physical computing', 'haptics', 'ESP32', 'data pipeline'],   // still used on the home list
    hideTags: true,
    skills: ['Speculative design', 'Worldbuilding', 'Industrial design / CAD', 'Soft materials / felting', 'Electronics', 'Embedded firmware', 'Haptic design', 'Field testing & calibration', 'Data analysis'],
    tools: ['XIAO ESP32S3', 'DRV2605L + LRAs', 'TCA9548A', 'WLED', 'Peltier', 'Supabase', 'HapticGen'],
    oneLiner: 'A sensory archive that records how a day outdoors feels, then plays it back through a felt haptic pebble, a glowing base and a web archive.',
    hero: 'assets/projects/orbit/hero.jpg',   // home-list image
    gallery: [
      { title: 'Hand resting on the felt pebble', img: 'assets/projects/orbit/hero.jpg', kicker: 'Photo · the pebble', cap: 'Hold the pebble and a recorded day plays back as touch, light and sound.' },
      { essay: { title: 'A record of how Earth felt', body: [
        'In an imagined future, archaeologists dig up four objects made to preserve how life on Earth felt. Like the Voyager Golden Record, orb.it keeps more than a picture of a place: the light, the warmth, the sound and the texture of a day outside.',
        'The same kit could carry a hometown or a day outdoors to people far from it: in space, at polar stations, or anywhere isolated.',
      ] } },
      { title: 'The recorder outside at dusk', img: 'assets/projects/orbit/field-dusk.jpg', kicker: 'Photo · field', cap: 'The flower-shaped Edelweiss recorder planted outdoors in Cambridge, MA.' },
      { title: 'Recorder among pine needles', img: 'assets/projects/orbit/field-pine.jpg', kicker: 'Photo · field', cap: 'Every 30 minutes it captures 60 s of sound, a sky photo, light, temperature and humidity.', half: true },
      { title: 'Recorder among leaves', img: 'assets/projects/orbit/field-leaves.jpg', kicker: 'Photo · field', cap: 'Each capture is checked with SHA-256 and uploaded to Supabase.', half: true },
      { title: 'System pathway', img: 'assets/projects/orbit/system-pathway.png', kicker: 'System · Pathway B: Sensor as Symbiont', cap: 'From recorder to database to pebble, Home Base and archive.' },
      { title: 'Felt pebble on its base', img: 'assets/projects/orbit/pebble.jpg', kicker: 'Photo · pebble', cap: 'Felt pebble: 7 coin LRAs on DRV2605L drivers behind a TCA9548A mux, a bone conductor, and capacitive felt that senses touch.', half: true },
      { title: 'Touching the pebble lights it', img: 'assets/projects/orbit/gifs/pebble-touch.gif', kicker: 'Clip · touch', cap: 'Touch the felt and the pebble answers with vibration and light.', half: true },
      { title: 'Holding the pebble to the ear', img: 'assets/projects/orbit/in-use-1.jpg', kicker: 'Photo · listening', cap: 'Held to the ear, the pebble plays the day’s sound through a bone conductor.', half: true },
      { title: 'Listening with eyes closed', img: 'assets/projects/orbit/in-use-2.jpg', kicker: 'Photo · listening', cap: 'Sound and vibration arrive together, through the hand and the skull.', half: true },
      { title: 'Hand on Home Base in the dark', img: 'assets/projects/orbit/home-base-touch.jpg', kicker: 'Photo · Home Base', cap: 'Home Base: a 12-pixel RGBW ring on WLED and a Peltier tile that turns warm or cool to match the day.' },
      { title: 'Home Base playing light rain', img: 'assets/projects/orbit/gifs/home-base-rain.gif', kicker: 'Clip · light rain', cap: 'Light rain, played back as light.', half: true },
      { title: 'Home Base', img: 'assets/projects/orbit/home-base.jpg', kicker: 'Photo · Home Base', cap: 'The base the pebble sits on.', half: true },
      { title: 'The full set', img: 'assets/projects/orbit/full-set.jpg', kicker: 'Photo · artefacts', cap: 'The recorder, pebble and Home Base together. A Texture Lab maps 8 Penn HaTT textures, plus text prompts through HapticGen, onto the motors.' },
      { title: 'Pebble shell parts', img: 'assets/projects/orbit/pebble-shell-parts.jpg', kicker: 'Photo · making', cap: 'Printed shell parts before felting.', half: true },
      { title: 'Pebble shell', img: 'assets/projects/orbit/pebble-shell.jpg', kicker: 'Photo · making', cap: 'Shell assembled around the motors.', half: true },
      { title: 'Digital archive', img: 'assets/projects/orbit/gifs/archive-day.gif', kicker: 'Web · the archive', cap: 'Each day becomes an album cover made from its sky and sound. Opening one shows the weather, the light and a scrubbable recording.' },
      { essay: { title: 'Five days outside', body: [
        'Dec 4 to Dec 8, 2026: 158 captures over 90 hours outdoors, with 2 h 38 min of sound and 157 sky photos, all verified. A capture reached the database in 2.4 minutes on average.',
        'Against NOAA data from Logan Airport, temperature was off by 0.7 °C on average (r = 0.98), within 0.6 °C in the dark and up to +3.1 °C in direct sun. It ran through 98.6% humidity at dawn and caught a cold front on Dec 7, 20.7 → 15.6 °C between two captures.',
        'Raw clips stay private. Only moments someone has listened to, with voices turned down, are made public.',
      ] } },
      { essay: { title: 'My part', body: [
        'Concept and worldbuilding: the archaeology story and the Golden Record framing.',
        'Hardware: CAD for the pebble shell and Home Base, felting and soft materials, and the electronics and wiring for sensors, motors and power.',
        'Firmware: the recorder’s capture and upload, the pebble’s 7 haptic motors and touch sensing, the Texture Lab and HapticGen, and Home Base light and Peltier control.',
        'Field testing: deployment and calibration against NOAA data, the data analysis and the written field-test summary.',
        'The final presentation and visual sheet.',
      ] } },
    ],
    sections: [],
  },
  {
    id: 'crowd-signal',
    title: 'Crowd Signal',
    year: '2026',
    context: 'MIT Computing Fabrics (3.173/373)',
    role: 'Concept, weaving, electronics, TinyML, visuals and live site · with Edwin (MIT)',
    duration: '~1 week, presented Dec 8, 2026',
    link: 'https://dish1186.github.io/computing-fabrics/live',
    ctas: [
      { href: 'https://dish1186.github.io/computing-fabrics/live', label: 'Play with the live visuals' },
    ],
    tags: ['e-textiles', 'TinyML', 'p5.js', 'GLSL'],   // still used on the home list
    hideTags: true,
    skills: ['E-textiles', 'Hand weaving', 'Electronics', 'TinyML / gesture classification', 'Embedded firmware', 'Generative visuals', 'Creative coding', 'Business model'],
    tools: ['Feather ESP32 V2', 'MXC400x accelerometer', 'Capacitive copper-silk yarn', 'Hand loom', 'p5.js', 'GLSL', 'Web Serial'],
    oneLiner: 'A hand-woven sensing-fiber wrist sleeve whose on-wrist neural net turns crowd movement into live generative visuals.',
    hero: 'assets/projects/crowd-signal/hero.jpg',   // home-list image
    gallery: [
      { title: 'Each gesture has its own visual world', img: 'assets/projects/crowd-signal/gifs/gestures.gif', kicker: 'Live visuals · still, sway, clap, raised arm', cap: 'One visual world per move. The sleeve’s classifier picks the world; the strength of the move drives it.' },
      { title: 'The need: crowd tech today', img: 'assets/projects/crowd-signal/slide-need.jpg', kicker: 'Slide · the need', cap: 'Kandi, light sticks and LED bands sense nothing; synced apps only sense the music. Crowd Signal senses the body.' },
      { title: 'The sleeve: crowd and performer', img: 'assets/projects/crowd-signal/slide-sleeve.jpg', kicker: 'Slide · the sleeve', cap: 'In a crowd, every wrist steers the screen and a squeeze drops the beat. On a DJ or dancer, one sleeve becomes a gesture instrument.' },
      { title: 'The fabric', img: 'assets/projects/crowd-signal/slide-fabric.jpg', kicker: 'Slide · fabric', cap: 'A wool wrist sleeve hand-woven on a hand loom, with an accelerometer fiber and copper-in-silk capacitive yarn laid into the weave.' },
      { title: 'The weave on the loom', img: 'assets/projects/crowd-signal/weave-on-loom.jpg', kicker: 'Photo · on the loom', cap: 'The sleeve’s weave on the hand loom before finishing: blue wool warp with a dark, variegated weft pattern.' },
      { title: 'The circuit', img: 'assets/projects/crowd-signal/slide-circuit.jpg', kicker: 'Slide · circuit', cap: 'The sensor fiber talks I2C to a Feather ESP32 V2; two yarn pads add touch, swipe and a continuous dial. Everything streams to the browser over Web Serial.' },
      { title: 'The model', img: 'assets/projects/crowd-signal/slide-model.jpg', kicker: 'Slide · model', cap: '94.2% accuracy on held-out data. Spectral features and a small neural net on 2 s windows of motion, trained on 13 samples from 3 people and run on the Feather.' },
      { title: 'Two wearers in sync', img: 'assets/projects/crowd-signal/gifs/sync.gif', kicker: 'Live visuals · sync', cap: 'When two sleeves move together, a mirrored horizon closes.', half: true },
      { title: 'Squeeze to drop', img: 'assets/projects/crowd-signal/gifs/squeeze.gif', kicker: 'Live visuals · squeeze', cap: 'A squeeze of the capacitive yarn triggers the drop.', half: true },
      { title: 'The business', img: 'assets/projects/crowd-signal/slide-business.jpg', kicker: 'Slide · business', cap: '$5 a night to rent for crowds; $250 to buy for performers, against about $2,000 for a MiMU gesture glove.' },
      { essay: { title: 'Speculation', body: [
        'A crowd simulator after Gu et al. (Nature, 2025) imagines the same signal at scale: sleeves that read how a crowd moves could cue the lights for joy, or flag a dangerous crush for safety.',
        'Next: more people and more data, and a gyroscope to catch a crowd’s slow orbits.',
      ] } },
    ],
    sections: [],
  },
  {
    id: 'mara',
    title: 'MARA',
    year: '2026',
    context: 'Harvard MDE · FDEP',
    role: 'UI and interaction design: app screens, in-meeting flow, animated demo · with Aino, Derek, Ishmam',
    duration: 'Fall 2026 · semester-long team project',
    tags: ['UI', 'product', 'AI', 'civic'],   // still used on the home list
    hideTags: true,
    skills: ['UI design', 'Interaction design', 'Visual language', 'Motion and animated demo', 'Illustration', 'UX research'],
    oneLiner: 'A tabletop device and phone app that help parents follow and speak up in IEP meetings. MARA listens and suggests; the parent decides.',
    hero: 'assets/projects/mara/render.png',
    heroTop: true,   // show the hero above the gallery
    heroAlt: 'MARA tabletop device, AI render',
    heroCaption: 'AI render (Vizcom)',
    // overview screen: clips from the one-minute demo, then the screen system
    gallery: [
      { title: 'In the meeting', img: 'assets/projects/mara/gifs/demo-vague-claim.gif', kicker: 'In the meeting', cap: 'A teacher says the child is “making progress in the group.” MARA underlines the vague claim, the device glows, and a suggested question slides up, backed by the parent’s own evidence.' },
      { essay: {
        title: 'The problem',
        body: [
          'Schools, clinicians and insurers each hold part of a neurodivergent child’s record but rarely share it, so caregivers collect the documentation and advocate in each system themselves. The IEP meeting is where this comes to a head: parents sit across from a chair, teachers and a school psychologist who know the rules and the vocabulary, and small moves in that room, like a vague progress claim or a broad disability category, shape the child’s goals for the year.',
          'We designed from inside a teammate’s live IEP case, grounded in a federal legal corpus (IDEA, Section 504, ADA Title II, case law). The finding: parents don’t lack information so much as the ability to use it in the room. MARA annotates rather than interrupts, and every prompt can be dismissed with “Not relevant” or “Not now.”',
        ],
      } },
      { title: 'Before the meeting', img: 'assets/projects/mara/gifs/demo-setup.gif', kicker: 'Before the meeting', cap: 'A ready check, then a grounding screen: “Your child is okay. You know them best.”', half: true },
      { title: 'Category flag', img: 'assets/projects/mara/gifs/demo-category-flag.gif', kicker: 'Category flag', cap: 'When the chair proposes Other Health Impairment, a full-screen flag explains why a broad category can lower goals.', half: true },
      { title: 'Decision and summary', img: 'assets/projects/mara/gifs/demo-goal-summary.gif', kicker: 'Decision → summary', cap: 'A measurable goal gets an amber highlight to get in writing, then MARA sums up what was decided and what is still open.', half: true },
      { title: 'After the meeting', img: 'assets/projects/mara/gifs/demo-reassurance.gif', kicker: 'After the meeting', cap: 'The emotional arc is designed as deliberately as the legal one, closing with reassurance and a route to other parents.', half: true },
      { title: 'Working prototype on a desk', img: 'assets/projects/mara/process/prototype-desk.jpg', kicker: 'Physical prototype · photo', cap: 'The team’s working tabletop device: a 3D-printed puck with a small face display, a dial, buttons and a speaker grille, built on a Seeed Studio XIAO ESP32S3 Sense.', half: true },
      { title: 'Display states', img: 'assets/projects/mara/process/prototype-display-states.jpg', kicker: 'Display states · photo', cap: 'Pixel icons for the face display: recording, flag saved, low battery, muted, paused and saved.', half: true },
      { title: 'Screen system', img: 'assets/projects/mara/screens-flow.jpg', kicker: 'Screen system', cap: 'Seven moments, one job each: ready check, grounding, listening, suggestion, category flag, summary, reassurance.' },
      { title: 'Marking language and supporting screens', img: 'assets/projects/mara/screens-system.jpg', kicker: 'Marking language', cap: 'Green highlights for evidence, amber for decisions, red squiggles for vague claims, a red ring for a category to question. Plus settings, evidence and the marked transcript afterward.' },
      { title: '8-bit exploration', img: 'assets/projects/mara/explore-8bit.jpg', kicker: 'Exploration', cap: 'An 8-bit style exploration of the same flow.' },
    ],
    sections: [],
    // case-study outline, kept for a future deep-dive page (not shown)
    notes: [
      ['Problem', '[[What parents face in IEP meetings.]]'],
      ['System', 'The model combines the family’s records with special-education law. The device signals that something matters; the app shows what and why.'],
      ['What I built', 'I owned MARA’s UI, from the app’s screen system and its in-meeting behavior to the animated demo that tells the story in one minute.'],
      ['Next', '[[Where you want to take it.]]'],
    ],
  },
  {
    id: 'estim-database',
    title: 'E-Stim Clinician Database',
    year: '2026',
    context: 'Principles of Neuroengineering, final project',
    role: 'UX / product design and research · 5-person team',
    duration: 'Fall 2026 · concept and clickable prototype, not yet tested with clinicians',
    tags: ['UX', 'healthcare', 'research'],   // still used on the home list
    hideTags: true,
    skills: ['UX research', 'Information architecture', 'Form and flow design', 'Data visualization', 'Prototyping'],
    oneLiner: 'A shared database concept that lets clinicians log ulnar nerve repair cases so electrical stimulation studies can finally be compared.',
    hero: 'assets/projects/estim-database/hero.jpg',   // home-list image
    // overview screen: the 13-screen prototype, as screen recordings (all numbers are simulated)
    gallery: [
      { title: 'Upload a case', img: 'assets/projects/estim-database/gifs/upload.gif', kicker: 'Core flow', cap: 'Six short steps (patient, injury, surgery, e-stim dose, outcomes, review) so every clinic records a case the same way.' },
      { title: 'Explore the data', img: 'assets/projects/estim-database/gifs/explore.gif', kicker: 'Explore the data', cap: 'Overview charts of what is in the database: recovery over time, injury and repair types, dose spread. All numbers are simulated.', half: true },
      { title: 'Look for patterns', img: 'assets/projects/estim-database/gifs/patterns.gif', kicker: 'Look for patterns', cap: 'Scatter plots of dose against outcome, plus bias checks and where cases come from.', half: true },
      { title: 'Search and case detail', img: 'assets/projects/estim-database/gifs/search.gif', kicker: 'Search → case detail', cap: 'Filter by any form field, scan the results, then open one case with every field and its outcomes over time.' },
      { title: 'Clinician sign-up', img: 'assets/projects/estim-database/gifs/onboarding.gif', kicker: 'Clinician sign-up', cap: 'Clinicians are verified before they can upload, and agree to share de-identified records only.', half: true },
      { title: 'Community', img: 'assets/projects/estim-database/gifs/community.gif', kicker: 'Community', cap: 'Report a problem with a record, or request a new measure for the form.', half: true },
    ],
    sections: [],
    // case-study outline, kept for a future deep-dive page (not shown)
    notes: [
      ['Hook', 'Six of eight trials say e-stim helps nerve repair, yet nobody can combine them.'],
      ['Reframe', 'From “build a better stimulator” to “make trials comparable”: 7 trials, 229 patients, a 10× spread in dose, no pooled analysis.'],
      ['Prototype', 'A 13-screen clinician prototype with simulated data. [[Screens.]]'],
      ['Honest scope', 'Concept and clickable prototype; not tested with clinicians.'],
    ],
  },
  {
    id: 'xcoaching',
    title: 'XCoaching',
    year: '2026',
    context: 'Freelance website development for Xian Shively, a post-collegiate distance coach',
    role: 'Solo: brand, web design and front-end build',
    duration: '2026 · live',
    link: 'https://dish1186.github.io/xcoaching/',
    ctas: [
      { href: 'https://dish1186.github.io/xcoaching/', label: 'Open the live site' },
    ],
    tags: ['web design', 'brand', 'front-end'],   // still used on the home list
    hideTags: true,
    skills: ['Web design', 'Visual identity', 'Interaction design', 'Front-end development', 'Copywriting'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    oneLiner: 'A one-page site for a distance-running coach: a pixel-art relay hero, his PRs as proof, and an intake form that books a free consult.',
    hero: 'assets/projects/xcoaching/hero.jpg',   // home-list image
    gallery: [
      { title: 'Hero cursor reveal', img: 'assets/projects/xcoaching/gifs/hero.gif', kicker: 'Hero', cap: 'A dithered relay hand-off from Xian’s Villanova days. Moving the cursor paints it pink under a soft spotlight.' },
      { title: 'About and PRs', img: 'assets/projects/xcoaching/gifs/about.gif', kicker: 'About · credentials', cap: 'Schools, coaching roles and PRs set as a results table. The times count up as they scroll into view.', half: true },
      { title: 'Services', img: 'assets/projects/xcoaching/gifs/services.gif', kicker: 'Services', cap: 'One clear offer, 1-on-1 coaching, with everything it includes listed on the card.', half: true },
      { title: 'Booking intake form', img: 'assets/projects/xcoaching/gifs/booking.gif?v=2', kicker: 'Book a free consult', cap: 'The intake form asks for event, PRs and goals up front, so the first call starts with context. Shown with sample data; contact details blurred.' },
    ],
    sections: [],
  },
  {
    id: 'runner-map',
    title: 'Running Tech Market Research',
    year: '2026',
    duration: 'Fall 2026 · Personal project',
    tags: ['market research', 'data viz', 'NLP', 'running'],   // still used on the home list
    hideTags: true,
    skills: ['Market research', 'Web scraping', 'Data cleaning & anonymization', 'NLP / topic modeling', 'AI-assisted qualitative coding', 'Interactive data visualization', 'Information design'],
    tools: ['Python', 'pandas', 'sentence-transformers', 'BERTopic', 'UMAP', 'HDBSCAN', 'Canvas', 'JavaScript'],
    oneLiner: 'What runners talk about, how they measure effort, and what gets in the way. From 64,107 forum messages.',
    hero: 'assets/projects/runner-map/hero.jpg',   // home-list image
    // overview screen: the finished visualizations only; the story lives in work/runner-map/story.html
    gallery: [
      { title: 'What runners talk about', label: 'What runners talk about', src: 'work/runner-map/index.html?embed=1&v=20261222p' },
      { title: 'Current running tech that measures effort', src: 'work/runner-map/viz.html?part=measure&v=20261222p' },
      { title: 'Top complaints about the two best effort proxies', src: 'work/runner-map/viz.html?part=shadows&v=20261222p' },
    ],
    ctas: [
      { href: 'work/runner-map/story.html', label: 'Read the deep dive' },
    ],
    sections: [],
  },
  // ---- earlier work, brought over from bidisha-chowdhury.github.io ----
  {
    id: 'tangent',
    title: 'Tangent',
    year: '2025',
    context: 'Personal project',
    role: 'Solo',
    duration: '2025 · material speculation',
    tags: ['material speculation', 'somatic object'],   // still used on the home list
    hideTags: true,
    skills: ['Material speculation', 'Somatic design', '3D modeling', 'Illustration'],
    oneLiner: 'Multi-sensory grounding objects whose material shifts with use, mirroring the nervous system’s own settling.',
    hero: 'assets/projects/tangent/group.jpg',
    gallery: [
      { title: 'Tangent objects', img: 'assets/projects/tangent/group.jpg', kicker: 'The objects', cap: 'Hand-held grounding objects, designed for parasympathetic activation through the hands.' },
      { title: 'Material behavior over five minutes', img: 'assets/projects/tangent/diagram.jpg', kicker: 'How it settles', cap: 'Phase-change material in a silicone shell. Cold and firm at peak panic, it warms from about 8 °C to 18 °C and softens as the body returns to baseline over the first five minutes.' },
    ],
    sections: [],
  },
  {
    id: 'cervicinch',
    title: 'CerviCinch',
    year: '2022',
    context: 'UT Austin BME senior design',
    role: 'Team lead: research, design, CAD, prototyping, silicone molding and testing · team of 5',
    duration: '2022 · working prototype',
    tags: ['medical engineering', 'women’s health'],   // still used on the home list
    hideTags: true,
    skills: ['Medical engineering', 'Clinical research', 'CAD', '3D printing', 'Silicone mold fabrication', 'Bench testing', 'Animal, rheological and slip testing', 'Regulatory research', 'Project management', 'Digital and physical prototyping'],
    oneLiner: 'A non-invasive, adjustable cervical support for short cervixes, as an alternative to surgical intervention.',
    hero: 'assets/projects/cervicinch/hero.jpg',
    gallery: [
      { title: 'CerviCinch device', img: 'assets/projects/cervicinch/hero.jpg', kicker: 'The device', cap: 'A buckle and tape that cinch around the cervix: clinically informed and designed for female anatomy.', half: true },
      { title: 'Average and short cervix', img: 'assets/projects/cervicinch/context.jpg', kicker: 'Context', cap: 'A short cervix raises the risk of preterm labor and miscarriage, so it needs extra support during pregnancy.', half: true },
      { title: 'How it is fitted', img: 'assets/projects/cervicinch/mechanism.jpg', kicker: 'Mechanism', cap: 'The physician threads the tape and ties it off, tightens it until it is secure around the cervix, then clamps the buckle down.' },
      { title: 'Digital and physical prototyping', img: 'assets/projects/cervicinch/prototyping.jpg', kicker: 'Process', cap: 'Buckle and tape iterations, from early sketches and 3D-printed models to the final render.' },
      { title: 'CerviCinch in place', img: 'assets/projects/cervicinch/worn.jpg', kicker: 'In place', cap: 'Where the device sits on the cervix.', half: true },
      { title: 'Final working prototype', img: 'assets/projects/cervicinch/prototype.jpg', kicker: 'Working prototype · photo', cap: 'The final 3D-printed prototype, tested on a cervix model.', half: true },
      { essay: { title: 'My part', body: [
        'I led the team of five and worked on every stage: need-finding on short cervix and cerclage alternatives, clinician interviews, and design requirements and specifications.',
        'Design and build: concept sketches, the buckle mechanism, tape design and material selection, CAD, 3D printing, silicone mold fabrication and physical prototypes.',
        'Testing and delivery: bench tests on the cervix model, and helping with animal testing, rheological testing and slip testing. Plus FDA pathway research, renders, and the final report and presentation.',
      ] } },
    ],
    sections: [],
  },
  {
    id: 'wiredhug',
    title: 'WiredHug',
    year: '2021',
    context: 'UT Austin BME senior design',
    role: 'Team lead: research, concept, pneumatic and electronics design, illustration · team of 5',
    duration: '2021 · conceptual design',
    tags: ['neuro-inclusive design', 'soft wearable'],   // still used on the home list
    hideTags: true,
    skills: ['Neuro-inclusive design', 'Soft wearables', 'Somatic research', 'Pneumatic system design', 'Electronics design', 'Stakeholder interviews', 'Illustration', 'Project management'],
    oneLiner: 'A programmable deep-pressure sweater for children with autism, giving consistent sensory support in the classroom.',
    hero: 'assets/projects/wiredhug/group.jpg',
    gallery: [
      { title: 'WiredHug sweater', img: 'assets/projects/wiredhug/group.jpg', kicker: 'The sweater', cap: 'Sequential inflation patterns apply dynamic pressure along the arms and torso during moments of sensory overload.' },
      { essay: {
        title: 'Problem and context',
        body: [
          'Children with autism spectrum disorder (ASD) often experience sensory overload, especially in classroom settings. Deep pressure therapy helps them regulate their emotions.',
          'Current solutions, like weighted vests, blankets and caregiver-led massage, are static, inconsistent or time-intensive. WiredHug automates that support so it is the same every time.',
        ],
      } },
      { title: 'How it works', img: 'assets/projects/wiredhug/diagramgroup.jpg', kicker: 'How it works', cap: '14 inflatable bladders with pneumatic tubes routed through the garment. One microcontroller drives 14 solenoid valves, and an emergency stop glows when the sweater is on.' },
      { essay: { title: 'My part', body: [
        'A conceptual design, not built. I led the team of five and worked across it: research on deep-pressure therapy and sensory overload, and interviews with teachers, parents and occupational therapists.',
        'Design: the garment, the layout of the 14 bladders, the pneumatics (tubing, pump, solenoid valves), the electronics and emergency stop, and the logic for programmable inflation patterns. Also how it would be sewn, and how it would be pressure- and safety-tested.',
        'The illustrations and diagrams, and the final report and presentation.',
      ] } },
    ],
    sections: [],
  },
  {
    id: 'solex',
    title: 'Solex',
    year: '2021',
    context: 'UT Austin BME Design',
    role: 'Solo: research, industrial design, CAD, UI/UX and illustration',
    duration: '2021 · conceptual design, device and app',
    tags: ['emotional interaction', 'modular design', 'UI/UX'],   // still used on the home list
    hideTags: true,
    skills: ['Industrial design', 'Emotional interaction', 'Modular design', 'CAD / rendering', 'User research', 'UI/UX', 'Illustration'],
    oneLiner: 'A modular UV detector and companion app that use form, interaction and a playful illustrated language to make sun care approachable.',
    hero: 'assets/projects/solex/group.jpg',
    gallery: [
      { title: 'Solex modules', img: 'assets/projects/solex/group.jpg', kicker: 'Modular system', cap: 'One UV-sensing core with a clip, a carabiner case and a watch band.' },
      { title: 'Three ways to wear it', img: 'assets/projects/solex/diagram.jpg', kicker: 'Wear it your way', cap: 'Clip it to a hat, hang it from a belt loop, or wear it as a watch.', half: true },
      { title: 'Device UI', img: 'assets/projects/solex/ui.jpg', kicker: 'Device UI', cap: 'Illustrated screens on the device, including time before you need to reapply SPF.', half: true },
      { title: 'App mockups', img: 'assets/projects/solex/app.jpg', kicker: 'App', cap: 'The companion app: daily UV levels, a reapply timer, and a profile with skin tone.' },
    ],
    sections: [],
  },
  {
    id: 'fine-arts',
    title: 'Fine Arts',
    year: '',
    context: 'Personal practice: painting, ceramics and weaving',
    role: 'Solo',
    duration: '2023–2025 · ongoing',
    tags: ['painting', 'ceramics', 'craft'],   // still used on the home list
    hideTags: true,
    skills: ['Oil painting', 'Figure painting', 'Graphite and ink', 'Ceramics', 'Basket weaving', 'Fiber weaving'],
    oneLiner: 'Figure paintings, ceramics and woven vessels: the hands-on practice behind my design work on the body.',
    hero: 'assets/projects/fine-arts/soma-painting.jpg',
    gallery: [
      { title: 'Emotional Cartography', img: 'assets/projects/fine-arts/soma-painting.jpg', kicker: 'Emotional Cartography · oil on canvas, 27.5 × 13.5 in, 2025', cap: 'A map of where specific emotions exert their spheres of influence in my body, overlaid with the vagus nerve: the main nerve between brain and body, which governs rest, regulation and recovery.' },
      { title: 'Seated figure', img: 'assets/projects/fine-arts/seated-figure.jpg', kicker: 'Figure painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.', half: true },
      { title: 'Standing figure', img: 'assets/projects/fine-arts/standing-figure.jpg', kicker: 'Figure painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.', half: true },
      { title: 'Two figures', img: 'assets/projects/fine-arts/two-figures.jpg', kicker: 'Figure painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.', half: true },
      { title: 'Reclining figure', img: 'assets/projects/fine-arts/reclining-figure.jpg', kicker: 'Figure painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.', half: true },
      { title: 'Reclining man', img: 'assets/projects/fine-arts/reclining-man.jpg', kicker: 'Figure painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.' },
      { title: 'Figure study', img: 'assets/projects/fine-arts/figure-study.jpg', kicker: 'Oil painting', cap: 'From a series exploring 3D form in 2D media. Oil, 2023–2025.', half: true },
      { title: 'Ceramic planter', img: 'assets/projects/fine-arts/ceramic-planter.jpg', kicker: 'Ceramics', cap: 'A hand-made planter and saucer.', half: true },
      { title: 'Woven vessel', img: 'assets/projects/fine-arts/woven-vessel.jpg', kicker: 'Basket weaving', cap: 'A woven vessel holding dried flowers.' },
    ],
    sections: [],
  },
];

// section order and which projects go in each (by id, in display order)
export const SECTIONS = [
  { title: 'Data visualization', ids: ['moving-normal', 'runner-map'] },
  { title: 'Web and UI design', ids: ['mara', 'estim-database', 'xcoaching'] },
  { title: 'Phygital', ids: ['crowd-signal', 'orbit'] },
  { title: 'Medical design', ids: ['cervicinch'] },
  { title: 'Conceptual design', ids: ['tangent', 'wiredhug', 'solex'] },
  { title: 'Research and graphic design', ids: ['polycene'] },
  { title: 'Fine arts', ids: ['fine-arts'] },
];

