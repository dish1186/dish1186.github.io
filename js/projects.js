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
    skills: ['Design research', 'Systems mapping', 'Speculative design', 'Information design', 'Illustration', 'Writing'],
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
    context: 'Harvard MDE Studio Project',
    role: 'Co-design, scroll story build, data pipeline and sentiment analysis · team project',
    duration: 'Fall 2026',
    tags: ['data viz', 'scrollytelling', 'D3', 'AI auditing'],   // still used on the home list
    listTags: ['UI/UX', 'data viz', 'scrollytelling'],
    hideTags: true,
    skills: ['Interactive visualization', 'Scrollytelling', 'Web scraping', 'API data collection', 'Data cleaning', 'Data integration', 'NLP', 'Sentiment analysis', 'LLM evaluation'],
    tools: ['Python', 'pandas', 'D3.js', 'JavaScript', 'HTML', 'CSS', 'GitHub', 'Claude'],
    oneLiner: 'A scroll story asking whether people react to bad air because it’s harmful, or because it’s unusual.',
    hero: 'assets/projects/moving-normal/hero.jpg',   // home-list image
    link: 'https://dish1186.github.io/studio-dataviz/',
    // overview screen: the visualizations and interactions, as screen recordings
    gallery: [
      { essay: { title: 'About the project', body: [
        'Do people react to bad air because it’s harmful, or because it’s unusual for where they live? Boiling Frogs looks at nine U.S. cities. Some, like Bakersfield, live with polluted air most of the year; others, like Indianapolis, rarely see it. The question is whether the second group reacts more strongly to a single bad week.',
        'I co-designed and built the interactive scroll story, wrote the pipeline that gathers and combines ten years of air, news, search, and Reddit data, and ran and hand-checked the sentiment analysis.',
        'The charts below are the interactive pieces of the final story.',
      ] } },
      { title: 'San Francisco air fence', label: 'San Francisco air, 2016–2026: what environmental sensors measured against what people saw, read and searched', src: 'work/boiling-frogs/fence.html?v=20261223d', kicker: 'San Francisco, 2016–Sep 2026', cap: 'This interactive visualizes PM2.5 levels from air sensors (OpenAQ), how hazy the sky looked (METAR airport visibility reports), the share of local news about air quality (Media Cloud), and searches for air purifiers (Google Trends). I made this early form exploration to get a feel for the combined data before designing the final charts.' },
      { title: 'Tone stars, two cities side by side', label: 'Cities used to bad air quality talked about it differently from cities that aren’t', src: 'work/boiling-frogs/bf/stars.html?v=20261223z' },
      { title: 'How people talked: ridgelines', join: true, src: 'work/boiling-frogs/bf/viz.html?part=dens&v=20261223z' },
      { title: 'What people said: trembling quotes', label: 'Real Reddit comments from each city, colored by tone', src: 'work/boiling-frogs/bf/viz.html?part=quotes&v=20261223z' },
      { title: 'The words they chose: word cloud', label: 'The words behind the tones, further grouped', src: 'work/boiling-frogs/bf/viz.html?part=cloud&v=20261223z' },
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
    role: 'Hardware, firmware, and field testing · 3-person team with Kate Lee and Ishmam Ahmed',
    duration: 'Fall 2026 · field deployment Dec 4–8',
    link: 'https://orbitthearchive.vercel.app',
    ctas: [
      { href: 'https://orbitthearchive.vercel.app', label: 'Open the archive' },
      { href: 'https://orbitthearchive.vercel.app/firmware/touch_pebble/texture-lab.html', label: 'Try the Texture Lab' },
    ],
    tags: ['physical computing', 'haptics', 'ESP32', 'data pipeline'],   // still used on the home list
    hideTags: true,
    skills: ['Physical computing', 'Embedded systems', 'Firmware', 'Electronics', 'Haptics', 'CAD', 'Soft materials', 'Field testing', 'Data analysis'],
    tools: ['ESP32', 'Supabase'],
    oneLiner: 'A sensory archive that records how a day outdoors feels, then plays it back through a felt haptic pebble, a glowing base, and a web archive.',
    hero: 'assets/projects/orbit/hero.jpg',   // home-list image
    gallery: [
      { title: 'The full set', img: 'assets/projects/orbit/full-set.jpg', cap: 'orb.it' },
      { section: 'Concept', num: '01' },
      { essay: { title: 'The manifesto', center: true, paper: true, body: [
        'The natural earth is our cradle. The sound of a stream, or rain, soothes us because we know it means a source of water is nearby. The songs of birds calm our anxiety because they signal that predators aren’t around, so it’s safe for us to be where we are. It’s the same with the smell of berries and flowers, because, well, that means there’s food nearby. The light of the sun regulates our daily rhythms and tells us when to wake up and when to fall asleep.',
        { clips: [1,2,3,4,5].map(i => ({ video: `assets/projects/orbit/manifesto/clip-${i}.mp4?v=2`, poster: `assets/projects/orbit/manifesto/clip-${i}.jpg?v=2` })) },
        'Our bodies evolved in natural environments like these. With the pace of degradation of natural systems, we might someday be pushed to live in extreme artificial environments with no semblance to the natural environments we evolved in.',
        'Our coastlines might be swallowed by the rising oceans, and increasingly extreme weather might make it impossible to retain the conditions needed to sustain life. Maybe some will leave this planet in search of a more habitable home among the stars. Most will perish. The rest, we don’t know.',
        'In any case, our descendants in a hundred years won’t get to experience the richness of what we experience today, because of the narrow ambitions we pursued in our lifetime, and that won’t be fair to them. We believe in their right to experience what it was like to be a human being in our natural habitat. We might not succeed in preserving these environments for posterity, but we would like to preserve the experience.',
      ] } },
      { essay: { title: 'A sensory time capsule', body: [
        'We wanted people to experience, through multiple senses, what it feels like to be a creature on Earth right now. We planted recorders in different environments, each one collecting sound, sky, light, temperature, and humidity from where it stood. Whoever owns a pebble can then recreate what the grasslands feel like in their own home, wherever they are, across time and space.',
      ] } },
      { section: 'Hardware: field recorder', num: '02' },
      { title: 'Recorders in the field', trio: ['assets/projects/orbit/field/recorder-1.jpg', 'assets/projects/orbit/field/recorder-2.jpg', 'assets/projects/orbit/field/recorder-3.jpg'], cap: 'The Edelweiss recorder planted outdoors in Cambridge, MA. Its form comes from the edelweiss, a resilient flower of the Alps that became a song for people far from home during World War II. Every 30 minutes it captures 60 s of sound, a sky photo, light, temperature, and humidity.' },
      { title: 'Edelweiss exploded', video: 'assets/projects/orbit/exploded/edelweiss.mp4', poster: 'assets/projects/orbit/exploded/edelweiss.jpg', loop: true, blend: true, narrow: true , half: true },
      { title: 'Recorder wiring', src: 'orbit-exploded.html?d=in&v=4', auto: true, cap: 'The Sense board’s camera and mic feed the XIAO ESP32S3, the expansion board holds the microSD, and the light and temperature sensors share one I2C cable.' , half: true },
      { section: 'Hardware: haptic pebble', num: '03' },
      { title: 'Felt pebble on its base', img: 'assets/projects/orbit/pebble.jpg', cap: 'Felt pebble: 7 coin LRAs on DRV2605L drivers behind a TCA9548A mux, a bone conductor, and capacitive felt that senses touch.', half: true },
      { title: 'Touching the pebble lights it', img: 'assets/projects/orbit/gifs/pebble-touch.gif', cap: 'Touch the felt and the pebble answers with vibration and light.', half: true },
      { title: 'Holding the pebble to the ear', img: 'assets/projects/orbit/in-use-1.jpg', cap: 'Held to the ear, the pebble plays the day’s sound through a bone conductor.', half: true },
      { title: 'Listening with eyes closed', img: 'assets/projects/orbit/in-use-2.jpg', cap: 'Sound and vibration arrive together, through the hand and the skull.', half: true },
      { title: 'Pebble exploded', video: 'assets/projects/orbit/exploded/pebble.mp4', poster: 'assets/projects/orbit/exploded/pebble.jpg', loop: true, blend: true, narrow: true, cap: 'Felt on top, a pressure sheet that knows when it’s held, 7 vibration motors underneath, and the bone conductor at the bottom.' , half: true },
      { title: 'Pebble wiring', src: 'orbit-exploded.html?d=out&v=4', auto: true, cap: 'Thread electrodes and the Velostat sense the hand. The XIAO drives 7 coin LRAs through a mux, and the bone conductor through an I2S amp.' , half: true },
      { title: 'Haptics: motor placement', img: 'assets/projects/orbit/deck/motor-map.png', cap: 'Fingertips are the most sensitive part of the hand, so most of the motors sit there, with two on the palm.' },
      { title: 'Audio: left ear placement', img: 'assets/projects/orbit/deck/left-ear.png', cap: 'Sound plays by bone conduction through the left cheekbone. The left ear connects to the right hemisphere, which is tied to emotion, body feeling, and melody.' },
      { title: 'Listening through the pebble', video: 'assets/projects/orbit/clips/ear.mp4', poster: 'assets/projects/orbit/clips/ear.jpg', loop: true, cap: 'Holding the pebble to the cheek to hear a recording through bone conduction.' },
      { section: 'Haptic texture design', num: '04' },
      { title: 'Hand resting on the felt pebble', img: 'assets/projects/orbit/hero.jpg', cap: 'In the Texture Lab you pick a texture, see where the motors sit on your hand, and tune each layer.' },
      { title: 'Two sources of texture', img: 'assets/projects/orbit/deck/texture-sources.png', cap: 'Textures come from the Penn Haptic Texture Toolkit, 100 real surfaces recorded with a stylus, and HapticGen, which generates a vibration from a written prompt.' },
      { section: 'Industrial design and prototyping', num: '05' },
      { title: 'Stones in a circle', img: 'assets/projects/orbit/form/form-1.jpg', cap: 'Stones we studied for the pebble’s form.', half: true },
      { title: 'Stones sorted by shape', img: 'assets/projects/orbit/form/form-2.jpg', cap: 'Sorted from rough and angular to smooth and round.', half: true },
      { title: 'Enclosure iterations', img: 'assets/projects/orbit/form/enclosure-angle.jpg', cap: 'Printed tops, bases, and the internal frame, tried one against another.', half: true },
      { title: 'A full-form print', img: 'assets/projects/orbit/form/form-4.jpg', cap: 'A full-form enclosure iteration.', half: true },
      { title: 'An alternate felt cover', img: 'assets/projects/orbit/form/felt-alt.jpg', cap: 'An alternate felt cover, pale with red flecks.', half: true },
      { title: 'Pebble with stones stacked on top', img: 'assets/projects/orbit/form/cairn.jpg', cap: 'The finished pebble with a small cairn on top.', half: true },
      { title: 'The printed pebble among stones', img: 'assets/projects/orbit/form/pebble-stones.jpg', cap: 'A bare print of the pebble shell, set among the stones it was modelled on.' },
      { section: 'Hardware: Home Base', num: '06' },
      { title: 'Hand on Home Base in the dark', img: 'assets/projects/orbit/home-base-touch.jpg', cap: 'The pebble was too small to also hold light and temperature, so Home Base recreates the sky’s light and the air’s warmth: a 12-pixel RGBW ring on WLED and a Peltier tile that turns warm or cool to match the day.' },
      { title: 'Home Base playing light rain', img: 'assets/projects/orbit/gifs/home-base-rain.gif', cap: 'Light rain, played back as light.', half: true },
      { title: 'Home Base', img: 'assets/projects/orbit/home-base.jpg', cap: 'The base the pebble sits on.', half: true },
      { title: 'Home Base in changing light', video: 'assets/projects/orbit/lighting/home-base-light.mp4', poster: 'assets/projects/orbit/lighting/home-base-light.jpg', loop: true, narrow: true, cap: 'Home Base photographed under ten of the ring’s colours.' },
      { title: 'Home Base, three-quarter view', img: 'assets/projects/orbit/form/home-base-34.jpg', cap: 'Four aluminium posts hold the light ring above the pebble.', half: true },
      { title: 'Testing the Peltier tile', img: 'assets/projects/orbit/form/peltier.jpg', cap: 'The pebble on a Peltier test unit, before the tile went into Home Base.', half: true },
      { title: 'Home Base exploded', video: 'assets/projects/orbit/exploded/home-base.mp4', poster: 'assets/projects/orbit/exploded/home-base.jpg', loop: true, blend: true, narrow: true, cap: 'A ring of 12 LEDs on top shows the sky’s colour, and a Peltier tile under the pebble matches the outdoor temperature.' , half: true },
      { title: 'Home Base wiring', src: 'orbit-exploded.html?d=lamp&v=4', auto: true, cap: 'The Mini Sparkle Motion drives the 12-pixel ring over three wires. The Peltier tile runs on its own supply.' , half: true },
      { section: 'System architecture', num: '07' },
      { title: 'System pathway', img: 'assets/projects/orbit/system-pathway-crop.png', cap: 'From recorder to database to pebble, Home Base, and archive.' },
      { title: 'Data flow', img: 'assets/projects/orbit/deck/data-flow.png', cap: 'Raw captures stay in a private bucket. A script mutes voices before a copy goes public, run by hand for now. The archive, pebble, and Home Base all read the processed copy.' },
      { section: 'Software: web archive', num: '08' },
      { title: 'Digital archive', img: 'assets/projects/orbit/gifs/archive-day.gif', cap: 'Each day becomes an album cover made from its sky and sound. Opening one shows the weather, the light, and a scrubbable recording.' },
      { section: 'Research', num: '09' },
      { essay: { title: 'Nature, for people cut off from it', body: [
        'Our question was how to bring nature to people who live in artificial, isolated environments. We started with people cut off from it in everyday life, like night-shift workers, hospital patients, and people in high-rise apartments. The research led us to people even more disconnected: crews on polar stations, space stations, submarines, and in mines.',
        'Those extreme environments are well documented, which made them a good stand-in for anyone living without nature.',
      ] } },
      { title: 'Who’s cut off from nature', src: 'orbit-cutoff.html?v=1', auto: true, cap: 'People already living without much of the outdoors: night-shift and warehouse workers, hospital patients, and commuters, then crews in Antarctica, on rigs, in mines, and on Mars, and whoever comes next.' },
      { title: 'A winter at McMurdo Station', img: 'assets/projects/orbit/deck/ice-winter.png', cap: 'One winter at McMurdo Station in Antarctica, cut off from the rest of the world for about six months.' },
      { title: 'Small sensory changes, large effects', img: 'assets/projects/orbit/deck/sensory-effects.png', cap: 'Sensory countermeasures have large effects, especially when they are familiar or meaningful. Collected in White et al. 2025; all lab or analog studies.' },
      { essay: { title: 'Nature that means something', body: [
        'We interviewed Katherine Spies (MDE ’19), now an astronaut trainee at NASA. “They miss the planet,” she said of her colleagues. “They don’t tend to miss their room… but the physicality of the planet, like seeing the mountains, touching the grass.” Often it was something specific. One colleague missed the frogs croaking in his hometown in Puerto Rico.',
        'The research agrees. In a Mars analog habitat, filmed nature felt far more real and restorative than computer-rendered nature, and how familiar a soundscape felt predicted mood and stress relief better than its acoustic diversity. So we set out to record real places on Earth, ideally ones that matter to the person.',
      ] } },
      { title: 'Katherine Spies on what astronauts miss', img: 'assets/projects/orbit/deck/slide-51.png' },
      { title: 'Findings on familiar nature', img: 'assets/projects/orbit/deck/slide-53.png' },
      { title: 'A multisensory experience', img: 'assets/projects/orbit/deck/senses.png', cap: 'We wanted every sense. Light and sound can be recorded and played back, and touch can be rebuilt with haptic motors. Smell is hard to replicate and taste is still far off, so we landed on three.' },
      { section: 'Field testing', num: '10' },
      { essay: { title: 'Five days outside', body: [
        'Dec 4 to Dec 8, 2026: 158 captures over 90 hours outdoors, with 2 h 38 min of sound and 157 sky photos, all verified. A capture reached the database in 2.4 minutes on average.',
        'Against NOAA data from Logan Airport, temperature was off by 0.7 °C on average (r = 0.98), within 0.6 °C in the dark and up to +3.1 °C in direct sun. It ran through 98.6% humidity at dawn and caught a cold front on Dec 7, 20.7 → 15.6 °C between two captures.',
        'Raw clips stay private. Only moments someone has listened to, with voices turned down, are made public.',
      ] } },
      { section: 'My role', num: '11' },
      { essay: { title: 'What I did', body: [
        'Concept and worldbuilding: the archaeology story and the Golden Record framing.',
        'Hardware: CAD for the pebble shell and Home Base, felting and soft materials, and the electronics and wiring for sensors, motors and power.',
        'Firmware: the recorder’s capture and upload, the pebble’s 7 haptic motors and touch sensing, the Texture Lab and HapticGen, and Home Base light and Peltier control.',
        'Field testing: deployment and calibration against NOAA data, the data analysis and the written field-test summary.',
        'The final presentation and visual sheet.',
      ] } },
      { essay: { center: true, paper: true, quote: true, body: [
        { video: 'assets/projects/orbit/clips/golden-record.mp4?v=3', poster: 'assets/projects/orbit/clips/golden-record.jpg?v=3', label: 'The Voyager Golden Record' },
        '“Why? Because the future would be different from the present. Because those in the future would want to know about our time, as we are curious about our antecedents’. Because there was something graceful and very human in the gesture, hands across the centuries, an embrace of our descendants and our posterity.”',
        'Carl Sagan, Murmurs of Earth: The Voyager Interstellar Record (1978)',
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
    skills: ['E-textiles', 'Hand weaving', 'Electronics', 'Embedded systems', 'Machine learning (TinyML)', 'Creative coding', 'Interactive visualization'],
    tools: ['ESP32', 'JavaScript', 'p5.js', 'GLSL'],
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
    context: 'Harvard class project',
    role: 'App UI/UX design · 4-person team',
    skills: ['UI design', 'UX design', 'Wireframing', 'Prototyping', 'Motion design', 'Usability testing (synthetic personas)'],
    duration: 'Fall 2026 · in progress',
    tags: ['UI', 'product', 'AI', 'civic'],   // still used on the home list
    hideTags: true,
    oneLiner: 'A tabletop device and phone app that help parents follow and speak up in school meetings about their child’s special needs accommodations. It transcribes the meeting and flags when what the team says doesn’t match the child’s records.',
    hero: 'assets/projects/mara/hero-screens.png?v=3',
    heroTop: true,   // show the hero above the gallery
    heroWide: true,
    heroPair: [
      { img: 'assets/projects/mara/render.png', alt: 'MARA tabletop device, AI render', glow: [[10.7, 15.1, 'yellow'], [23.6, 27.6, 'red']] },
      { video: 'assets/projects/mara/hero-phone.mp4?v=3', poster: 'assets/projects/mara/hero-phone.jpg?v=3', cls: 'is-phone', alt: 'MARA app animation: the Transcribing now screen, then a live transcript filling in with marks and a Maybe ask card that the parent answers, then an alert about the disability category' },
    ],
    heroAlt: 'Three MARA screens: a live transcript with marks, the grounding screen, and a category flag with a suggested question',
    // overview screen: demo clips, the problem, the screen system, then the consent testing story
    gallery: [
      { essay: {
        title: 'My role',
        center: true,
        body: [
          '- A four-person team project.\n- I designed the app’s UI/UX, from wireframes to clickable Figma prototypes and animated demos: the setup, consent, meeting, and summary flows, the annotation system, and the type and colour system.\n- I tested the consent flow over five rounds with synthetic personas.',
        ],
      } },
      { essay: {
        title: 'The problem',
        body: [
          'Getting a neurodivergent child accommodations at school runs into three problems.',
        ],
      } },
      { beat: {
        num: 1,
        head: 'Too much paperwork to make sense of.',
        body: 'A child’s records are scattered across doctors, therapists, the school, and insurance, and they rarely share with each other. So the parent ends up chasing down every piece and making sense of it alone.',
      } },
      { title: 'Who holds a piece of the record, and what each one hands the parent', img: 'assets/projects/mara/deck/paper-stacks.png?v=4', bare: true, wide: true },
      { beat: {
        num: 2,
        head: 'Too many steps, repeated every year.',
        body: 'Before a child gets support, the school has to evaluate them, agree they qualify, and write a plan. Then the plan has to be reviewed again every year.',
      } },
      { title: 'The process, step by step', img: 'assets/projects/mara/deck/iep-our-experience.gif?v=4', bare: true, wide: true },
      { beat: {
        num: 3,
        head: 'The meeting is hard to keep up with.',
        body: 'One parent sits across from six to eight staff. They talk in legal terms and acronyms, and it can feel like they’re trying to catch you out. Small moves in that room, like a vague progress claim or a broad disability category, can quietly cap a child’s accommodations for the year if the parent doesn’t catch them.',
      } },
      { title: 'The school team at the meeting table', img: 'assets/projects/mara/deck/meeting-pitch.gif?v=2', bare: true },
      { essay: {
        body: [
          'We interviewed a parent who is also a litigation attorney. She came fully prepared and still found the meeting intimidating and emotional, and used ChatGPT on the spot to push back.',
        ],
      } },
      { essay: {
        title: 'What MARA is',
        body: [
          'MARA stands for Making Accessibility Resources, Accessible. The full app is meant to help with the whole process, from explaining the law in plain words to tracking deadlines and connecting parents who have been through it. This case study is about the meeting.',
        ],
      } },
      { essay: {
        body: [
          'When it’s time for the meeting, the device comes into the room with you. My teammates built a working version and did the legal research behind MARA.',
        ],
      } },
      { title: 'MARA demo at the meeting table, start to finish', video: 'assets/projects/mara/clips/full-table.mp4?v=3', poster: 'assets/projects/mara/clips/full-table.jpg?v=3', loop: true, blend: true, cap: 'The whole meeting in one run: the device on the table and the parent’s phone, from teaching MARA the parent’s voice to the summary. The clips below break it down.' },
      { title: 'Working prototype on a desk', img: 'assets/projects/mara/process/prototype-desk.jpg', half: true, cap: 'A 3D-printed puck with a small face display, a dial, buttons, and a speaker grille, on a Seeed Studio XIAO ESP32S3 Sense.' },
      { title: 'Display states', img: 'assets/projects/mara/process/prototype-display-states.jpg', half: true, cap: 'Pixel icons on the face show when it is transcribing, has saved a flag, is muted, paused, or low on battery.' },
      { essay: {
        title: 'Designing for the meeting',
        body: [
          'Four short clips walk through the app, from setup to the end of the meeting.',
        ],
      } },
      { annotated: {
        video: 'assets/projects/mara/clips/onboarding.mp4', poster: 'assets/projects/mara/clips/onboarding.jpg', alt: 'Setup: the parent says where they are in the process, picks what they want help with, and adds their reports',
        head: 'Start with what the parent already has',
        notes: [
          'Setup asks where the family is in the process and what they want help with, then for the reports they already have.',
          'Each upload slot says what belongs there, and MARA labels every file, so file names don’t matter. Anything can be skipped.',
          'In the meeting, MARA checks what the team says against these records.',
        ],
      } },
      { annotated: {
        video: 'assets/projects/mara/clips/consent.mp4', poster: 'assets/projects/mara/clips/consent.jpg', alt: 'The parent teaches MARA their voice, runs the pre-meeting checklist, and asks the room for consent before transcribing starts',
        head: 'Make consent impossible to miss',
        notes: [
          'MARA learns the parent’s voice first, so their words are marked as theirs in the transcript. It saves nothing and only learns how they sound.',
          'The screen is titled Consent. It gives the parent one line to say out loud, ticks off each person as they agree, and states the rule: if anyone says no, MARA won’t transcribe.',
          'A “Not transcribing yet” pill stays up until everyone agrees, then a full orange screen says “Transcribing now.” MARA only transcribes. No audio is saved and nothing plays out loud.',
        ],
      } },
      { annotated: {
        video: 'assets/projects/mara/clips/transcript.mp4', poster: 'assets/projects/mara/clips/transcript.jpg', alt: 'Live transcript with green highlights, a wavy underline, and handwritten margin notes, and a yellow Maybe ask card that fades on its own',
        head: 'Mark the transcript, don’t talk over the room',
        notes: [
          'MARA marks up the transcript as it fills in: green where the team matches the family’s records, blue for a goal to get in writing, a circle around a label, a wavy underline for vague language, and short notes in the margin.',
          'A yellow “Maybe ask” card shows one question and one reason, then slides away on its own. The note stays in the margin with a ? so the parent can tap back to it.',
          'Once the parent asks, the ? turns into a green check and the note fades, so what’s still open stands out.',
        ],
      } },
      { annotated: {
        video: 'assets/projects/mara/clips/after.mp4', poster: 'assets/projects/mara/clips/after.jpg', alt: 'A pink alert about the disability category, the meeting summary, and a calm closing screen',
        head: 'Interrupt only for what changes the outcome',
        notes: [
          'The disability category shapes every goal after it, so it gets the only full-screen alert: what the team proposed, what to ask, and why, in that order. “Save for later” sits beside “I’ll ask”, so saying no to MARA is one tap.',
          'The summary splits what was decided, what’s still open, and what to follow up, and lists what to ask for in writing before leaving. The full transcript stays on the phone.',
          'The attorney we interviewed teared up in her own meeting, so the flow ends on one calm screen, with parents who have been there a message away.',
        ],
      } },
      { essay: {
        title: 'Design decisions',
        cols: true,
        body: [
          'Each one came from asking: can the parent use this while six people are talking?',
          '- Each prompt has one label, one question, and one reason, so a glance is enough.\n- The app and the device share one colour key: green matches your records, yellow is maybe, red is important, and blue is get it in writing.\n- Maybe ask cards slide away on their own, so the parent never has to clear them. Only Important alerts take over the screen.\n- Marks look like a lawyer’s annotations. The earlier notebook style looked too much like school.\n- People show up by role (Chair, Psychologist, Teacher), never by name.\n- I cut anything that needed explaining, including the progress bar, placeholder screens, and Back buttons.\n- The whole app uses five text sizes, puts titles at one height, and keeps the main button on the right.\n- Colour is never the only signal, since flags also carry a ?, !, or ✓. Voice setup works by holding or tapping, and small grey text was darkened for contrast.',
        ],
      } },
      { title: 'Transcript screen, before and after', label: 'Before and after: the transcript screen', big: true, phones: [
        { img: 'assets/projects/mara/iteration/transcript-before.png', label: 'Before', note: 'A boxed panel, a red ruled margin, and “Listening”. It read like a school notebook.', alt: 'Earlier transcript screen with a boxed panel, a red ruled margin line, and a Listening pill' },
        { img: 'assets/projects/mara/iteration/transcript-after.png', label: 'After', note: 'No box, a soft grey divider, a title, “Transcribing”, and a clear way to end the meeting.', alt: 'Current transcript screen with a title, a grey divider, a Transcribing pill, and an End meeting button' },
      ] },
      { essay: {
        title: 'Testing the consent flow',
        body: [
          'MARA transcribes the meeting, so everyone in the room has to agree first. Five **synthetic parent personas** looked at the real screens, thought aloud, and chose what to tap. I logged their confidence, any confusion, and “untrue taps”: claiming something happened in the room that didn’t.',
        ],
      } },
      { title: 'Five synthetic parent personas, from most to least practiced at pushing a school', head: 'Five synthetic personas', personas: [
        { img: 'assets/projects/mara/personas/dana.svg?v=2', name: 'Dana', skill: 5, line: 'Contracts lawyer, third meeting. Skeptical of AI.' },
        { img: 'assets/projects/mara/personas/jen.svg?v=2', name: 'Jen', skill: 4, line: 'Night-shift nurse, burned out after years of meetings.' },
        { img: 'assets/projects/mara/personas/marcus.svg?v=2', name: 'Marcus', skill: 3, line: 'HVAC tech. Has felt talked over before.' },
        { img: 'assets/projects/mara/personas/tom.svg?v=2', name: 'Tom', skill: 2, line: 'Doesn’t want his son labeled. Pushing back feels confrontational.' },
        { img: 'assets/projects/mara/personas/lucia.svg?v=2', name: 'Lucía', skill: 1, line: 'First meeting, Spanish first. Defers to the school.' },
      ] },
      { essay: {
        title: 'Five rounds',
        body: [
          'The task each time: “Get MARA ready and start the meeting.”',
        ],
      } },
      { title: 'Consent, v1 to v5', phones: [
        { img: 'assets/projects/mara/consent/v1-ready-check.png', label: 'v1 · A tip', note: 'A tip at the bottom: tell the team MARA is on.', alt: 'v1 ready check with a “tell the team” tip' },
        { img: 'assets/projects/mara/consent/v2-ready-check-checkbox.png?v=2', label: 'v2 · A checkbox', note: 'A suggested line to say, and an “I’ve told the team” checkbox that unlocks Start.', alt: 'v2 ready check with an “I’ve told the team” checkbox' },
        { img: 'assets/projects/mara/consent/v3-ready-check-ask-aloud.png?v=2', label: 'v3 · Ask out loud', note: 'A script to read aloud, then one tap for the whole room.', alt: 'v3 ready check with a script to ask the team' },
        { img: 'assets/projects/mara/consent/v4-confirming-who-said-yes.png', label: 'v4 · Who said yes', note: 'A notice goes out ahead, then each person is ticked off as they say yes.', alt: 'v4 list of who said yes in the room' },
        { img: 'assets/projects/mara/consent/v5-confirming-waiting.png', label: 'v5 · Replies by email', note: 'Yeses come in by email before the day. In the room, MARA only asks whoever hasn’t replied.', alt: 'v5 screen showing five yeses by email, still waiting on one person' },
      ] },
      { essay: {
        body: [
          'The question changed from “How do we get consent in the room?” to “How do we move consent out of the room?” Whenever the honest path was hard, the personas took a shortcut: they faked a yes, rushed through, or gave up.',
          'By v5, all five personas reached transcribing honestly in four taps, with zero untrue taps. For now, the design still asks for consent in the room, and whether to move it out is an open question. Three things from testing carried over: one line to say aloud, each yes ticked off, and nothing starts until everyone agrees.',
          'Synthetic personas are a quick way to find where a flow breaks, but they aren’t parents. In the lab the quiet teammate always said yes in the end, so refusals and long silences were never tested. That’s what testing with real parents needs to answer, including whether consent can move out of the room.',
        ],
      } },
      { essay: {
        title: 'Next steps',
        body: [
          'MARA is still in progress, and this is what’s left.',
          '**Product**',
          '- Design the rest of the app, beyond setup and the meeting.\n- Take the device past the working version.\n- Build community through opt-in matching with parents nearby, private messages, and in-person meetups, since an open forum can turn hostile.\n- Write plain-language guides to the process.\n- Add practice meetings, so parents can rehearse before the real one.',
          '**Platform**',
          '- Protect health and school records to HIPAA standards.\n- Build a secure backend for each family’s records and transcripts.',
          '**Research**',
          '- Test with real parents, starting with what happens when someone says no.\n- Train the AI model on special-education rules for all fifty states, their counties, and school districts.',
        ],
      } },
    ],
    sections: [],
    // case-study outline, kept for a future deep-dive page (not shown)
    notes: [
      ['Problem', 'One parent against six to eight coordinated school staff, and an information gap about categories and measurable goals.'],
      ['System', 'The model combines the family’s records with special-education law. The device signals that something matters; the app shows what and why.'],
      ['What I built', 'MARA’s UI, from the screen system and marking language to the animated demo, plus five rounds of synthetic persona testing on consent.'],
      ['Next', 'Test with real parents, especially refusals and long silences.'],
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
    skills: ['UX research', 'Information architecture', 'User flows', 'Data visualization', 'Prototyping'],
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
    skills: ['Web design', 'Front-end development', 'Branding', 'Copywriting'],
    tools: ['HTML', 'CSS', 'JavaScript', 'GitHub'],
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
    skills: ['Market research', 'Web scraping', 'Data cleaning', 'NLP', 'Topic modeling', 'Interactive visualization'],
    tools: ['Python', 'pandas', 'JavaScript', 'HTML'],
    oneLiner: 'Using data visualization for market research on running technology.',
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
    skills: ['Material research', 'Speculative design', '3D modeling', 'Illustration'],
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
    skills: ['Medical device design', 'CAD', '3D printing', 'Silicone molding', 'Mechanical testing', 'Animal testing', 'Regulatory research', 'Prototyping', 'Project management'],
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
    skills: ['Wearable design', 'Pneumatic systems', 'Electronics design', 'User research', 'Illustration', 'Project management'],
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
    skills: ['Industrial design', 'CAD', 'Rendering', 'UI/UX design', 'User research', 'Illustration'],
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
  { title: 'Physical computing', ids: ['orbit', 'crowd-signal'] },
  { title: 'Data visualization', ids: ['moving-normal', 'runner-map'] },
  { title: 'UI/UX design', ids: ['mara', 'xcoaching', 'estim-database'] },
  { title: 'Speculative design', ids: ['polycene', 'tangent'] },
  { title: 'Industrial and medical device design', ids: ['cervicinch', 'wiredhug', 'solex'] },
  { title: 'Fine arts', ids: ['fine-arts'] },
];

