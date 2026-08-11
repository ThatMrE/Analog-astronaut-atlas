# The Analog Atlas

**Live: [analog-astronaut.netlify.app](https://analog-astronaut.netlify.app/)**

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

The submission panel does two things:

- **Adds the location to your own map at once.** It stays in `localStorage`, draws in violet, and
  appears in filters, ranking and every export. Nothing leaves your browser.
- **Sends it for review** through [Netlify Forms](https://docs.netlify.com/forms/setup/), form name
  `analog-site`. A person checks it against your evidence before it joins the public dataset.

Submissions appear under **Forms** in the Netlify dashboard. Nothing a visitor submits changes what
other visitors see. To accept one, add it to `assets/js/sites.js` and push.
`scripts/build-data.js` regenerates the exports on deploy.

If the endpoint is unavailable, from `file://`, another host, or offline, the site says so and
keeps the local copy. It does not pretend the submission went anywhere.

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

Netlify detects the form at deploy time from the static `<form data-netlify="true">` in
`submit.html`.

## Imagery

Mark any element with `data-nasa="<search terms>"` and it fills itself from the
[NASA Image and Video Library](https://images.nasa.gov) at run time. A `.page-hero` takes a
background image, a `figure.shot` takes an `<img>`. Results cache in `sessionStorage`, so images
hold still as you move between pages. No API key, no bundled files. If the API is unreachable the
pages fall back to the star field and the method page says so.

Pexels needs a key, so it runs as an optional serverless proxy. Set `PEXELS_API_KEY` under **Site
settings → Environment variables** and a Pexels strip appends itself. Leave it unset and the
function returns 501 and the page skips it. The key never reaches the browser, and only a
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

Map data © OpenStreetMap contributors. Tiles © CARTO. [Leaflet](https://leafletjs.com). Imagery
courtesy of NASA. Not affiliated with NASA, ESA, the Austrian Space Forum, the Mars Society,
analogstandards.space or any operator.

Dataset licensed CC BY 4.0. Attribute "The Analog Atlas".
