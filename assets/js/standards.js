/*
 * ANALOG FIDELITY INDEX (AFI) v1.0
 *
 * Open scoring model for terrestrial analog astronaut missions.
 * Informed by analogstandards.space, the IGSA-STD-1 standard (2023) and the
 * EFCSA fidelity classification in Frontiers in Space Technologies — but an
 * independent rubric. NOT an official IGSA or analogstandards.space score.
 *
 * Eight criteria, each 0-5 against published anchors, combined as a weighted
 * mean on 0-100. Weights are adjustable in the UI.
 */

window.AFI = (function () {
  'use strict';

  var CRITERIA = [
    {
      key: 'isolation',
      code: 'ISO',
      name: 'Isolation & Confinement',
      weight: 0.15,
      short: 'How completely is the crew cut off?',
      detail:
        'Windows, unscripted contact, distance from rescue, volume per crew ' +
        'member, and whether the crew can simply walk out. The most ' +
        'transferable stressor between Earth and spaceflight, and the core of ' +
        'every ICE (Isolated, Confined, Extreme) study.',
      anchors: [
        '0 — Day visitors; crew goes home at night.',
        '1 — Residential but permeable; public and press walk in.',
        '2 — Remote or gated, but crew leaves sim regularly.',
        '3 — Continuous confinement, scheduled contact, rescue hours away.',
        '4 — Sealed or windowless, no unscripted contact, rescue >1 day.',
        '5 — Physically unable to leave; rescue impossible for weeks or months.'
      ]
    },
    {
      key: 'environment',
      code: 'ENV',
      name: 'Environmental & Geological Analogy',
      weight: 0.12,
      short: 'Does the ground outside match the target body?',
      detail:
        'Basalt or regolith substrate, impact structures, lava tubes, hyperarid ' +
        'or permafrost soils, no vegetation, hostile ambient conditions. A steel ' +
        'chamber in a car park scores low here whatever its psychology ' +
        'programme achieves.',
      anchors: [
        '0 — Indoors; no exterior analog terrain.',
        '1 — Generic outdoor site; reads as ordinary Earth.',
        '2 — Regolith yard or sandbox beside a building.',
        '3 — Barren terrain with limited geologic relevance.',
        '4 — Recognised analog geology used by instrument teams.',
        '5 — Reference-grade terrain used to validate flight hardware.'
      ]
    },
    {
      key: 'duration',
      code: 'DUR',
      name: 'Duration & Mission Continuity',
      weight: 0.15,
      short: 'Long enough for the interesting things to break?',
      detail:
        'Group dynamics, circadian drift, the third-quarter effect, microbial ' +
        'succession and hardware wear each have a timescale. Under two weeks an ' +
        'analog measures novelty. Past two months it starts measuring the real ' +
        'thing. A mission that pauses each weekend is not a long mission.',
      anchors: [
        '0 — Hours to one night.',
        '1 — 2–6 days.',
        '2 — 1–2 weeks.',
        '3 — 2–6 weeks unbroken.',
        '4 — 2–6 months unbroken.',
        '5 — 6 months to over a year unbroken.'
      ]
    },
    {
      key: 'eva',
      code: 'EVA',
      name: 'EVA & Suit Simulation',
      weight: 0.12,
      short: 'Do excursions cost what a spacewalk costs?',
      detail:
        'Airlock or prebreathe protocol, suit mass, restricted field of view, ' +
        'glove penalty, finite consumables, a hard walk-back limit, buddy rules, ' +
        'suited science on a timeline. Neutral-buoyancy and saturation diving ' +
        'score high because the environment enforces the penalty itself.',
      anchors: [
        '0 — No EVA concept; the crew walks outside.',
        '1 — Costume only; no operational constraint.',
        '2 — Analog suit and airlock ritual; limited task realism.',
        '3 — Weighted suit, airlock protocol, timed EVA, buddy rules.',
        '4 — High-fidelity suit simulator, rover or robot partner, formal plan.',
        '5 — Environment enforces the suit; an error has physiological cost.'
      ]
    },
    {
      key: 'comms',
      code: 'COM',
      name: 'Communication Latency & Autonomy',
      weight: 0.12,
      short: 'Can mission control still save them?',
      detail:
        'Imposed light-time delay (Moon ~1.3 s, Mars 3–22 min), store-and-forward ' +
        'messaging, blackout windows, and — decisively — real delegation of ' +
        'decision authority. Autonomy is what most separates low Earth orbit from ' +
        'deep space, and it is the variable most often faked.',
      anchors: [
        '0 — Live contact; phones and social media in use.',
        '1 — Informal contact limits; no technical delay.',
        '2 — Scheduled comms windows; no delay.',
        '3 — Lunar-class delay, or asynchronous text-only ops.',
        '4 — Mars-class delay on all traffic (10–20 min each way).',
        '5 — Full Mars delay, enforced blackouts, delegated anomaly authority.'
      ]
    },
    {
      key: 'closure',
      code: 'CLO',
      name: 'Resource Closure & Life Support',
      weight: 0.11,
      short: 'Is the mass balance real?',
      detail:
        'Whether air, water, power and food are actually closed and metered ' +
        'rather than rationed by agreement: pressure differential, CO₂ scrubbing, ' +
        'water recycling, food production, an energy budget the crew can ' +
        'overdraw, and no resupply. Most otherwise excellent analogs score ' +
        'lowest here.',
      anchors: [
        '0 — Mains utilities; unlimited resupply.',
        '1 — Rationed by agreement; physically unlimited.',
        '2 — Hard consumable budget, no resupply, open atmosphere.',
        '3 — Off-grid power and water with real scarcity; partial recycling.',
        '4 — Sealed atmosphere, active CO₂ scrubbing, metered mass balance.',
        '5 — Materially closed bioregenerative life support over months.'
      ]
    },
    {
      key: 'ops',
      code: 'OPS',
      name: 'Operational Realism (SimOps)',
      weight: 0.13,
      short: 'A flight control team, or a group chat?',
      detail:
        'A staffed support centre with distinct flight-control disciplines, a ' +
        'published timeline, procedures and checklists, anomaly injects, medical ' +
        'and safety protocols, structured debriefs, and the discipline to hold ' +
        'the sim when things go wrong. This is what IGSA-STD-1 standardises.',
      anchors: [
        '0 — Self-organising crew; no external structure.',
        '1 — A point of contact on call.',
        '2 — Named mission support with a daily plan.',
        '3 — Staffed control room, written procedures, defined sim rules.',
        '4 — Multi-discipline flight control, anomaly injects, formal safety case.',
        '5 — Agency-grade ops: certified procedures, independent safety review.'
      ]
    },
    {
      key: 'science',
      code: 'SCI',
      name: 'Scientific Rigor & Data Return',
      weight: 0.10,
      short: 'Does anything survive but the photographs?',
      detail:
        'Peer-reviewed output, ethics oversight for human-subject work, baseline ' +
        'and post-mission measurement, repeatable protocols, adequate pooled ' +
        'sample sizes, standardised metadata, archived open data. Analogs are ' +
        'standardised precisely so one-off missions can be pooled.',
      anchors: [
        '0 — Outreach or tourism only.',
        '1 — Education programme; informal data.',
        '2 — Student experiments; occasional abstracts.',
        '3 — Documented protocols; regular conference publication.',
        '4 — Ethics-reviewed human-subject research; journal output.',
        '5 — Controlled design, pooled multi-mission datasets, open archive.'
      ]
    }
  ];

  var TIERS = [
    { min: 85, code: 'V',   name: 'Peak Fidelity',     cls: 'tier-5', blurb: 'Approaches the real thing. Errors have consequences.' },
    { min: 70, code: 'IV',  name: 'High Fidelity',     cls: 'tier-4', blurb: 'A serious platform: real isolation, real operations, publishable science.' },
    { min: 55, code: 'III', name: 'Moderate Fidelity', cls: 'tier-3', blurb: 'Credible simulation, usually limited by length or resource closure.' },
    { min: 40, code: 'II',  name: 'Entry Fidelity',    cls: 'tier-2', blurb: 'Real analog discipline, but short, permeable or narrow.' },
    { min: 0,  code: 'I',   name: 'Experiential',      cls: 'tier-1', blurb: 'Training, education or outreach. Not a substitute for mission data.' }
  ];

  /* Conditions 1-3 make it an analog mission at all. Conditions 4-5 separate a
     mission from a mere analog site. */
  var DEFINITION = [
    {
      n: 1,
      title: 'A crew, living the mission',
      body:
        'People occupy the environment continuously, in flight roles — commander, ' +
        'flight engineer, health and safety officer, science officer. Robotic ' +
        'field tests at analog sites are analog research, not analog missions.'
    },
    {
      n: 2,
      title: 'A maintained simulation',
      body:
        'The crew acts as though it were on the Moon or Mars, and those ' +
        'constraints are enforced: no unsuited egress, no unlogged consumables, ' +
        'no stepping out for convenience. Break the sim casually and the data ' +
        'stops being about spaceflight.'
    },
    {
      n: 3,
      title: 'Real, transferable stressors',
      body:
        'Isolation, confinement, and at least one genuinely extreme element the ' +
        'crew cannot negotiate with — cold, depth, altitude, aridity, darkness, ' +
        'pressure. The ICE triad is what makes an analog predictive rather than ' +
        'theatrical.'
    },
    {
      n: 4,
      title: 'An operational framework',
      body:
        'A flight plan, procedures, a support team outside the habitat, a comms ' +
        'protocol, and mission rules for anomalies, medical events and sim break. ' +
        'IGSA-STD-1 exists to standardise this, because it is what makes missions ' +
        'comparable.'
    },
    {
      n: 5,
      title: 'A research payload',
      body:
        'Defined experiments, ethical oversight for human-subject work, baseline ' +
        'and post-mission measurement, and data that leaves in a form someone ' +
        'else can use. A mission returning only photographs has trained people, ' +
        'not advanced knowledge.'
    }
  ];

  function score(site) {
    var total = 0, wsum = 0;
    for (var i = 0; i < CRITERIA.length; i++) {
      var c = CRITERIA[i];
      var v = site.scores && typeof site.scores[c.key] === 'number' ? site.scores[c.key] : 0;
      total += (v / 5) * c.weight;
      wsum += c.weight;
    }
    return wsum ? Math.round((total / wsum) * 1000) / 10 : 0;
  }

  function scoreWith(site, weights) {
    var total = 0, wsum = 0;
    for (var i = 0; i < CRITERIA.length; i++) {
      var c = CRITERIA[i];
      var w = weights && typeof weights[c.key] === 'number' ? weights[c.key] : c.weight;
      var v = site.scores && typeof site.scores[c.key] === 'number' ? site.scores[c.key] : 0;
      total += (v / 5) * w;
      wsum += w;
    }
    return wsum ? Math.round((total / wsum) * 1000) / 10 : 0;
  }

  function tier(afi) {
    for (var i = 0; i < TIERS.length; i++) if (afi >= TIERS[i].min) return TIERS[i];
    return TIERS[TIERS.length - 1];
  }

  return {
    CRITERIA: CRITERIA,
    TIERS: TIERS,
    DEFINITION: DEFINITION,
    score: score,
    scoreWith: scoreWith,
    tier: tier
  };
})();
