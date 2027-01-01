# How the website works

<!-- Moved word for word from the README on 2026-12-04 (the README is capped at 2,000 bytes). It lives in _docs/ so Jekyll does not publish it. -->

A personal website and portfolio project featuring Jekyll-based static site generation, interactive games, and organised project management using the PARA method.

## Overview

This project contains the source code and assets for **www.andybateman.com**, a personal website showcasing work, projects, and interactive experiences. The site is built with Jekyll and hosted on GitHub Pages.

## Documents

| Document | What's in it |
|---|---|
| [CHANGELOG.md](../CHANGELOG.md) | Every change, newest first |
| [_docs/STRUCTURE.md](STRUCTURE.md) | The project's folders, by the PARA method |
| [_docs/UPDATES.md](UPDATES.md) | The updates of June 2026 and before, from before the changelog took over |

## Key Features

### 🌐 Main Website
- **Technology:** Jekyll static site generator
- **Hosting:** GitHub Pages (andybateman.github.io)
- **Domain:** www.andybateman.com
- **Framework:** none, a small local utility and reset stylesheet (no Bootstrap)
- **Plugins:** jekyll-seo-tag, jekyll-sitemap, jekyll-redirect-from

### 🎮 Interactive Projects
- **Will's Superhero Adventure** (`will/hero/`) - Interactive text-based game with 9 different superhero personas
- **Spacle** (`will/spacle/`) - Solar system visualisation
- **Macaroon Game** (`will/macaroon/`) - Will's game with interactive elements
- **QR Code Generator** (`qr/`) - QR code generation page
- **Health Tracker** (`health/`) - Personal health tracking page
- **Whack-a-Hamster** (`hamster/`) - The phone version of the Mac keypad game, one self-contained HTML file with possum mode and synthesised music. Live at `/hamster/`. Source is `web/index.html` in [andybateman/whack-a-hamster](https://github.com/andybateman/whack-a-hamster); edit it there and copy it over
- **Cube solver** (`cube/`) - Rubik's cube solver with a camera scan, one self-contained HTML file. Live at `/cube/`. Source and tests are in `~/work/rubiks-cube/` on box
- **Terminal Logo Turtle** (`termlogo/`) - A Logo interpreter with turtle graphics running in the browser (the Python engine through Pyodide, loaded from the jsDelivr CDN). Static files built from [andybateman/termlogo](https://github.com/andybateman/termlogo): from that repository run `python3 tools/build_web.py --out ../andybateman.github.io/termlogo`, which replaces the folder. Live at `/termlogo/`. Currently Terminal Logo Turtle 1.2.0 (`termlogo/config.json`); `coi-sw.js` is a service worker scoped to the folder, `help.json` feeds the Help panel, and `termlogo.zip` is the Python package the page loads. Edit it in the termlogo repository and rebuild, not here
- **Tape Deck** (`tapedeck/`) - The features page and help for Tape Deck, the cassette music player for iPhone, iPad and Mac, as plain static files kept in step with [andybateman/tape-deck](https://github.com/andybateman/tape-deck)'s `site/tape-deck/`, where they're drafted (screenshots from its `docs/screens/`). Pages: `index.html` (features), `help.html`, `privacy.html` (the App Store listing links to it), `tape.html` (a tape sent from the app, drawn from the link's `#` part with `js/cassette.js`), `embed.html` (put a tape on a page, with `embed/`), `level/simple/` and `level/advanced/` (links the app opens; `/.well-known/` is included by `_config.yml` for them), and `t-2gwe0gfmyz/` (a sample tape page). Live at `/tapedeck/`

### 📍 Maps & Location-Based Content
All maps use **Leaflet + OpenTopoMap** (no Google Maps, no API keys).
- **Travel Map** (`travelmap/`) - Full journey; plots every geotagged story chronologically with a route line. Data injected from post front matter at build time.
- **New Zealand Hills** (`newzealandhills/`) - Elevation/distance charts (Chart.js + d3)
- **Wellington Hills** (`wellingtonhills/`) - Interactive map of hills to summit
- **Mohoe Coffee Map** (`mohoe/`) - Interactive Mojo coffee location tracker
- **Sam Nikiel** (`samnikiel/`) - Photo gallery

### 📖 Stories ("The Logbook")
- **`posts/`** - 57 travel-blog posts (as at 2026-10-15; 2001–2011), recovered from the original kitjunkie blog, presented as a chronological journey grouped by year
- Posts with coordinates show a per-post location mini-map (39 of 57 geotagged, as at 2026-10-15)

### 🕰️ Old versions (`v/`)
- Nine old versions of the site as plain static files, one folder a year: 2000, 2002, 2003, 2004, 2005 (tube map), 2011 (Kitjunkie blog), 2014, 2015 and 2018. `v/index.html` lists them with pictures from `v/thumbs/`.
- Edit the pages directly: the scripts that built them were one-offs and weren't kept. Jekyll copies the year folders as they are (no front matter), so keep it that way.
- `v/swf.js` plays the drawings converted from Flash, for 2003 and 2004. Maps use Leaflet.
- Links to dead sites go to the Wayback Machine. `_config.yml` keeps `/v/` out of the sitemap; it has no `noindex`.
- The repo is public, so friends' photo pages, guestbook, blog comments and email addresses stay out.

### 🎨 Design Assets
- Custom brand fonts (Batemans-Logos)
- Logo variations (SVG, AI, PNG)
- Photo assets and headshots
- Design files (PSD, LBX, AI)
- Historical design scrapbook

## Technology Stack

- **Static Site Generator:** Jekyll 4 (local) / GitHub Pages (live build)
- **Styling:** `custom.scss` (local utilities + reset, no Bootstrap); `map.css` for map pages; HTML minified in production via the `compress.html` layout
- **Type:** Hanken Grotesk (display) + IBM Plex Mono (data), via Google Fonts
- **Maps:** Leaflet + OpenTopoMap; charts via Chart.js + d3
- **Hosting:** GitHub Pages (auto-deploy on push to `master`)
- **SEO/build plugins:** jekyll-seo-tag, jekyll-sitemap, jekyll-redirect-from
- **Shared `<head>`:** `_includes/head.html` serves every page, branching on
  front-matter flags `map:` / `leaflet:` (map pages) vs content pages

## Getting Started

GitHub Pages builds and deploys the live site itself. For local work:

### Prerequisites
- Ruby 3.x+ (the macOS system Ruby 2.6 is too old). On this Mac, the Homebrew
  Ruby works: put it on PATH first.

### Local Development

```bash
cd andybateman.github.io
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
bundle install
bundle exec jekyll serve     # http://localhost:4000 (rebuilds on save)
bundle exec jekyll build     # one-off → _site/
```

### Linting

```bash
JEKYLL_ENV=production bundle exec jekyll build
bundle exec htmlproofer _site --disable-external --no-enforce-https \
  --checks "Links,Images,Scripts,Favicon,OpenGraph" \
  --ignore-files "/_site\/v\/\d{4}\//"   # museum pieces, never up to code
```

> **Note:** the `Gemfile` uses modern Jekyll 4 + `liquid ~> 4.0.4` rather than
> the `github-pages` gem, which pins a Jekyll too old to run on current Ruby.
> Output is equivalent for this site; the live build is unaffected (plugins are
> declared in `_config.yml`).

## Content

### Blog Posts
The site includes 57 blog posts (as at 2026-10-15; 2001–2011) covering:
- Travel experiences (Tahiti, Fiji, New Zealand, Australia, Malaysia, Nepal)
- Kit reviews and gear recommendations
- Personal updates and life events
- Wedding and family milestones

### Pages
- **Home** - Main landing page
- **Posts** - Blog archive
- **Health** - Health tracking and recovery information
- **Kit** - Gear and equipment reviews
- **Walks** - New Zealand hills and walking guides

## Branding

### Andy Bateman Brand
- **Primary Colour:** #FBCA12 (Andy Bright Yellow)
- **Ink:** #1A1813 (near-black text)
- **Accent:** #C0392B (Marker Red, from the map pins; used for links, category tags, active nav)
- **Text on yellow:** `--muted` #5a5337 (5.0:1) for secondary text and `--marker-ink` #8f2a1f (5.4:1) for small red text; plain marker red is 3.5:1 there, so keep it for rules, underlines and text on white (as at 2026-12-03)
- **Charts** follow `~/.claude/agent_docs/charts.md`: grey plus one accent, direct labels, zero-based bars, 12 px minimum. `/health/` and `/newzealandhills/` are drawn that way
- **Display face:** Hanken Grotesk · **Mono face:** IBM Plex Mono
- **Logo:** `images/logo-pin-filled.svg` (solid ab in an outlined pin, no hover change); favicon `favicon.svg` (yellow tile, thicker outline) with `favicon.ico` and `apple-touch-icon.png` rendered from it; header mark `images/logo-mark.svg` (same pin, thicker outline, 28 px before the name on the home header, story pages, the stories list and the map pages' and Will's pages' home button), from `ab-05.svg`; `logo.svg` (solid pin) and `logo-hover.svg` (all outline) are kept but unused on the home page
- **Personality:** Bold, creative, approachable, energetic

### Main Street Network Brand
- **Primary Colour:** #9ad17b (Main Street Green)
- **Secondary Colour:** #b1c0a2 (Main Street Sage)
- **Accent Colour:** #c9a2bf (Main Street Mauve)
- **Personality:** Technical, reliable, innovative, community-focused

## Project Management

This project uses the **PARA method** for organisation:
- **Projects:** Active work with clear endpoints
- **Areas:** Ongoing responsibilities and domains
- **Resources:** Reference material and assets
- **Archives:** Completed and inactive items

## Deployment

The site is automatically deployed to GitHub Pages when changes are pushed to the master branch.

### Manual Deployment
```bash
git add .
git commit -m "Update: description of changes"
git push origin master
```

## Contributing

This is a personal project. For suggestions or improvements, please contact Andy Bateman.

## License

All content and code in this project are proprietary and belong to Andy Bateman unless otherwise noted.

## Contact

- **Website:** https://www.andybateman.com
- **Email:** andy@andybateman.com
- **Twitter:** @andybateman

## Status

Active, and updated regularly.
