/*
 * THE ANALOG ATLAS — global register of analog astronaut mission locations.
 *
 * Each record carries an Analog Fidelity Index score set (see standards.js).
 * `precision` is honest about the coordinate: "exact" means a published or
 * well-attested position for the habitat itself; "approx" means the settlement,
 * valley, crater or campus that hosts it, good to roughly a few kilometres.
 *
 * Corrections and additions are welcome — use the SUBMIT panel on the map, or
 * open a pull request against assets/js/sites.js.
 */

window.ANALOG_SITES = [

/* ─────────────────────────  NORTH AMERICA  ───────────────────────── */
{
  id: 'mdrs', name: 'Mars Desert Research Station', alias: 'MDRS',
  operator: 'The Mars Society', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 38.4065, lon: -110.7919, precision: 'exact',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2001, crew: '6–7', duration: '2–3 weeks (rotating field season)',
  url: 'https://mdrs.marssociety.org/',
  summary:
    "The most used Mars surface analog in the world, on the San Rafael Swell 11 " +
    "km northwest of Hanksville, Utah. Rotating crews run 2 to 3 week missions " +
    "with suits, airlock protocol and daily reports to remote mission support. " +
    "Its crew reports form the largest continuous body of analog operations data " +
    "anywhere.",
  scores: { isolation: 4, environment: 5, duration: 3, eva: 4, comms: 3, closure: 3, ops: 4, science: 4 }
},
{
  id: 'fmars', name: 'Flashline Mars Arctic Research Station', alias: 'FMARS',
  operator: 'The Mars Society', country: 'Canada', flag: '🇨🇦', region: 'North America',
  lat: 75.4313, lon: -89.8234, precision: 'exact',
  env: 'arctic', kind: 'habitat', target: 'Mars', status: 'dormant',
  since: 2000, crew: '6–7', duration: '1 week – 100 days',
  url: 'https://www.marssociety.org/',
  summary:
    "The first Mars analog habitat ever built, placed in 2000 on the rim of the " +
    "Haughton impact crater on Devon Island. Real polar isolation, no evacuation " +
    "for days, and impact geology that is a true planetary analog. The 2007 " +
    "campaign ran four months.",
  scores: { isolation: 5, environment: 5, duration: 3, eva: 4, comms: 3, closure: 3, ops: 4, science: 4 }
},
{
  id: 'hmp', name: 'Haughton–Mars Project Research Station', alias: 'HMP',
  operator: 'Mars Institute / SETI Institute / NASA', country: 'Canada', flag: '🇨🇦', region: 'North America',
  lat: 75.4333, lon: -89.8167, precision: 'approx',
  env: 'crater', kind: 'field', target: 'Moon & Mars', status: 'seasonal',
  since: 1997, crew: '10–40 (field camp)', duration: '4–8 week summer campaigns',
  url: 'https://www.marsinstitute.no/hmp',
  summary:
    "An international field station on the Haughton impact crater, Devon Island, " +
    "running since 1997 with NASA support. Crews test pressurized rovers, drills, " +
    "suits, telemedicine and traverse planning against real Arctic logistics. The " +
    "focus is hardware and operations rather than sealed habitation.",
  scores: { isolation: 5, environment: 5, duration: 3, eva: 4, comms: 3, closure: 2, ops: 4, science: 5 }
},
{
  id: 'hera', name: 'Human Exploration Research Analog', alias: 'HERA',
  operator: 'NASA Johnson Space Center', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 29.5586, lon: -95.0900, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Deep space', status: 'active',
  since: 2014, crew: '4 (6 for short runs)', duration: '30–45 days, up to 6 months capability',
  url: 'https://www.nasa.gov/analogs/hera',
  summary:
    "A three-story sealed habitat inside Building 220 at Johnson Space Center, " +
    "built to isolate the human variables. Crews of four serve 30 to 45 days " +
    "under imposed comms delay, virtual EVAs and continuous physiological " +
    "monitoring. Environmental analogy is near zero, and that is deliberate.",
  scores: { isolation: 5, environment: 1, duration: 4, eva: 1, comms: 5, closure: 2, ops: 5, science: 5 }
},
{
  id: 'chapea', name: 'CHAPEA — Mars Dune Alpha', alias: 'CHAPEA',
  operator: 'NASA Johnson Space Center', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 29.5583, lon: -95.0853, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Mars', status: 'active',
  since: 2023, crew: '4', duration: '378 days (1 Mars-surface year analog)',
  url: 'https://www.nasa.gov/humans-in-space/chapea/',
  summary:
    "A 3D-printed 158 m² habitat by ICON to a Bjarke Ingels Group design, inside " +
    "a hangar at Johnson Space Center with a sand yard for surface EVAs. Crews " +
    "serve a full 378-day Mars year under 22-minute one-way delay. The first " +
    "mission ran June 2023 to July 2024.",
  scores: { isolation: 5, environment: 2, duration: 5, eva: 2, comms: 5, closure: 3, ops: 5, science: 5 }
},
{
  id: 'hiseas', name: 'HI-SEAS', alias: 'Hawaiʻi Space Exploration Analog and Simulation',
  operator: 'International MoonBase Alliance (formerly Univ. of Hawaiʻi / NASA)', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 19.6024, lon: -155.4872, precision: 'exact',
  env: 'volcanic', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2013, crew: '4–6', duration: '1–2 weeks now; historically 4, 8 and 12 months',
  url: 'https://www.hi-seas.org/',
  summary:
    "A solar-powered 11 m dome at 2,500 m on the bare Mauna Loa lava fields. One " +
    "of very few sites with both real Moon and Mars terrain and real " +
    "long-duration isolation. The NASA era ran sealed four, eight and twelve " +
    "month missions under a 20-minute delay. IMBA now runs shorter missions.",
  scores: { isolation: 5, environment: 5, duration: 4, eva: 4, comms: 5, closure: 3, ops: 4, science: 5 }
},
{
  id: 'neemo', name: 'NEEMO — Aquarius Reef Base', alias: 'NEEMO',
  operator: 'NASA / Florida International University', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 25.0378, lon: -80.4519, precision: 'approx',
  env: 'underwater', kind: 'underwater', target: 'Moon & Mars', status: 'active',
  since: 2001, crew: '4–6 aquanauts', duration: '7–21 days',
  url: 'https://www.nasa.gov/mission/neemo/',
  summary:
    "The only undersea research station in the world, 19 m down on Conch Reef off " +
    "Key Largo. NASA has flown astronauts and scientists here as aquanauts since " +
    "2001. Saturation makes the analogy physical: after 24 hours the crew cannot " +
    "surface without decompression, so the habitat is as unforgiving as a " +
    "spacecraft.",
  scores: { isolation: 5, environment: 3, duration: 2, eva: 5, comms: 4, closure: 4, ops: 5, science: 5 }
},
{
  id: 'sam-b2', name: 'SAM — Space Analog for the Moon and Mars', alias: 'SAM',
  operator: 'University of Arizona Biosphere 2', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 32.5786, lon: -110.8515, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2023, crew: '4–6', duration: '3 days – 2 weeks',
  url: 'https://samb2.space/',
  summary:
    "A sealed, pressurized habitat built around the original 1987 Biosphere 2 " +
    "Test Module, with a pressure lung, a four-chamber CO₂ scrubber, hydroponics, " +
    "an airlock and a 280 m² indoor Mars yard. SAM meters and recycles air and " +
    "water instead of rationing them, so it leads every operating analog on " +
    "resource closure.",
  scores: { isolation: 5, environment: 3, duration: 2, eva: 4, comms: 4, closure: 5, ops: 4, science: 5 }
},
{
  id: 'biosphere2', name: 'Biosphere 2 (closure missions)', alias: 'B2',
  operator: 'University of Arizona (originally Space Biospheres Ventures)', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 32.5786, lon: -110.8515, precision: 'exact',
  env: 'chamber', kind: 'historic', target: 'Deep space', status: 'historic',
  since: 1991, crew: '8 / 7', duration: '2 years (1991–93), 6 months (1994)',
  url: 'https://biosphere2.org/',
  summary:
    "The 1.27-hectare sealed glass ecosystem near Oracle, Arizona. Its two crewed " +
    "closures remain the most ambitious closed life-support experiments ever run " +
    "with people inside. Biosphere 2 produced most of what the field knows about " +
    "oxygen decline, food shortfall and crew fracture in a closed system.",
  scores: { isolation: 5, environment: 2, duration: 5, eva: 1, comms: 2, closure: 5, ops: 3, science: 4 }
},
{
  id: 'drats', name: 'Desert RATS — Black Point Lava Flow', alias: 'D-RATS',
  operator: 'NASA', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 35.5330, lon: -111.4200, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Moon & Mars', status: 'seasonal',
  since: 1997, crew: 'varies (2 in rover cabin)', duration: '1–14 days',
  url: 'https://www.nasa.gov/analog-missions/',
  summary:
    "NASA's long-running Arizona field campaign on the Black Point Lava Flow and " +
    "the San Francisco volcanic field. Teams exercise pressurized rover " +
    "prototypes, suit ports, robotic assistants and traverse planning on basalt. " +
    "The 14-day 2010 dual-rover traverse is the reference mobile surface analog.",
  scores: { isolation: 3, environment: 5, duration: 2, eva: 5, comms: 4, closure: 2, ops: 5, science: 5 }
},
{
  id: 'meteor-crater', name: 'Meteor Crater / Barringer field site', alias: 'Meteor Crater',
  operator: 'NASA / USGS Astrogeology (training use)', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 35.0272, lon: -111.0225, precision: 'exact',
  env: 'crater', kind: 'field', target: 'Moon', status: 'active',
  since: 1963, crew: 'training groups', duration: 'days',
  url: 'https://www.usgs.gov/centers/astrogeo-sc',
  summary:
    "Where Apollo astronauts learned to read an impact structure. The Barringer " +
    "Crater and the nearby cinder fields north of Flagstaff include Cinder Lake, " +
    "a training field blasted to match a Ranger image of the Moon. Crews still " +
    "use the area for suited traverse and sampling practice.",
  scores: { isolation: 1, environment: 5, duration: 0, eva: 3, comms: 1, closure: 0, ops: 3, science: 4 }
},
{
  id: 'jsc-rockyard', name: 'JSC Rock Yard & Planetary Analog Terrain', alias: 'Rock Yard',
  operator: 'NASA Johnson Space Center', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 29.5525, lon: -95.0930, precision: 'approx',
  env: 'analog-terrain', kind: 'field', target: 'Moon & Mars', status: 'active',
  since: 1990, crew: 'test teams', duration: 'hours – days',
  url: 'https://www.nasa.gov/reference/jsc-analogs-mockups/',
  summary:
    "The outdoor planetary surface testbed at Johnson Space Center: graded lunar " +
    "and Martian terrain, craters, slopes and boulder fields for rover mobility, " +
    "suited mobility, sample handling and robotics. High engineering value, no " +
    "habitation or isolation.",
  scores: { isolation: 0, environment: 4, duration: 0, eva: 3, comms: 2, closure: 0, ops: 4, science: 4 }
},
{
  id: 'nbl', name: 'Neutral Buoyancy Laboratory', alias: 'NBL',
  operator: 'NASA Johnson Space Center', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 29.5960, lon: -95.1030, precision: 'approx',
  env: 'underwater', kind: 'field', target: 'Deep space', status: 'active',
  since: 1997, crew: '2 suited + dive team', duration: '6-hour runs',
  url: 'https://www.nasa.gov/johnson/neutral-buoyancy-laboratory/',
  summary:
    "A 23-million-liter pool holding full-scale ISS and exploration mockups, " +
    "where astronauts fly pressurized EMU suits at neutral buoyancy for six-hour " +
    "runs. Not a mission analog, but the best EVA workload environment outside " +
    "orbit, and the benchmark for every analog suit.",
  scores: { isolation: 1, environment: 1, duration: 0, eva: 5, comms: 4, closure: 1, ops: 5, science: 4 }
},
{
  id: 'pavilion-lake', name: 'Pavilion Lake Research Project', alias: 'PLRP',
  operator: 'NASA / Canadian Space Agency / academic consortium', country: 'Canada', flag: '🇨🇦', region: 'North America',
  lat: 50.8600, lon: -121.7350, precision: 'approx',
  env: 'underwater', kind: 'field', target: 'Moon & Mars', status: 'historic',
  since: 2008, crew: 'submersible pilots + science backroom', duration: '1–2 week campaigns',
  url: 'https://www.nasa.gov/analog-missions/',
  summary:
    "A science-driven analog in British Columbia using DeepWorker submersibles to " +
    "survey freshwater microbialites. It exercises the real exploration problem: " +
    "one operator, limited bandwidth, a remote science backroom, and traverse " +
    "calls made on incomplete data.",
  scores: { isolation: 2, environment: 3, duration: 2, eva: 4, comms: 4, closure: 1, ops: 5, science: 5 }
},
{
  id: 'mmaars', name: 'MMAARS Martian-Lunar Analog Settlement', alias: 'MMAARS',
  operator: 'Mars Moon Astronautics Academy & Research Science', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 35.0594, lon: -118.1520, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2020, crew: '6–12', duration: '12-day programmes',
  url: 'https://www.mmaars.com/',
  summary:
    "A commercial analog academy running 12-day missions from a Martian-Lunar " +
    "settlement in the Mojave Desert near Mojave Air and Space Port. It teaches a " +
    "multi-level curriculum with austere deployments, medical training and EVA " +
    "skills. Training throughput is its strength, not sealed habitation.",
  scores: { isolation: 3, environment: 4, duration: 2, eva: 3, comms: 2, closure: 2, ops: 3, science: 2 }
},
{
  id: 'mau', name: 'Mars Academy USA — Mars Basecamp', alias: 'MAU',
  operator: 'Mars Academy USA', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 34.4470, lon: -118.3400, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2016, crew: '6–10', duration: '3–12 days',
  url: 'https://marsacademyusa.com/',
  summary:
    "A mobile, modular basecamp training system deployed in Soledad Canyon, " +
    "California and at austere sites worldwide, including the Himalaya and " +
    "Kilimanjaro. It uses simulation-based learning and space-medicine training " +
    "rather than long-duration confinement research.",
  scores: { isolation: 3, environment: 3, duration: 1, eva: 3, comms: 2, closure: 1, ops: 3, science: 2 }
},
{
  id: 'pisces', name: 'PISCES Planetary Analog Test Site', alias: 'PISCES',
  operator: 'Pacific International Space Center for Exploration Systems', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 19.7600, lon: -155.5300, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Moon & Mars', status: 'active',
  since: 2007, crew: 'test teams', duration: 'days – weeks',
  url: 'https://pacificspacecenter.com/',
  summary:
    "The Hawaiʻi County planetary analog program on the Mauna Kea and Mauna Loa " +
    "basalt fields. Teams work on in-situ resource use, regolith construction, " +
    "sintered basalt landing pads and rover trials. Its tephra matches lunar " +
    "regolith chemistry closely and supplies several widely used simulants.",
  scores: { isolation: 2, environment: 5, duration: 1, eva: 3, comms: 2, closure: 1, ops: 4, science: 5 }
},
{
  id: 'jules-lodge', name: "Jules' Undersea Lodge", alias: 'Jules',
  operator: 'Marine Resources Development Foundation', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 25.1230, lon: -80.4160, precision: 'approx',
  env: 'underwater', kind: 'underwater', target: 'Deep space', status: 'active',
  since: 1986, crew: '2–6', duration: '1–100 days',
  url: 'https://jul.com/',
  summary:
    "A small habitat in Emerald Lagoon, Key Largo, that divers can only enter " +
    "underwater. Joseph Dituri stayed 100 days here in 2023, the longest " +
    "continuous human habitation underwater. It hosts isolation, hyperbaric " +
    "physiology and confined-team studies.",
  scores: { isolation: 5, environment: 2, duration: 3, eva: 4, comms: 2, closure: 3, ops: 2, science: 3 }
},
{
  id: 'marinelab', name: 'MarineLab Undersea Laboratory', alias: 'MarineLab',
  operator: 'Marine Resources Development Foundation', country: 'United States', flag: '🇺🇸', region: 'North America',
  lat: 25.1226, lon: -80.4142, precision: 'approx',
  env: 'underwater', kind: 'underwater', target: 'Deep space', status: 'active',
  since: 1984, crew: '3', duration: 'hours – days',
  url: 'https://mrdf.org/',
  summary:
    "The longest continuously operating underwater habitat in the world, at 8 m " +
    "in Emerald Lagoon, Key Largo. It supports education, saturation " +
    "familiarisation and short confined-environment studies, and often prepares " +
    "aquanaut crews before Aquarius-class work.",
  scores: { isolation: 4, environment: 2, duration: 1, eva: 4, comms: 2, closure: 2, ops: 2, science: 2 }
},

/* ─────────────────────────  SOUTH AMERICA  ───────────────────────── */
{
  id: 'habitat-marte', name: 'Habitat Marte', alias: 'Habitat Marte',
  operator: 'Habitat Marte / Universidade Federal do Rio Grande do Norte network', country: 'Brazil', flag: '🇧🇷', region: 'South America',
  lat: -5.7900, lon: -36.0300, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2017, crew: '4–8', duration: '1–15 days',
  url: 'https://www.habitatmarte.com/',
  summary:
    "The most prolific analog station in the Southern Hemisphere, in the " +
    "semi-arid caatinga at Caiçara do Rio do Vento, 100 km from Natal. It has run " +
    "over a hundred short missions on sustainability, hydroponics, aquaponics, " +
    "food systems and education. Its swimming pool doubles as an underwater EVA " +
    "simulator.",
  scores: { isolation: 3, environment: 3, duration: 2, eva: 3, comms: 2, closure: 3, ops: 3, science: 3 }
},
{
  id: 'atacama-arads', name: 'Atacama Desert — ARADS / Yungay', alias: 'Atacama',
  operator: 'NASA Ames / international astrobiology consortium', country: 'Chile', flag: '🇨🇱', region: 'South America',
  lat: -24.0900, lon: -69.9800, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'seasonal',
  since: 2016, crew: 'field teams', duration: '2–4 week campaigns',
  url: 'https://www.nasa.gov/ames/',
  summary:
    "The driest and oldest desert on Earth. Its hyperarid core at Yungay combines " +
    "near-zero water activity, extreme UV, and saline oxidising soils whose " +
    "nitrate and perchlorate chemistry mirrors Martian regolith. ARADS campaigns " +
    "flew a full rover drill and life-detection chain here.",
  scores: { isolation: 3, environment: 5, duration: 2, eva: 2, comms: 2, closure: 1, ops: 4, science: 5 }
},

/* ─────────────────────────  EUROPE  ───────────────────────── */
{
  id: 'lunares', name: 'LunAres Research Station', alias: 'LunAres',
  operator: 'Space Garden / Space is More', country: 'Poland', flag: '🇵🇱', region: 'Europe',
  lat: 53.1799, lon: 16.7420, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2017, crew: '6', duration: '1–4 weeks',
  url: 'https://lunares.space/',
  summary:
    "Built inside a hangar on a former air force base at Piła. LunAres has no " +
    "windows, so crews lose the day and night cycle, and its airlock opens onto " +
    "an enclosed basalt crater for EVA and robotics. Over 40 missions and 230 " +
    "analog astronauts make it the busiest isolation habitat in Europe.",
  scores: { isolation: 5, environment: 2, duration: 3, eva: 3, comms: 3, closure: 3, ops: 4, science: 4 }
},
{
  id: 'aatc', name: 'Analog Astronaut Training Center — Habitat 2.0', alias: 'AATC',
  operator: 'Analog Astronaut Training Center', country: 'Poland', flag: '🇵🇱', region: 'Europe',
  lat: 49.7833, lon: 21.0333, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2018, crew: '2–6', duration: '3–14 days',
  url: 'https://www.astronaut.center/',
  summary:
    "A research-first analog centre at Rzepiennik in southern Poland. It began as " +
    "a 57 m² sensor-instrumented habitat sealed from daylight and added the " +
    "purpose-built Habitat 2.0 in 2023. AATC hosts the EMMPOL series and " +
    "publishes an unusually high rate of space-biology and space-medicine papers " +
    "per mission.",
  scores: { isolation: 5, environment: 1, duration: 2, eva: 3, comms: 3, closure: 3, ops: 4, science: 5 }
},
{
  id: 'astroland-ares', name: 'Astroland — Ares Station', alias: 'Ares Station',
  operator: 'Astroland Interplanetary Agency', country: 'Spain', flag: '🇪🇸', region: 'Europe',
  lat: 43.2500, lon: -3.5670, precision: 'approx',
  env: 'cave', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2018, crew: '3–6', duration: '3–14 days',
  url: 'https://astrolandagency.com/',
  summary:
    "The only permanent subsurface analog station in the world, inside a 1.5 km " +
    "cave near Arredondo, Cantabria. Constant darkness, 11 °C and high humidity " +
    "match what a lunar lava-tube base would present. A five-module Space Center " +
    "at the Cantabria Science and Technology Park supports each crew.",
  scores: { isolation: 5, environment: 4, duration: 2, eva: 3, comms: 3, closure: 3, ops: 3, science: 4 }
},
{
  id: 'esa-caves', name: 'ESA CAVES — Sa Grutta cave system', alias: 'CAVES',
  operator: 'European Space Agency', country: 'Italy', flag: '🇮🇹', region: 'Europe',
  lat: 40.2700, lon: 9.4700, precision: 'approx',
  env: 'cave', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 2011, crew: '6 astronauts', duration: '~2 weeks (6 days underground)',
  url: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Caves',
  summary:
    "The ESA underground behavioural course, run in the Sa Grutta system of the " +
    "Sardinian Supramonte. Astronauts from every ISS partner agency spend days " +
    "underground with no daylight, real physical danger, real comms limits and a " +
    "science traverse to finish. Many rate it the highest-fidelity behavioural " +
    "analog ESA runs.",
  scores: { isolation: 5, environment: 4, duration: 2, eva: 4, comms: 4, closure: 3, ops: 5, science: 4 }
},
{
  id: 'pangaea', name: 'ESA PANGAEA / PANGAEA-X — Lanzarote', alias: 'PANGAEA',
  operator: 'European Space Agency', country: 'Spain', flag: '🇪🇸', region: 'Europe',
  lat: 29.0300, lon: -13.6300, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Moon & Mars', status: 'active',
  since: 2016, crew: '3–6 astronauts + instructors', duration: '2–3 week courses',
  url: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Pangaea',
  summary:
    "The ESA planetary geology field course, taught across the Timanfaya lava " +
    "fields and the volcanic tubes of Lanzarote. Astronauts learn to identify, " +
    "sample and prioritise rocks under exploration constraints. PANGAEA-X opens " +
    "the site to teams testing rovers, drones, instruments and EVA tools.",
  scores: { isolation: 2, environment: 5, duration: 2, eva: 4, comms: 3, closure: 1, ops: 5, science: 5 }
},
{
  id: 'luna-eac', name: 'LUNA Analogue Facility & :envihab', alias: 'LUNA',
  operator: 'ESA European Astronaut Centre / DLR', country: 'Germany', flag: '🇩🇪', region: 'Europe',
  lat: 50.8530, lon: 7.1180, precision: 'approx',
  env: 'analog-terrain', kind: 'field', target: 'Moon', status: 'active',
  since: 2024, crew: 'test crews', duration: 'hours – weeks',
  url: 'https://www.esa.int/About_Us/EAC',
  summary:
    "A 1,000 m² indoor lunar surface at the Cologne campus, filled with EAC-1 " +
    "mare simulant, with a highland dust chamber, variable sun angle, a " +
    "partial-gravity rig and a habitat demonstrator. It sits beside the DLR " +
    ":envihab medical facility and the European Neutral Buoyancy Facility.",
  scores: { isolation: 2, environment: 4, duration: 1, eva: 5, comms: 3, closure: 2, ops: 5, science: 5 }
},
{
  id: 'concordia', name: 'Concordia Station, Dome C', alias: 'White Mars',
  operator: 'IPEV (France) / PNRA (Italy) with ESA', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -75.1000, lon: 123.3333, precision: 'exact',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 2005, crew: '12–16 winter-over', duration: '9 months winter-over',
  url: 'https://blogs.esa.int/concordia/',
  summary:
    "The ESA flagship long-duration analog, 3,233 m up on the Antarctic plateau. " +
    "Hypoxia near 3,800 m, temperatures to −80 °C, four months of unbroken " +
    "darkness, and nine months when no aircraft can reach the station. An ESA " +
    "research doctor winters over each year running immunology, sleep and " +
    "cognition protocols.",
  scores: { isolation: 5, environment: 3, duration: 5, eva: 3, comms: 3, closure: 3, ops: 4, science: 5 }
},
{
  id: 'nek-sirius', name: 'NEK Ground Experimental Complex — SIRIUS / Mars-500', alias: 'NEK',
  operator: 'Institute of Biomedical Problems (IBMP), RAS', country: 'Russia', flag: '🇷🇺', region: 'Europe',
  lat: 55.7100, lon: 37.5700, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Deep space', status: 'active',
  since: 1960, crew: '3–10', duration: '17 days – 520 days',
  url: 'https://www.nasa.gov/about-nek-sirius/',
  summary:
    "The Moscow isolation complex that hosted Mars-500, 520 unbroken days in 2010 " +
    "and 2011 and still the longest isolation experiment ever run. It now hosts " +
    "the SIRIUS series of 17, 120, 240 and 366-day lunar simulations with NASA, " +
    "and holds the deepest longitudinal behavioural dataset in the field.",
  scores: { isolation: 5, environment: 1, duration: 5, eva: 2, comms: 5, closure: 4, ops: 5, science: 5 }
},
{
  id: 'hydronaut', name: 'Hydronaut DeepLab H03 / Little Moon City Prague', alias: 'Hydronaut',
  operator: 'Hydronaut Project / CTU Prague', country: 'Czechia', flag: '🇨🇿', region: 'Europe',
  lat: 50.6167, lon: 15.3167, precision: 'approx',
  env: 'underwater', kind: 'underwater', target: 'Moon', status: 'active',
  since: 2019, crew: '3', duration: 'days – weeks',
  url: 'https://hydronaut.eu/en',
  summary:
    "A 35-tonne, 6 m habitat first sunk in a flooded quarry at Jesenný, later " +
    "redeployed with a mission control centre and EVA tent as the Little Moon " +
    "City complex at the CTU campus in Prague. Aquanauts operate it as though it " +
    "were a lunar lander.",
  scores: { isolation: 5, environment: 2, duration: 2, eva: 4, comms: 3, closure: 3, ops: 4, science: 3 }
},
{
  id: 'asclepios', name: 'Asclepios Missions — Gotthard massif', alias: 'Asclepios',
  operator: 'EPFL Space Center / Asclepios Association', country: 'Switzerland', flag: '🇨🇭', region: 'Europe',
  lat: 46.5560, lon: 8.5670, precision: 'approx',
  env: 'cave', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2021, crew: '6', duration: '1–2 weeks',
  url: 'https://asclepios.ch/',
  summary:
    "A student-run program of unusual rigour, staged inside the Sasso San " +
    "Gottardo fortress deep in the Swiss Alps, with no daylight and a mission " +
    "control at EPFL. The team builds its own analog suits, life-support " +
    "subsystems and EVA hardware, and trains a corps drawn from universities " +
    "across Europe.",
  scores: { isolation: 4, environment: 3, duration: 2, eva: 4, comms: 4, closure: 3, ops: 4, science: 3 }
},
{
  id: 'chill-ice', name: 'CHILL-ICE — Stefánshellir lava tube', alias: 'CHILL-ICE',
  operator: 'ICEE Space / EuroMoonMars / ILEWG', country: 'Iceland', flag: '🇮🇸', region: 'Europe',
  lat: 64.7580, lon: -20.8930, precision: 'approx',
  env: 'cave', kind: 'expedition', target: 'Moon', status: 'seasonal',
  since: 2021, crew: '3 per mission', duration: '3 days (8-hour construction EVA)',
  url: 'https://euromoonmars.space/Chillice/main/',
  summary:
    "Crews deploy and inflate the ECHO habitat inside the Stefánshellir lava tube " +
    "in the Hallmundarhraun field during a single eight-hour EVA, then live in " +
    "it. It is the only recurring mission that tests the first hours of lunar " +
    "lava-tube settlement: arrive, build shelter, survive. Sixteen nations " +
    "contribute science.",
  scores: { isolation: 4, environment: 5, duration: 1, eva: 5, comms: 3, closure: 2, ops: 4, science: 4 }
},
{
  id: 'ola-alqueva', name: 'Alqueva Mars Analog Station — OLA', alias: 'OLA',
  operator: 'Observatório do Lago Alqueva / Dark Sky Alqueva', country: 'Portugal', flag: '🇵🇹', region: 'Europe',
  lat: 38.4400, lon: -7.4700, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2025, crew: '4–6', duration: '1–2 weeks',
  url: 'https://www.olagoalqueva.com/en/worlds-biggest-analog',
  summary:
    "The first analog habitat in Portugal, at the Lake Alqueva Astronomical " +
    "Observatory near Monsaraz. Its operators call it the only permanent open-air " +
    "simulation station in Europe that combines habitation with mission support. " +
    "It hosted the Monsaraz Mars Analog Mission in 2025, with INESC TEC leading " +
    "the science.",
  scores: { isolation: 3, environment: 3, duration: 2, eva: 3, comms: 3, closure: 2, ops: 4, science: 3 }
},
{
  id: 'euromars', name: 'EuroMARS (Krafla)', alias: 'EuroMARS',
  operator: 'The Mars Society', country: 'Iceland', flag: '🇮🇸', region: 'Europe',
  lat: 65.7686, lon: -16.7585, precision: 'approx',
  env: 'volcanic', kind: 'planned', target: 'Mars', status: 'planned',
  since: 2003, crew: '6 (design)', duration: '—',
  url: 'https://www.marssociety.org/',
  summary:
    "The European member of the four-station Mars Analog Research Station " +
    "program, planned for a site by the Krafla rift volcano northeast of Mývatn. " +
    "The shell was fabricated but never deployed, and the project stalled. A " +
    "reminder of how many announced stations never open an airlock.",
  scores: { isolation: 0, environment: 0, duration: 0, eva: 0, comms: 0, closure: 0, ops: 0, science: 0 }
},
{
  id: 'esh-x', name: 'ESH-X portable lunar base simulator', alias: 'ESH-X',
  operator: 'EuroMoonMars / ILEWG / ESTEC', country: 'Netherlands', flag: '🇳🇱', region: 'Europe',
  lat: 52.2200, lon: 4.4200, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon', status: 'active',
  since: 2024, crew: '2–4', duration: 'days',
  url: 'https://euromoonmars.space/',
  summary:
    "ExoSpace-Hab Xpress, a portable lunar base simulator built in the " +
    "EuroMoonMars and ILEWG orbit around ESTEC in Noordwijk. It supports " +
    "research, education, short missions and outreach. It shows the " +
    "analog-in-a-flight-case model that lets institutions without a site run " +
    "credible short missions.",
  scores: { isolation: 3, environment: 1, duration: 1, eva: 2, comms: 3, closure: 1, ops: 3, science: 3 }
},
{
  id: 'mamba', name: 'MaMBA — Moon and Mars Base Analog', alias: 'MaMBA',
  operator: 'ZARM, University of Bremen', country: 'Germany', flag: '🇩🇪', region: 'Europe',
  lat: 53.1050, lon: 8.8540, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2018, crew: '2–4', duration: 'days',
  url: 'https://www.zarm.uni-bremen.de/',
  summary:
    "A functional, modular base demonstrator at the ZARM institute in Bremen. " +
    "Pressure-tight modules carry working laboratory, workshop and greenhouse " +
    "fit-out. It answers how a Moon or Mars base should be laid out and operated, " +
    "not how it should look, and hosts short usability studies.",
  scores: { isolation: 3, environment: 1, duration: 1, eva: 2, comms: 2, closure: 3, ops: 3, science: 4 }
},
{
  id: 'shee', name: 'SHEE — Self-deployable Habitat for Extreme Environments', alias: 'SHEE',
  operator: 'European Commission FP7 consortium (LIQUIFER et al.)', country: 'Spain', flag: '🇪🇺', region: 'Europe',
  lat: 37.6900, lon: -6.5600, precision: 'approx',
  env: 'analog-terrain', kind: 'historic', target: 'Moon & Mars', status: 'historic',
  since: 2015, crew: '2', duration: 'up to 2 weeks',
  url: 'https://cordis.europa.eu/project/id/312747',
  summary:
    "A robotic, self-unfolding two-person habitat built under an EU FP7 grant and " +
    "deployed in the field at Rio Tinto, Spain. SHEE fits standard transport, " +
    "drives to a site, unfolds with no human help and repacks afterwards. The " +
    "strongest European demonstration of the deployable habitat that lunar " +
    "architectures now assume.",
  scores: { isolation: 3, environment: 4, duration: 2, eva: 3, comms: 2, closure: 3, ops: 3, science: 3 }
},
{
  id: 'rio-tinto', name: 'Río Tinto Mars analog', alias: 'Río Tinto',
  operator: 'Centro de Astrobiología (CSIC-INTA) / NASA MARTE / OeWF', country: 'Spain', flag: '🇪🇸', region: 'Europe',
  lat: 37.6900, lon: -6.5600, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'active',
  since: 2003, crew: 'field teams', duration: '1–3 week campaigns',
  url: 'https://cab.inta-csic.es/',
  summary:
    "The acidic, iron-rich and sulphate-rich Tinto river basin in Andalusia, the " +
    "closest terrestrial chemistry to the jarosite sediments Opportunity found at " +
    "Meridiani Planum. It hosted the NASA MARTE drilling project, the SHEE " +
    "deployment and the 2011 Austrian Space Forum simulation.",
  scores: { isolation: 2, environment: 5, duration: 2, eva: 3, comms: 3, closure: 1, ops: 4, science: 5 }
},
{
  id: 'kaunertal', name: 'AMADEE-15 — Kaunertal Glacier', alias: 'Kaunertal',
  operator: 'Austrian Space Forum (OeWF)', country: 'Austria', flag: '🇦🇹', region: 'Europe',
  lat: 46.8600, lon: 10.7300, precision: 'approx',
  env: 'polar', kind: 'expedition', target: 'Mars', status: 'historic',
  since: 2015, crew: '2 suited + ~20 support', duration: '12 days',
  url: 'https://oewf.org/en/amadee-program/',
  summary:
    "The Austrian Space Forum glacier simulation in the Tyrolean Alps. Teams " +
    "tested the Aouda suit simulators, rovers and ice drilling on a " +
    "debris-covered glacier as an analog for Martian mid-latitude ice. It shows " +
    "that site and mission are separable: mission control stayed in Innsbruck.",
  scores: { isolation: 3, environment: 4, duration: 1, eva: 5, comms: 4, closure: 1, ops: 5, science: 4 }
},
{
  id: 'oewf-mcc', name: 'OeWF Mission Control (Innsbruck / MICO-VIE Vienna)', alias: 'OeWF MCC',
  operator: 'Austrian Space Forum (OeWF)', country: 'Austria', flag: '🇦🇹', region: 'Europe',
  lat: 47.2692, lon: 11.4041, precision: 'approx',
  env: 'chamber', kind: 'field', target: 'Mars', status: 'active',
  since: 2010, crew: '30–60 flight controllers', duration: 'campaign-length',
  url: 'https://oewf.org/en/',
  summary:
    "The Austrian Space Forum Mission Support Center in Innsbruck, and the " +
    "MICO-VIE centre in Vienna that ran the 2025 World's Biggest Analog across 16 " +
    "habitats on five continents. Not a habitat, but the node that supplies the " +
    "flight-control discipline, signal delay and remote science that turn camps " +
    "into missions.",
  scores: { isolation: 0, environment: 0, duration: 4, eva: 0, comms: 5, closure: 0, ops: 5, science: 5 }
},
{
  id: 'eras-ims', name: 'ERAS / V-ERAS — European Mars Analog Station', alias: 'ERAS',
  operator: 'Italian Mars Society', country: 'Italy', flag: '🇮🇹', region: 'Europe',
  lat: 45.4642, lon: 9.1900, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Mars', status: 'active',
  since: 2012, crew: '4–6', duration: 'days',
  url: 'https://www.marssociety.it/',
  summary:
    "The Italian Mars Society European Mars Analog Station program and its " +
    "virtual precursor V-ERAS. It combines omnidirectional treadmills, motion " +
    "capture, head-mounted displays and hypogravity simulation to prototype " +
    "layouts and EVA procedures before anyone cuts steel. Here the environment " +
    "itself is synthetic.",
  scores: { isolation: 2, environment: 1, duration: 1, eva: 3, comms: 3, closure: 0, ops: 3, science: 3 }
},
{
  id: 'etna-arches', name: 'Mount Etna — ARCHES / ROBEX demonstration site', alias: 'Etna',
  operator: 'DLR / ESA / Helmholtz consortium', country: 'Italy', flag: '🇮🇹', region: 'Europe',
  lat: 37.7500, lon: 14.9950, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Moon', status: 'seasonal',
  since: 2017, crew: 'robotic teams + operators', duration: '4–6 week campaigns',
  url: 'https://www.dlr.de/',
  summary:
    "The 2,600 m Piano del Lago slopes of Etna, whose basaltic ash and lapilli " +
    "give one of the best lunar surface textures in Europe. The 2022 ARCHES " +
    "campaign flew a mixed robotic team of rover, lander, drone and instruments " +
    "under a lunar relay concept, with human operators supervising from a " +
    "distance.",
  scores: { isolation: 2, environment: 5, duration: 1, eva: 2, comms: 4, closure: 0, ops: 5, science: 5 }
},
{
  id: 'lunark', name: 'LUNARK — Moriusaq, Northern Greenland', alias: 'LUNARK',
  operator: 'SAGA Space Architects', country: 'Greenland', flag: '🇬🇱', region: 'Europe',
  lat: 76.7500, lon: -69.9000, precision: 'approx',
  env: 'arctic', kind: 'historic', target: 'Moon', status: 'historic',
  since: 2020, crew: '2', duration: '61 days',
  url: 'https://saga.dk/projects/lunark',
  summary:
    "Two Danish architects folded an origami habitat that expands 750 % on " +
    "deployment, shipped it to the high Arctic near Moriusaq, and lived in it for " +
    "61 days through hurricane-force winds and −30 °C. It produced peer-reviewed " +
    "findings on circadian lighting and on wellbeing sessions as a " +
    "countermeasure.",
  scores: { isolation: 5, environment: 4, duration: 4, eva: 3, comms: 3, closure: 3, ops: 2, science: 4 }
},
{
  id: 'amase', name: 'AMASE — Arctic Mars Analog Svalbard Expedition', alias: 'AMASE',
  operator: 'Vestfonna Geophysical / NASA / ESA / Norwegian Space Agency', country: 'Norway', flag: '🇳🇴', region: 'Europe',
  lat: 79.4200, lon: 13.3000, precision: 'approx',
  env: 'arctic', kind: 'expedition', target: 'Mars', status: 'historic',
  since: 2003, crew: 'field teams', duration: '2–3 week expeditions',
  url: 'https://www.nasa.gov/',
  summary:
    "Annual ship-based expeditions to Bockfjorden on Svalbard, where carbonate " +
    "globules in Sverrefjell basalt closely match the ALH84001 Mars meteorite. " +
    "Flight instruments including CheMin and SAM, later carried by Curiosity, ran " +
    "blind end-to-end life-detection trials here before launch.",
  scores: { isolation: 4, environment: 5, duration: 2, eva: 3, comms: 3, closure: 1, ops: 4, science: 5 }
},
{
  id: 'ny-alesund', name: 'Ny-Ålesund research settlement', alias: 'Ny-Ålesund',
  operator: 'Kings Bay AS / multinational institutes', country: 'Norway', flag: '🇳🇴', region: 'Europe',
  lat: 78.9250, lon: 11.9300, precision: 'exact',
  env: 'arctic', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 1968, crew: '30–150 seasonal', duration: 'winter-over',
  url: 'https://kingsbay.no/',
  summary:
    "The northernmost permanent civilian settlement in the world, at 79° N on " +
    "Spitsbergen. It supports polar-night isolation, chronobiology and small-team " +
    "behavioural studies with direct spaceflight read-across, plus Arctic " +
    "instrument testing. A found analog rather than a built one.",
  scores: { isolation: 4, environment: 3, duration: 4, eva: 2, comms: 2, closure: 2, ops: 3, science: 4 }
},
{
  id: 'deep-sentinel', name: 'DEEP Sentinel', alias: 'Sentinel',
  operator: 'DEEP', country: 'United Kingdom', flag: '🇬🇧', region: 'Europe',
  lat: 51.6510, lon: -2.6580, precision: 'approx',
  env: 'underwater', kind: 'planned', target: 'Deep space', status: 'planned',
  since: 2027, crew: '6 per module', duration: 'up to 28 days saturation',
  url: 'https://www.deep.com/',
  summary:
    "A modular, recoverable and redeployable saturation habitat under " +
    "construction at a flooded quarry at Tidenham in the Wye Valley, designed for " +
    "six-person crews to 200 m. Its makers market it for spaceflight simulation " +
    "as well as marine science. At scale it would rival Antarctica for " +
    "long-duration confinement.",
  scores: { isolation: 0, environment: 0, duration: 0, eva: 0, comms: 0, closure: 0, ops: 0, science: 0 }
},
{
  id: 'halley', name: 'Halley VI Research Station', alias: 'Halley VI',
  operator: 'British Antarctic Survey (with ESA)', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -75.5667, lon: -25.5167, precision: 'approx',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'seasonal',
  since: 2013, crew: '~13 winter (historically)', duration: '9 months winter-over',
  url: 'https://www.bas.ac.uk/polar-operations/sites-and-facilities/facility/halley/',
  summary:
    "A modular station on skis on the floating Brunt Ice Shelf. ESA uses it as " +
    "the sea-level control for the Concordia hypoxia variable, running two of the " +
    "five Concordia experiments so altitude can be separated from isolation and " +
    "darkness. Winter-over has paused in recent seasons over ice-shelf chasm " +
    "risk.",
  scores: { isolation: 5, environment: 3, duration: 5, eva: 3, comms: 3, closure: 3, ops: 4, science: 5 }
},
{
  id: 'neumayer', name: 'Neumayer Station III', alias: 'Neumayer III',
  operator: 'Alfred Wegener Institute (with DLR/ESA)', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -70.6667, lon: -8.2667, precision: 'approx',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 2009, crew: '9 winter-over', duration: '9 months winter-over',
  url: 'https://www.awi.de/',
  summary:
    "The coastal Antarctic counterpart in the ESA and NASA winter-over program, " +
    "on the Ekström Ice Shelf. It contributes immunology and " +
    "latent-virus-reactivation data alongside Concordia. It also hosts EDEN ISS, " +
    "the DLR greenhouse that has grown fresh crops through several Antarctic " +
    "winters.",
  scores: { isolation: 5, environment: 3, duration: 5, eva: 3, comms: 3, closure: 4, ops: 4, science: 5 }
},
{
  id: 'vostok', name: 'Vostok Station', alias: 'Vostok',
  operator: 'Russian Antarctic Expedition', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -78.4645, lon: 106.8339, precision: 'exact',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 1957, crew: '~13 winter-over', duration: '12 months',
  url: 'https://www.aari.ru/',
  summary:
    "The coldest inhabited place on Earth, at 3,488 m on the East Antarctic " +
    "plateau. A year here combines hypobaric hypoxia, hypokinesia and near-total " +
    "isolation. Russian physiological programs frame Vostok as an analog for a " +
    "future lunar base and track adaptation across a full annual cycle.",
  scores: { isolation: 5, environment: 3, duration: 5, eva: 2, comms: 2, closure: 3, ops: 3, science: 4 }
},
{
  id: 'south-pole', name: 'Amundsen–Scott South Pole Station', alias: 'South Pole',
  operator: 'United States Antarctic Program (NSF)', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -90.0000, lon: 0.0000, precision: 'exact',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 1956, crew: '~45 winter-over', duration: '8.5 months winter-over',
  url: 'https://www.nsf.gov/geo/opp/support/southp.jsp',
  summary:
    "The canonical NASA behavioural-health analog: 8.5 months of winter at 2,835 " +
    "m when no aircraft can land. It produced the winter-over syndrome " +
    "literature, including the third-quarter effect, sleep and thyroid disruption " +
    "and cognitive slowing, which still sets expectations for Mars transit crews.",
  scores: { isolation: 5, environment: 2, duration: 5, eva: 2, comms: 3, closure: 3, ops: 4, science: 5 }
},
{
  id: 'mcmurdo', name: 'McMurdo Station', alias: 'McMurdo',
  operator: 'United States Antarctic Program (NSF)', country: 'Antarctica', flag: '🇦🇶', region: 'Antarctica',
  lat: -77.8419, lon: 166.6863, precision: 'exact',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 1956, crew: '150 winter / 1,000 summer', duration: '6–12 months',
  url: 'https://www.usap.gov/',
  summary:
    "The Antarctic logistics hub and the gateway to the Dry Valleys, themselves a " +
    "premier cold-desert Mars analog with permafrost, ice-cemented ground and " +
    "endolithic communities. As a station McMurdo is a large-community analog, " +
    "useful for logistics, medicine and supply chains rather than small-crew " +
    "confinement.",
  scores: { isolation: 4, environment: 4, duration: 4, eva: 2, comms: 2, closure: 1, ops: 4, science: 5 }
},

/* ─────────────────────────  MIDDLE EAST & AFRICA  ───────────────────────── */
{
  id: 'd-mars', name: 'D-MARS — Desert Mars Analog Ramon Station', alias: 'D-MARS',
  operator: 'D-MARS / Israel Space Agency', country: 'Israel', flag: '🇮🇱', region: 'Middle East',
  lat: 30.5900, lon: 34.8000, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2017, crew: '4–6 "ramonauts"', duration: '4 days – 1 month',
  url: 'https://www.d-mars.org/',
  summary:
    "A habitat in the Makhtesh Ramon erosion crater in the Negev, chosen for " +
    "Mars-like landforms, extreme aridity and isolation. D-MARS runs its own " +
    "seasons and hosted the month-long AMADEE-20 in October 2021, with Aouda " +
    "suits, rovers and a Vienna mission control on a 10-minute delay.",
  scores: { isolation: 4, environment: 5, duration: 3, eva: 4, comms: 4, closure: 2, ops: 5, science: 4 }
},
{
  id: 'petra-wadi-rum', name: 'PETRA Analog Habitat — Wadi Rum', alias: 'PETRA',
  operator: 'Jordan Space Research Initiative (JSRI)', country: 'Jordan', flag: '🇯🇴', region: 'Middle East',
  lat: 29.5760, lon: 35.4200, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2024, crew: '4–6', duration: '1–2 weeks',
  url: 'https://www.jsri.space/analog-missions',
  summary:
    "The flagship Jordanian program in the red sandstone desert of Wadi Rum, a " +
    "landscape that has doubled for Mars in several films. PETRA-1 in 2024 was " +
    "the first analog mission in the country. PETRA-2 flew in the 2025 World's " +
    "Biggest Analog with the first all-Arab female crew, from Jordan and " +
    "Palestine.",
  scores: { isolation: 4, environment: 5, duration: 2, eva: 3, comms: 4, closure: 2, ops: 4, science: 3 }
},
{
  id: 'mena-wadi-rum', name: 'MENA Analog Habitat — Wadi Rum', alias: 'MENA-00-WR',
  operator: 'MENA Engineering Education and Training', country: 'Jordan', flag: '🇯🇴', region: 'Middle East',
  lat: 29.5900, lon: 35.4300, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2025, crew: '4–8', duration: '1–2 weeks',
  url: 'https://menaorg.com/analog-mission-2025',
  summary:
    "The second Wadi Rum habitat, and the first analog station designed and " +
    "operated inside the Arab region. It runs the MENA-00-WR pilot simulation " +
    "with scientists, engineers, educators and analog astronauts, alongside a " +
    "regional STEM mandate.",
  scores: { isolation: 4, environment: 5, duration: 2, eva: 3, comms: 3, closure: 2, ops: 3, science: 3 }
},
{
  id: 'amadee18-oman', name: 'AMADEE-18 / Space Habitat Center — Dhofar', alias: 'Dhofar',
  operator: 'Austrian Space Forum / Oman Astronomical Society / Zone 88', country: 'Oman', flag: '🇴🇲', region: 'Middle East',
  lat: 18.1300, lon: 55.1800, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'active',
  since: 2018, crew: '5 analog astronauts + ~100 support', duration: '4 weeks',
  url: 'https://oewf.org/en/amadee-program/',
  summary:
    "The Dhofar gravel plains near Marmul hosted AMADEE-18, a four-week Mars " +
    "field simulation with about 20 experiments, 25 contributing nations and a " +
    "full Aouda suit EVA program under Innsbruck control. Oman has since built " +
    "the Space Habitat Center at Zone 88 and hosted a 2025 habitat.",
  scores: { isolation: 4, environment: 5, duration: 3, eva: 5, comms: 4, closure: 2, ops: 5, science: 5 }
},
{
  id: 'amadee24-armash', name: 'AMADEE-24 Mars Analog Station — Armash', alias: 'Armash',
  operator: 'Austrian Space Forum / Armenia Aerospace Agency', country: 'Armenia', flag: '🇦🇲', region: 'Middle East',
  lat: 39.8900, lon: 44.7800, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'active',
  since: 2024, crew: '6 analog astronauts', duration: '4 weeks',
  url: 'https://oewf.org/en/amadee-24/',
  summary:
    "The village of Armash in Ararat Province was chosen for AMADEE-24 on " +
    "geological and topographic grounds. Six analog astronauts from five " +
    "countries served a month in isolation while Vienna ran flight control on a " +
    "Mars-representative delay. Armenia hosted a habitat again in 2025.",
  scores: { isolation: 4, environment: 4, duration: 3, eva: 5, comms: 5, closure: 2, ops: 5, science: 5 }
},
{
  id: 'oaseas', name: 'OASEAS — Omni-Africa Space Exploration Analog Simulation', alias: 'OASEAS',
  operator: 'Mars Society Kenya', country: 'Kenya', flag: '🇰🇪', region: 'Africa',
  lat: 3.0000, lon: 37.3000, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2024, crew: '4–6', duration: '1–2 weeks',
  url: 'https://kenyamarssociety.org/',
  summary:
    "The first dedicated analog habitat program in Africa, in the Chalbi Desert " +
    "of northern Kenya, a remote lava and salt-pan landscape. Its research covers " +
    "robotics, water and waste, agri-technology and habitat architecture. It " +
    "qualified as an intermediate habitat in the 2025 World's Biggest Analog.",
  scores: { isolation: 4, environment: 4, duration: 2, eva: 3, comms: 3, closure: 2, ops: 3, science: 3 }
},
{
  id: 'mars-science-city', name: 'Mars Science City', alias: 'MSC',
  operator: 'Mohammed Bin Rashid Space Centre', country: 'United Arab Emirates', flag: '🇦🇪', region: 'Middle East',
  lat: 25.1300, lon: 55.4500, precision: 'approx',
  env: 'analog-terrain', kind: 'planned', target: 'Mars', status: 'planned',
  since: 2017, crew: '—', duration: 'up to 1 year (design intent)',
  url: 'https://www.mbrsc.ae/',
  summary:
    "The announced AED 500 m Martian city in Dubai: 3D-printed structures, " +
    "biodomes, a space robotics laboratory and a habitat for long-duration " +
    "simulation. It remains in design and relocation, so no crew has flown. " +
    "Meanwhile the UAE Analog Program flies Emirati crew inside NASA HERA.",
  scores: { isolation: 0, environment: 0, duration: 0, eva: 0, comms: 0, closure: 0, ops: 0, science: 0 }
},
{
  id: 'danakil', name: 'Danakil Depression / Dallol', alias: 'Danakil',
  operator: 'Europlanet / international astrobiology teams', country: 'Ethiopia', flag: '🇪🇹', region: 'Africa',
  lat: 14.2417, lon: 40.3000, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Mars', status: 'seasonal',
  since: 2016, crew: 'field teams', duration: '1–2 week campaigns',
  url: 'https://www.europlanet-society.org/',
  summary:
    "Hyperacidic, hypersaline, iron-rich brine pools 125 m below sea level and " +
    "above 45 °C. This is the closest terrestrial match to the polyextreme " +
    "chemistry inferred for parts of early Mars, and a Europlanet field analog " +
    "for habitability limits and biosignature preservation. Pure science, extreme " +
    "logistics.",
  scores: { isolation: 3, environment: 5, duration: 1, eva: 2, comms: 1, closure: 0, ops: 3, science: 5 }
},

/* ─────────────────────────  ASIA & OCEANIA  ───────────────────────── */
{
  id: 'yuegong', name: 'Yuegong-1 (Lunar Palace 1)', alias: '月宫一号',
  operator: 'Beihang University', country: 'China', flag: '🇨🇳', region: 'Asia',
  lat: 39.9800, lon: 116.3450, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Moon', status: 'active',
  since: 2014, crew: '4', duration: '105 days, 370 days',
  url: 'https://www.buaa.edu.cn/',
  summary:
    "A 160 m² sealed bioregenerative life-support facility in Beijing with two " +
    "plant cabins and a living cabin, the third such system ever built. Its 2017 " +
    "and 2018 run kept four students inside for 370 days in closed material " +
    "cycles, a world record and the strongest closure result since Biosphere 2.",
  scores: { isolation: 5, environment: 1, duration: 5, eva: 1, comms: 3, closure: 5, ops: 4, science: 5 }
},
{
  id: 'mars-base-1', name: 'Mars Base 1 Camp', alias: 'Mars Base 1',
  operator: 'C-Space (with China Astronaut Research and Training Center support)', country: 'China', flag: '🇨🇳', region: 'Asia',
  lat: 38.4500, lon: 102.1000, precision: 'approx',
  env: 'desert', kind: 'habitat', target: 'Mars', status: 'active',
  since: 2019, crew: 'visitor groups', duration: '1–5 days',
  url: 'http://www.c-space.cn/',
  summary:
    "A 67 km² Mars-themed base in the Gobi outside Jinchang, Gansu, with a domed " +
    "habitat, EVA suits, rovers and survival scenarios, built with support from " +
    "the China Astronaut Research and Training Center. Its designers call it " +
    "educational and tourism-facing: real terrain fidelity, low mission fidelity.",
  scores: { isolation: 2, environment: 4, duration: 1, eva: 2, comms: 1, closure: 1, ops: 2, science: 1 }
},
{
  id: 'qaidam', name: 'Qaidam Basin / Lenghu Mars analog', alias: 'Qaidam',
  operator: 'Chinese Academy of Sciences / Qinghai provincial programmes', country: 'China', flag: '🇨🇳', region: 'Asia',
  lat: 38.7500, lon: 93.3300, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'active',
  since: 2018, crew: 'field teams', duration: 'campaigns',
  url: 'https://www.cas.cn/',
  summary:
    "A hyperarid basin at 2,700 to 3,000 m on the Tibetan Plateau, with yardangs, " +
    "playa evaporites and wind-carved terrain. Chinese literature cites it as the " +
    "best Mars surface analog in the country, and teams use it for rover trials, " +
    "spectroscopy ground-truthing and site selection near Lenghu.",
  scores: { isolation: 3, environment: 5, duration: 1, eva: 2, comms: 2, closure: 0, ops: 3, science: 4 }
},
{
  id: 'hab1-ladakh', name: 'Hab-1 Analog Mission — Leh, Ladakh', alias: 'Hab-1',
  operator: 'ISRO Human Spaceflight Centre / AAKA Space Studio / IIT Bombay / Univ. of Ladakh', country: 'India', flag: '🇮🇳', region: 'Asia',
  lat: 34.1642, lon: 77.5848, precision: 'approx',
  env: 'altitude', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2024, crew: '1–4', duration: '3 weeks (first mission)',
  url: 'https://www.isro.gov.in/',
  summary:
    "The first analog space mission in India, opened on 1 November 2024 at Leh. A " +
    "compact inflatable habitat carries hydroponics, a galley and sanitation, at " +
    "over 3,500 m where oxygen partial pressure is about 40 % of sea level. " +
    "Hypoxia, cold desert terrain and permafrost combine here as they do at few " +
    "sites.",
  scores: { isolation: 4, environment: 5, duration: 3, eva: 3, comms: 3, closure: 3, ops: 3, science: 3 }
},
{
  id: 'tso-kar', name: 'Tso Kar & Changthang Mars analog terrain', alias: 'Tso Kar',
  operator: 'Indian academic consortia / Univ. of Ladakh', country: 'India', flag: '🇮🇳', region: 'Asia',
  lat: 33.3200, lon: 78.0000, precision: 'approx',
  env: 'altitude', kind: 'field', target: 'Mars', status: 'seasonal',
  since: 2016, crew: 'field teams', duration: 'weeks',
  url: 'https://www.isro.gov.in/',
  summary:
    "High-altitude saline lake basins and permafrost on the Changthang plateau " +
    "above 4,500 m. Teams study hypersaline brines, sulphate and carbonate " +
    "mineralogy and cold-desert microbes as a Martian analog. This is the " +
    "field-science counterpart to the Hab-1 habitation work further north.",
  scores: { isolation: 4, environment: 5, duration: 2, eva: 2, comms: 1, closure: 0, ops: 2, science: 4 }
},
{
  id: 'ceef-rokkasho', name: 'CEEF — Closed Ecology Experiment Facilities', alias: 'CEEF',
  operator: 'Institute for Environmental Sciences', country: 'Japan', flag: '🇯🇵', region: 'Asia',
  lat: 40.9600, lon: 141.3700, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Deep space', status: 'historic',
  since: 1998, crew: '2', duration: 'up to 2 weeks closure',
  url: 'https://www.ies.or.jp/',
  summary:
    "The Japanese materially closed ecosystem at Rokkasho, Aomori: closed " +
    "plantation, animal and habitation modules cycling carbon, water and nitrogen " +
    "with humans and goats inside. Built for radionuclide-transfer research, it " +
    "is one of very few facilities to have demonstrated near-complete closure " +
    "with a crew.",
  scores: { isolation: 4, environment: 1, duration: 2, eva: 0, comms: 2, closure: 5, ops: 3, science: 4 }
},
{
  id: 'adama-adelaide', name: 'ADAMA Mission — Adelaide', alias: 'ADAMA',
  operator: 'University of Adelaide / ICEE Space', country: 'Australia', flag: '🇦🇺', region: 'Oceania',
  lat: -34.9200, lon: 138.6040, precision: 'approx',
  env: 'chamber', kind: 'habitat', target: 'Moon & Mars', status: 'active',
  since: 2025, crew: '4–6', duration: '2 weeks',
  url: 'https://www.adelaide.edu.au/',
  summary:
    "The first analogue space mission in Australia, flown by the University of " +
    "Adelaide with ICEE Space in the 2025 World's Biggest Analog. A university " +
    "habitat ran the common experiment set under Vienna coordination, and seeded " +
    "a permanent Australian analog capability.",
  scores: { isolation: 3, environment: 1, duration: 2, eva: 2, comms: 4, closure: 2, ops: 4, science: 3 }
},
{
  id: 'mars-oz', name: 'MARS-Oz / Mars Arkaroola Research Station', alias: 'MARS-Oz',
  operator: 'Mars Society Australia', country: 'Australia', flag: '🇦🇺', region: 'Oceania',
  lat: -30.3400, lon: 139.3400, precision: 'approx',
  env: 'desert', kind: 'planned', target: 'Mars', status: 'planned',
  since: 2001, crew: '6 (design)', duration: '—',
  url: 'https://www.marssociety.org.au/project/mars-oz',
  summary:
    "A long-planned two-module horizontal-lander station on the Arkaroola reserve " +
    "in the northern Flinders Ranges, chosen after a formal site study for its " +
    "ancient, deeply weathered, vegetation-poor terrain. Mars Society Australia " +
    "has run expeditions in the region for two decades. The station remains " +
    "unbuilt.",
  scores: { isolation: 0, environment: 0, duration: 0, eva: 0, comms: 0, closure: 0, ops: 0, science: 0 }
},
{
  id: 'bios-3', name: 'BIOS-3', alias: 'BIOS-3',
  operator: 'Institute of Biophysics, Krasnoyarsk', country: 'Russia', flag: '🇷🇺', region: 'Asia',
  lat: 56.0100, lon: 92.8500, precision: 'approx',
  env: 'chamber', kind: 'historic', target: 'Deep space', status: 'historic',
  since: 1972, crew: '2–3', duration: 'up to 180 days',
  url: 'http://www.ibp.ru/',
  summary:
    "The Soviet closed ecological system in Krasnoyarsk: 315 m³ underground, with " +
    "phytotrons growing wheat and vegetables under xenon lamps. Crews of three " +
    "closed air and water almost completely and reached about 80 % food closure " +
    "over runs up to six months, decades before Biosphere 2.",
  scores: { isolation: 5, environment: 1, duration: 4, eva: 0, comms: 2, closure: 5, ops: 3, science: 4 }
},
{
  id: 'star-city-hydrolab', name: 'Gagarin Cosmonaut Training Center Hydrolab', alias: 'Star City',
  operator: 'GCTC / Roscosmos', country: 'Russia', flag: '🇷🇺', region: 'Europe',
  lat: 55.8790, lon: 38.1180, precision: 'approx',
  env: 'underwater', kind: 'field', target: 'Deep space', status: 'active',
  since: 1980, crew: '2 suited + dive team', duration: '4–6 hour runs',
  url: 'http://www.gctc.ru/',
  summary:
    "The 5,000 m³ neutral-buoyancy hydrolaboratory at Star City, with full-scale " +
    "Russian segment mockups, where Orlan-suited cosmonauts rehearse EVAs. With " +
    "the Houston NBL and the ESA facility in Cologne it forms the global " +
    "neutral-buoyancy triad, the best EVA workload analog anywhere.",
  scores: { isolation: 1, environment: 1, duration: 0, eva: 5, comms: 4, closure: 1, ops: 5, science: 3 }
},

/* ─────────────────────────  FIELD ANALOG SITES & EXPEDITION CAMPAIGNS  ───────────────────────── */
{
  id: 'dachstein', name: 'Dachstein Giant Ice Cave — Mars2012', alias: 'Dachstein',
  operator: 'Austrian Space Forum (OeWF)', country: 'Austria', flag: '🇦🇹', region: 'Europe',
  lat: 47.5350, lon: 13.6100, precision: 'approx',
  env: 'cave', kind: 'expedition', target: 'Mars', status: 'historic',
  since: 2012, crew: '2 suited + ~60 support', duration: '5 days',
  url: 'https://oewf.org/en/amadee-program/',
  summary:
    "The first of the large Austrian Space Forum simulations, staged in the ice " +
    "caves of the Dachstein massif. Subsurface ice stood in for Martian ground " +
    "ice, with the Aouda.X suit, rovers and a full Innsbruck mission control on " +
    "delay. It set the template later used in Morocco, Oman, Israel and Armenia.",
  scores: { isolation: 3, environment: 4, duration: 1, eva: 5, comms: 4, closure: 1, ops: 5, science: 4 }
},
{
  id: 'erfoud', name: 'Mars2013 — Erfoud, Northern Sahara', alias: 'Erfoud',
  operator: 'Austrian Space Forum / Ibn Battuta Centre', country: 'Morocco', flag: '🇲🇦', region: 'Africa',
  lat: 31.4300, lon: -4.2300, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'historic',
  since: 2013, crew: '3 suited + ~100 support', duration: '4 weeks',
  url: 'https://oewf.org/en/amadee-program/',
  summary:
    "A four-week Mars field simulation on the Saharan hamada near Erfoud, with 19 " +
    "experiments from 23 nations, suited EVAs, rover traverses and a 10-minute " +
    "one-way delay to Innsbruck. The surrounding Ibn Battuta Centre field sites " +
    "remain a standing European reference terrain.",
  scores: { isolation: 4, environment: 5, duration: 3, eva: 5, comms: 4, closure: 1, ops: 5, science: 5 }
},
{
  id: 'askja', name: 'Askja & Holuhraun lava fields', alias: 'Askja',
  operator: 'Multiple (NASA Apollo era; ESA/academic today)', country: 'Iceland', flag: '🇮🇸', region: 'Europe',
  lat: 65.0300, lon: -16.7500, precision: 'approx',
  env: 'volcanic', kind: 'field', target: 'Moon & Mars', status: 'seasonal',
  since: 1965, crew: 'field teams', duration: 'days – weeks',
  url: 'https://en.vedur.is/',
  summary:
    "The Icelandic highland where Apollo astronauts trained in 1965 and 1967. " +
    "Fresh basaltic lava, tephra, glaciofluvial outwash and hydrothermal systems " +
    "still serve as Moon and Mars terrain for rover trials, spectral " +
    "ground-truthing and geology field courses.",
  scores: { isolation: 4, environment: 5, duration: 1, eva: 3, comms: 2, closure: 0, ops: 3, science: 5 }
},
{
  id: 'mistastin', name: 'Mistastin Lake impact structure', alias: 'Mistastin',
  operator: 'Canadian Space Agency / Western University', country: 'Canada', flag: '🇨🇦', region: 'North America',
  lat: 55.8830, lon: -63.3000, precision: 'approx',
  env: 'crater', kind: 'field', target: 'Moon', status: 'seasonal',
  since: 2009, crew: 'field teams', duration: '1–3 week campaigns',
  url: 'https://www.asc-csa.gc.ca/',
  summary:
    "A 28 km impact crater in remote Labrador whose anorthositic target rock is " +
    "the closest match on Earth to a lunar highland impact. Teams train crews to " +
    "recognise impact melt, study sampling strategy, and measure what a suited " +
    "geologist can finish in a timed traverse.",
  scores: { isolation: 5, environment: 5, duration: 2, eva: 4, comms: 2, closure: 1, ops: 4, science: 5 }
},
{
  id: 'sudbury', name: 'Sudbury impact structure', alias: 'Sudbury',
  operator: 'Canadian Space Agency / academic consortia', country: 'Canada', flag: '🇨🇦', region: 'North America',
  lat: 46.6000, lon: -81.1830, precision: 'approx',
  env: 'crater', kind: 'field', target: 'Moon & Mars', status: 'active',
  since: 2000, crew: 'training groups', duration: 'days',
  url: 'https://www.asc-csa.gc.ca/',
  summary:
    "One of the largest and best-exposed impact structures on Earth, and the " +
    "standing CSA field classroom for impact geology, breccia interpretation and " +
    "rover science operations. CanMars-style simulated missions run here with a " +
    "blind science team working only from downlinked data.",
  scores: { isolation: 1, environment: 4, duration: 0, eva: 2, comms: 4, closure: 0, ops: 4, science: 5 }
},
{
  id: 'tuz-golu', name: 'Tuz Gölü calibration site', alias: 'Tuz Gölü',
  operator: 'ESA / TÜBİTAK', country: 'Türkiye', flag: '🇹🇷', region: 'Middle East',
  lat: 38.7800, lon: 33.3800, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'active',
  since: 2009, crew: 'instrument teams', duration: 'days',
  url: 'https://www.esa.int/',
  summary:
    "A vast, flat, seasonally dry salt lake on the Anatolian plateau, used as a " +
    "radiometric and spectral calibration target and as an evaporite analog for " +
    "Martian playa and sulphate deposits. Not a crewed analog but an instrument " +
    "analog, and one of few with formal international standing.",
  scores: { isolation: 1, environment: 4, duration: 0, eva: 0, comms: 1, closure: 0, ops: 3, science: 4 }
},
{
  id: 'jaxa-isolation', name: 'JAXA Closed Environment Isolation Facility', alias: 'Tsukuba',
  operator: 'Japan Aerospace Exploration Agency', country: 'Japan', flag: '🇯🇵', region: 'Asia',
  lat: 36.0650, lon: 140.1300, precision: 'approx',
  env: 'chamber', kind: 'chamber', target: 'Deep space', status: 'active',
  since: 2009, crew: '6–10', duration: '1–2 weeks',
  url: 'https://humans-in-space.jaxa.jp/en/',
  summary:
    "The isolation chamber at Tsukuba Space Center, used in JAXA astronaut " +
    "selection and in behavioural research. Candidate groups live under " +
    "continuous observation and receive deliberately ambiguous tasks that require " +
    "cooperation. Small volume, high observation, narrow and effective focus on " +
    "team behaviour.",
  scores: { isolation: 5, environment: 0, duration: 2, eva: 0, comms: 3, closure: 2, ops: 4, science: 4 }
},
{
  id: 'summit-greenland', name: 'Summit Station, Greenland Ice Sheet', alias: 'Summit',
  operator: 'US National Science Foundation', country: 'Greenland', flag: '🇬🇱', region: 'Europe',
  lat: 72.5796, lon: -38.4592, precision: 'exact',
  env: 'polar', kind: 'expedition', target: 'Deep space', status: 'active',
  since: 1989, crew: '5 winter / 40 summer', duration: 'up to 6 months',
  url: 'https://geosummit.org/',
  summary:
    "A five-person winter crew at 3,216 m on the Greenland ice sheet, isolated " +
    "for months. It is the northern counterpart to Antarctic winter-over analogs, " +
    "and supports small-team confinement, cold-weather medicine and " +
    "remote-logistics research relevant to polar lunar outposts.",
  scores: { isolation: 5, environment: 3, duration: 4, eva: 2, comms: 2, closure: 2, ops: 3, science: 3 }
},
{
  id: 'proteus', name: 'PROTEUS underwater research station', alias: 'PROTEUS',
  operator: 'Fabien Cousteau Ocean Learning Center', country: 'Curaçao', flag: '🇨🇼', region: 'South America',
  lat: 12.1224, lon: -68.9500, precision: 'approx',
  env: 'underwater', kind: 'planned', target: 'Deep space', status: 'planned',
  since: 2028, crew: '12', duration: 'up to 30 days',
  url: 'https://fabiencousteauolc.org/proteus',
  summary:
    "A proposed 370 m² two-storey habitat on stilts at about 20 m off Curaçao, " +
    "planned with a video studio, laboratories and a moon pool. If built it would " +
    "be the largest saturation habitat ever operated, and an obvious platform for " +
    "long-duration confinement and EVA-analog research.",
  scores: { isolation: 0, environment: 0, duration: 0, eva: 0, comms: 0, closure: 0, ops: 0, science: 0 }
},
{
  id: 'la-joya', name: 'Pampas de La Joya', alias: 'La Joya',
  operator: 'Universidad Católica de Santa María / international teams', country: 'Peru', flag: '🇵🇪', region: 'South America',
  lat: -16.7000, lon: -71.9000, precision: 'approx',
  env: 'desert', kind: 'field', target: 'Mars', status: 'seasonal',
  since: 2004, crew: 'field teams', duration: 'days – weeks',
  url: 'https://www.ucsm.edu.pe/',
  summary:
    "A hyperarid Peruvian desert plain with almost no organic content and " +
    "oxidising soils. Teams sampled it repeatedly as a Mars soil analog after the " +
    "Viking labelled-release controversy, and use it to test the detection limits " +
    "of organic-analysis instruments near the edge of habitability.",
  scores: { isolation: 3, environment: 5, duration: 1, eva: 1, comms: 1, closure: 0, ops: 2, science: 4 }
}

];
