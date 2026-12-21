# The Analog Atlas

**Live: [atlas.elliotroth.com](https://atlas.elliotroth.com/)**

`analog-astronaut.netlify.app` redirects to that address.

A map of **analog astronaut mission locations** worldwide: the habitats, sealed chambers, caves,
deserts, ice sheets and undersea stations where people rehearse living on the Moon and Mars. Every
site carries a score on an eight-criterion **Analog Fidelity Index**.

**79 locations. 34 countries. Every continent, Antarctica included.**

Static site. No framework, no runtime dependencies. It deploys to Netlify.

## Pages

| Page | Content |
|---|---|
| `index.html` | The map, first thing on the page, with filters, list and record drawer |
| `what-counts.html` | The five conditions that define an analog astronaut mission |
| `fidelity-index.html` | The eight criteria, their anchors, the tiers, and the weight sliders |
| `ranking.html` | Every site in one sortable table, all criterion scores shown |
| `submit.html` | Add a location, correct a coordinate, or challenge a score |
| `method.html` | Where the scores come from, imagery credits, and where to distrust it all |
| `review.html` | Moderation queue, token-gated, left out of search indexes |

Every page opens with a photographic hero and carries more images through the body. There is no
separate gallery page.

## Files

| Path | Purpose |
|---|---|
| `assets/js/standards.js` | The index: criteria, anchors, weights, tiers, scoring functions |
| `assets/js/sites.js` | The dataset: coordinates, metadata and scores |
| `assets/js/app.js` | Map, filters, ranking, record drawer, submissions, imagery |
| `assets/js/shell.js` | Nav, footer and star field, shared by every page |
| `assets/css/style.css` | The theme |
| `scripts/build-data.js` | Validates the dataset and writes `data/*` |
| `netlify/functions/pexels.js` | Optional Pexels proxy. It needs a key and fails quietly without one |

## What counts as an analog astronaut mission

Conditions 1 to 3 set the minimum. Conditions 4 and 5 separate a mission from a site.

1. **A crew, living the mission.** People occupy the environment continuously, in flight roles.
2. **A maintained simulation.** The habitat enforces the target body's constraints rather than imagining them.
3. **Real, transferable stressors.** Isolation, confinement, and one genuinely extreme element.
4. **An operational framework.** Flight plan, procedures, mission support, comms protocol, and
   rules for anomalies and sim break.
5. **A research payload.** Protocols, ethical oversight, and data someone else can use.

## The Analog Fidelity Index

Eight criteria, each 0–5 against written anchors, combined as a weighted mean on 0–100.

| Code | Criterion | Weight |
|---|---|---|
| ISO | Isolation & Confinement | 15% |
| ENV | Environmental & Geological Analogy | 12% |
| DUR | Duration & Mission Continuity | 15% |
| EVA | EVA & Suit Simulation | 12% |
| COM | Communication Latency & Autonomy | 12% |
| CLO | Resource Closure & Life Support | 11% |
| OPS | Operational Realism (SimOps) | 13% |
| SCI | Scientific Rigor & Data Return | 10% |

Tiers: **V Peak** (85+), **IV High** (70–84.9), **III Moderate** (55–69.9), **II Entry**
(40–54.9), **I Experiential** (under 40).

The weights adjust in the browser and every page re-ranks. Three presets ship with the site:
behavioral health, surface operations, field science. Your weighting stays in your browser.

> **This is not an official rating.** The rubric draws on
> [analogstandards.space](https://analogstandards.space/), IGSA-STD-1 (2023) and the EFCSA
> fidelity work in *Frontiers in Space Technologies*. It remains independent. No operator reviewed
> or endorsed a score. If an operator disagrees, assume the operator is right and use the form.

## Submitting and updating locations

Submissions go to a datastore on Netlify, not to a mailbox. The submission panel does two things:

- **Stores the record** through `POST /api/submissions`, a Netlify Function backed by
  [Netlify Blobs](https://docs.netlify.com/build/data-and-storage/netlify-blobs/). The record
  lands in a `pending/` queue.
- **Adds it to your own map at once**, in `localStorage`, drawn in violet, so you see it without
  waiting for a moderator.

A moderator opens `/review.html`, pastes the token, and approves or rejects each record. Approved
records move to `approved/`, and `GET /api/submissions` serves them to every visitor's map in
green. Contact fields never reach that feed: the public shape drops `email`, `evidence` and
`submittedBy`.

### API

| Route | Who | What it does |
|---|---|---|
| `POST /api/submissions` | anyone | Validates and queues one record |
| `GET /api/submissions` | anyone | Approved records, shaped for the map |
| `GET /api/submissions?review=pending` | moderator | Lists a queue |
| `POST /api/submissions/:id/approve` | moderator | Moves a record into the public feed |
| `POST /api/submissions/:id/reject` | moderator | Moves it out |
| `POST /api/submissions/:id/delete` | moderator | Removes it |

Moderator routes read an `x-atlas-token` header and compare it against `ATLAS_ADMIN_TOKEN` in the
site environment. With that variable unset, moderator routes answer 503 and the public routes keep
working.

Validation caps every field, clamps each score to 0–5, rejects coordinates outside their range,
and checks the URL and email shapes. A filled honeypot answers 200 and stores nothing, so a bot
learns nothing from the reply. Bodies over 16 KB answer 413.

`npm run test:api` drives all 21 branches against an in-memory store, with no Netlify and no
network.

### Setting the moderator token

```bash
netlify env:set ATLAS_ADMIN_TOKEN "$(openssl rand -hex 24)"
```

Or add it under **Site configuration → Environment variables**. Then open `/review.html`.

### Why Blobs and not Postgres

Netlify DB needs a credit-based plan and provisions on deploy, and a failed migration blocks
publishing. These records are append-only documents with no joins and no counters, which is what
Blobs is for. Moving to Netlify DB later means rewriting one file, `netlify/functions/submissions.mjs`,
because `netlify/lib/submissions.mjs` already holds the validation and the public shape.

## Deploying to Netlify

Connect this repository as a new Netlify site. `netlify.toml` already sets:

- Build command: `node scripts/build-data.js`
- Publish directory: `.`
- Functions directory: `netlify/functions`

Or use the CLI:

```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

The build installs `@netlify/blobs` from `package.json`, and Netlify picks up the function under
`netlify/functions/`. Set `ATLAS_ADMIN_TOKEN` before you moderate.

## Imagery

Mark any element with `data-nasa="<search terms>"` and it fills itself from the
[NASA Image and Video Library](https://images.nasa.gov) at run time. A `.page-hero` takes a
background image, a `figure.shot` takes an `<img>`. Results cache in `sessionStorage`, so images
hold still as you move between pages. No API key, no bundled files. If the API is unreachable the
pages fall back to the star field and the method page says so.

Pexels needs a key, so it runs as an optional serverless proxy. Set `PEXELS_API_KEY` under **Site
settings → Environment variables** and a Pexels strip appends itself. Leave it unset and the
function answers with an empty list and the page skips it. The key never reaches the browser, and only a
whitelist of queries goes upstream.

NASA material is generally not copyrighted. Read NASA's media usage guidelines before you
republish it. NASA does not endorse this site.

## Data exports

`node scripts/build-data.js` checks unique IDs, coordinate ranges, score ranges and required
fields. It fails the build rather than ship bad data. It then writes:

- `data/analog-sites.json` — full records with default AFI, tier, and the rubric
- `data/analog-sites.geojson` — a FeatureCollection for QGIS or Mapbox
- `data/analog-sites.csv` — a flat table

The same three formats download from the site under your current weighting.

## Accuracy and known gaps

Each record carries `exact` or `approx`. **Exact** means a published position for the facility.
**Approx** is the settlement, crater, valley or campus that hosts it, usually correct to a few
kilometers, sometimes because the operator publishes nothing more precise. Do not navigate by
this map.

Known gaps, open to contributions:

- The French node of the 2025 World's Biggest Analog took part, but no public name or location
  exists.
- Several habitats commissioned since 2024 have no permanent public site.
- South and Central America, West Africa and Southeast Asia are under-represented here.

## Writing

Page prose, the rubric text and the site summaries follow ASD-STE100 Simplified Technical English
in flavored mode. The whole corpus lints at **2.11** violations per 100 words, against a target
under 2.5.

## Credits

Map data © OpenStreetMap contributors. Tiles © OpenStreetMap contributors. [Leaflet](https://leafletjs.com).
Imagery courtesy of NASA. Not affiliated with NASA, ESA, the Austrian Space Forum, the Mars Society,
analogstandards.space or any operator.

## License

The code in this repository is under the MIT license. Copyright 2026 Elliot Roth. See `LICENSE`.

The dataset is CC BY 4.0. Attribute "The Analog Atlas".
