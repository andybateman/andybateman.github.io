# Changelog

All notable changes to the Andy Bateman Personal Website project are documented in this file.

## [Unreleased]

### Added
- **`/v/`** (2027-01-01): the old versions of the site as static pages, with an index: `/v/2000/`, `2002`, `2003`, `2004`, `2005` (tube map), `2011` (Kitjunkie blog), `2014`, `2015` and `2018`. PHP, ASP and Flash are replaced with plain HTML, SVG and small scripts; Google Maps with Leaflet. Dead outside links go to the Wayback Machine. Left out because the repo is public: friends' photo pages, guestbook, blog comments, downloads, email addresses, analytics and Disqus. 2015 is the front page only. Four kit photos are lost. No source was found for 2006, 2009 or 2012. `_config.yml` keeps everything under `/v/` out of the sitemap, index included. Not linked from the menu. The Jekyll build passes. html-proofer, run without the year folders, reports the one known failure (the `data:,` favicon on `/glenn50/`); the lint command in `_docs/HOWITWORKS.md` now skips them.
- **`/hamster/`** (2026-12-31): Whack-a-Hamster for phones, one self-contained HTML file. The Mac keypad game's rules and drawings on a three by three grid of touch keys, with possum mode (possums in water tanks), the tune from the keypad's story video and sound effects, all synthesised in the page. Best score and settings stay in the browser. `/hamster/?possums` opens it in possum mode. Source: `web/index.html` in the andybateman/whack-a-hamster repository (edit it there and copy it over, never this copy). Tried in Chrome at phone size only, not yet on a real phone.
- **`/cube/`** (2026-12-25): Rubik's cube solver, one self-contained HTML file. Scans the six faces with the camera (or photos, or painted in by hand), finds a short solution with a two-phase solver in a web worker, and plays it back on a 3D cube. A twisted corner gets a "twist this corner" first step. Camera pictures stay on the device. Source and solver tests: `~/work/rubiks-cube/` on box (edit there and copy `index.html` over). Not yet linked from the other pages' menus.
- **`/christmas/`** (2026-12-24): Stem by Stem, a cut-paper protea bouquet that arranges itself in a jar as you scroll; one self-contained HTML file. Source: `Projects/20261224_Stem_by_Stem/Site/` in the Quests project `20261224_Edlin_Christmas` (edit it there and run `deploy.py`, never this copy). Easter eggs, with the clues in the source. Unlisted: no links to it, `sitemap: false` in its front matter, `noindex` in the page.
- **`/toolbox/`** (2026-12-23): 3D viewer of the yellow toolbox and its printed boxes and trays (three.js r147 from jsDelivr, meshes in `geometry.json`). Remade the same day: a view for each layer with every tool modelled and named in its box, a box for a DM40C meter and a place for calipers. Source: `Tub_Model/Viewer/` in the Quests project `20250613_Toolbox_Gridfinity_Bits`. Unlisted: no links to it, `sitemap: false` in its front matter, `noindex` in the page.
- **`/glenn50/`** (2026-12-18): Glenn's 50th birthday page, a single self-contained HTML file built in the Quests project `20261218_Glenn_50th_Birthday` (edit `site/template.html` there and run `build.py --deploy`, never this copy). Unlisted: no links to it, `sitemap: false` in its front matter, `noindex` in the page.

### Changed
- **Menus** (2026-12-31): Cube and Hamster added to the main menu (`_layouts/default.html`, so the home page and the 404) and Hamster to the cube page's own menu. The cube page's source on box (`~/work/rubiks-cube/index.html`) has the same edit. `/hamster/` has no menu of its own, only the name linking home, to keep the game on one phone screen.
- **`/mohoe/` PDFs** (2027-01-02): a blank A3 poster and blank B6 notebook pages to print, linked under The Challenge. Built by `Poster/build_poster.py public` and `build_b6.py public` in the Quests project `20251101_Mohoe`, never edited here.
- **`/mohoe/` words** (2027-01-02): visit dates are ordinals (22nd Apr 2025), the page description is in the first person and the Mo Hoe footnote loses a comma. The cafe list was checked against Mojo's own and hasn't changed.
- **`/hamster/` words** (2027-01-02): the rules and the story text brought into the current writing style (less bold, fuller sentences). The iPhone tip says to check it isn't on silent. The game is unchanged.
- **`/hamster/` story film** (2026-12-31): the page shows the keypad's story video under How it got here, a third cut that adds possum mode and the phone version (`hamster/story.mp4` at 1280 by 720 and its poster `story.jpg`). The game's music stops while it plays. Its scripts are in the keypad project (`20261228_Open_Creative_Keypad/tools/story_video`), not this repo.
- **`/hamster/` play** (2026-12-31): a Share button for the score, keyboard play on a computer (Q W E, A S D, Z X C), the screen stays on during a game and there's a plop as a possum goes under. The page calls itself Whack-a-Possum in possum mode.
- **`/hamster/`** (2026-12-31): the tank water splashes as a possum goes under and ripples afterwards, drawn behind him. The crowds arrive sooner than on the keypad (two at 5 points, three at 15, four at 30, five at 60, six at 100).
- **`/cube/`** (2026-12-25): easier to follow. Playback speeds (Slow, Medium, Fast, remembered in the browser), arrows on the cube for the next turn, steps in plain words ("Right side up") with the notation kept in the step list, a ring and a turned picture for a twisted corner, undo wording after Previous, Replay at the end, and buttons that stay put between steps. A tap on a sticker, Scramble, Clear or Reset asks before clearing the steps. Not yet tried with a real camera and cube, in Safari or with a screen reader.
- **Em dashes** (2026-12-24): replaced in the site's own text: `custom.scss` and `_includes/scripts.html` comments, the cassette demo `<title>`, the Sam Nikiel dates line, `samnikiel/styles.css`, and the Spacle description and image alt text. Left alone: `tapedeck/js/cassette.js` (copied from the tape-deck repo, fix it there; two of its dashes sit in data strings). Baseline checks before and after (as at 2026-12-24): `JEKYLL_ENV=production bundle exec jekyll build` passes; html-proofer (internal only) reports 1 failure both times, the `data:,` favicon on `/glenn50/`.
- **Logo** (2026-12-11): the home-page logo is now `images/logo-pin-filled.svg`, solid black ab inside the outlined pin, with no hover change. `logo.svg` and `logo-hover.svg` stay in `images/` but the home page no longer uses them (`logo.svg`'s shape is still copied in `tapedeck/js/cassette.js`). The favicon follows it: new `favicon.svg` (brand yellow #fbca12 tile, pin outline thickened to 3.5 so it reads at 16 px), with `favicon.ico` (16, 32, 48 px) and `apple-touch-icon.png` (now 180 px, was 152) redrawn from it; `_includes/head.html` links the SVG after the ICO. Tape Deck and Terminal Logo Turtle keep their own icons. The header shows it too, at 28 px before the name: new `images/logo-mark.svg` is `logo-pin-filled.svg` with the outline thickened to 3.5 so it holds at that size. Story pages (`_layouts/post.html`) and the stories list (`posts.html`) carry the same mark before the name in their top bar. `_includes/head.html` now links `custom.css?v=<build time>`: Cloudflare caches the stylesheet for 4 hours, so without it a CSS change could show up hours after the HTML that needs it. The map pages follow: the floating home button on Travel Map, Wellington Hills, New Zealand Hills, Health and Sam Nikiel shows the mark in place of the arrow (yellow on hover, `map.css`, which is now cache-busted the same way), and You Mohoe's sidebar link reads mark plus Home. Leaflet's zoom control moves down 46 px so the home button no longer covers its + button. Will's pages (`will/hero/`, `will/macaroon/`, `will/spacle/`) get the mark too, as a small home button fixed top right (top left holds Macaroon's score), styled inline since they load none of the site CSS; they had no way back to the home page before. Last of the logo sweep: the link preview image (`_config.yml` default `image`) is new `images/share-card.png` (1200 x 630, the pin on brand yellow, from `share-card.svg`) in place of the old 1024 px app icon; `bimi.svg` (the email logo) is the new pin on yellow, still SVG Tiny PS, sized to sit inside the round crop inboxes use; the 404 page shows the big pin above its message; the cassette reel demo's old inline logo is the mark, linking home.
- **Design and accessibility pass** (2026-12-03), against the 4.5:1 text contrast rule in the house chart notes and the site's Logbook tokens:
  - Home and 404: flat brand yellow with ink text, in place of white text on yellow (1.5:1) under a dark vignette and text shadow. The vignette and shadow are out of the base `body` rule, so no page inherits them. The masthead name is a link, not an `h3`; the nav marks the current page only on `/`; the footer line is `--muted`.
  - Tokens: `--muted` darkened from `#7c7459` (3.0:1 on yellow) to `#5a5337` (5.0:1); new `--marker-ink` `#8f2a1f` (5.4:1) for small red text on yellow, used for the story tags and the map button hover. Marker red stays for rules, underlines and text on white.
  - Visible focus ring (`:focus-visible`) on every page that loads `custom.css`, and in the Logbook list; larger nav tap targets on phones; the story map no longer indented by the default figure margin.
  - The five map and memorial pages' icon-only back arrow has an accessible name (`aria-label`).
  - Logbook page: the entry count sits on its own line, and the description has no em dash.
  - `/health/` and `/newzealandhills/` charts redrawn to the house chart rules: grey plus one accent in place of red against green and a 20-colour tangle (several pale green lines were close to invisible on yellow); direct labels and a button list in place of a legend; bars sorted by progress; a title that states the takeaway; a zero-based axis (it started at -10 m); at least 12 px text. On NZ Hills every walk is grey until picked, by click, tap or the buttons, and the picked walk's length and highest point go in the title. The health data carries no "as at" date, so none is shown.
  - The `travelmap` and `health` descriptions have no em dash.
  - html-proofer, with the README checks, passes.
  - Docs (2026-12-04): the README is cut to the 2,000-byte cap; its body moved word for word to `_docs/HOWITWORKS.md` (the project folder's README likewise to its own `HOWITWORKS.md`), with the new colour tokens and chart rules added. Em dashes in this file and the project HANDOVER replaced with commas or colons.
- **`/mohoe/` is now You Mohoe** (2026-11-19): renamed (title, heading, nav label) and restyled after the A3 poster in the Mohoe project: Nunito and Instrument Sans, black on white, greyscale tiles, teal for cafes been to, tick-box lists per city with visit dates, the challenge block and the Mo Hoe footnote. The page keeps its own look; the rest of the site stays on The Logbook theme. The Mojo roundel is left off. URL unchanged.

### Added
- **Terminal Logo Turtle** at `/termlogo/`: the browser version of the Logo
  interpreter from andybateman/termlogo, as plain static files (page, worker,
  package zip, examples; about 0.1 MB). Python runs in the browser through
  Pyodide, loaded from the jsDelivr CDN on first use, so nothing is sent to a
  server. Passes the html-proofer README checks. Linked from the masthead nav
  as "Logo"
- `/termlogo/` updated to Terminal Logo Turtle 1.1.0: smoother animation, `LABEL`
  text in PNG/SVG downloads, share links, typing into running programs and a
  Stop that keeps the workspace. A small service worker (`termlogo/coi-sw.js`,
  scoped to that folder) supplies the headers shared memory needs; the page falls
  back to plain mode if the browser will not run it
- `/termlogo/` updated to Terminal Logo Turtle 1.2.0 and redesigned: the canvas
  fills the window and follows its size,
  with a draggable divider, Expand and full screen for more room; a Help panel
  with a searchable command list (`termlogo/help.json`); Open and Save for
  programs; pointer coordinates; and a tidier phone layout. Passes the
  html-proofer README checks

- **Tape Deck** at `/tapedeck/`: a features page and a help page for the
  cassette music player for iPhone, iPad and Mac, as plain static files
  (about 2 MB, most of it screenshots). Dark, in the app's own yellow;
  linked from the masthead nav as "Tape Deck". The TestFlight link and a
  support address are still to come

- `/tapedeck/` updated for the Apple Watch app (Tape Deck 4.14): an "On your
  wrist" section on the features page with a picture of the watch, Apple Watch
  in the platforms, and an Apple Watch section in the help (the crown, the
  pencil, the shelf, the complication). Links and pictures checked in a browser

- **`/tapedeck/privacy.html`** (2026-10-16): the privacy page the App Store
  listing links to: Tape Deck collects nothing, and the page says what stays
  on the listener's devices and what goes only to servers they choose. The
  help gives the support address
- **`/tapedeck/tape.html`** (2026-10-16): a tape sent from Tape Deck 4.28 as a
  link, drawn as the app draws it, from the cassette's own code
  (`tapedeck/js/cassette.js`) and the label's handwriting fonts
  (`tapedeck/fonts/`, five woff2 files). The tape is in the link's `#` part,
  which the browser never sends to a server

### Changed
- **README documents the `/termlogo/` and `/tapedeck/` pages** (2026-11-11): every page and folder under `tapedeck/` (features, help, privacy, `tape.html`, embed, the `level/` links and the sample tape) and what the `termlogo/` support files are, with where each is built. The project folder's README and HANDOVER carry the same. Documentation only
- **Masthead nav:** Stories, WLG Hills and NZ Hills taken out of it
  (`_layouts/default.html`). The pages are still there at their addresses,
  and the stories' own bar is Hills and Map, Stories gone from it too
  (`_layouts/post.html`); the stories' index keeps it, marked as the page
  you're on, and each story its "All stories" link at the foot
- **`/tapedeck/` up to Tape Deck 4.18:** CarPlay among the platforms, and a
  section for the car and Siri (the lists in runs, the square Now Playing
  picture, carrying on after an announcement, the three Siri phrases); iCloud
  Drive's Tape Deck folder and single-track downloads in the library; the sort
  button. The help has the same, with a section of its own for CarPlay and
  Siri. Its three pictures with the header in them (`hero.jpg`, `chew.jpg`,
  `books.jpg`) taken again with the header as it is now. Passes the
  html-proofer checks
- **`/tapedeck/` up to Tape Deck 4.19:** on the watch the Digital Crown sets
  the iPhone's volume, and no longer winds the tape; with the tape chewed it
  still turns the pencil. The features page's "On your wrist" and the help's
  Digital Crown say so. Passes the html-proofer checks
- **`/tapedeck/` up to Tape Deck 4.19.1:** the help's Digital Crown says a bar
  beside the crown shows the level as it changes
- **`/tapedeck/` up to Tape Deck 4.20:** albums in the iCloud Drive folder
  show up while the app is open, and an album folder dropped straight into
  Music is named by its tags. The help's "No music yet" answer has a picture of
  the app's new first screen (`img/first-screen.png`, from the iPhone
  simulator), which shows where music goes. Passes the html-proofer checks
- **`/tapedeck/` up to Tape Deck 4.30** (2026-10-16): Apple Music, played as
  tapes, in the features, the help and the privacy page; Tape Deck Server, for
  people serving their own music, linked from the front page and the help;
  Audiobooks and Apple Music from the header's single source button; and in
  the help the tape's place kept per tape, the LED meters, the Home Screen
  widget and its keys, the iMessage stickers, Send this tape and mixtapes.
  New pictures in `tapedeck/img/` for the meters, the source menu and the
  widget. For 4.30, the help's Mac-only music folder became "A music folder,
  or a NAS" (choosing one on the iPhone and iPad, and connecting a NAS through
  Connect to Server), and the front page says a folder can be played where it
  is. Each push passed the html-proofer checks
- **README under 10 KB, its metadata hidden** (2026-10-15): it was 10.1 KB
  with its keywords in plain view. The keywords, status and last-updated date
  are in an HTML comment under the title now; "Project Structure" and
  "Recent Updates" moved word for word into `_docs/STRUCTURE.md` and
  `_docs/UPDATES.md`, which the leading underscore keeps out of the built
  site, and a table of the documents takes their place. UK spellings, no em
  dashes, and the post counts dated. Keywords: "hiking" and "SEO" out,
  "Tape Deck pages" and "Terminal Logo Turtle" in. 7.3 KB

### Fixed
- **Lint pass** (2026-10-21; html-proofer, html-validate, stylelint, ESLint
  over inline scripts). The site still passes html-proofer with every README
  check. Unused variables taken out of the travel map, Mohoe, New Zealand
  Hills and Spacle scripts, with no change in behaviour. What's left is in
  `/termlogo/` and `/tapedeck/`, which are copied from their own repositories
  and fixed there

### Planned
- Apply the type system to the home body and interactive games (Will's hero,
  macaroon, Spacle)
- Verify Wellington Hills visited data (only Rocky Lookout is currently marked)
- Map the last 3 dead gallery links to Flickr albums (Taupo, Napier, Nelson
  Lakes, album IDs needed; the albums page only exposes them via JS)

## [3.1.2] - 2026-10-03

### Fixed
- **Lint pass** (html-proofer, html-validate, stylelint, ESLint over inline
  scripts). The full site now passes html-proofer with every README check,
  including Favicon
- Spacle: the game script sat after `</body>`, which made browsers open a
  second implicit `<head>`. It now sits inside `<body>`. Its game state
  (`$objects`, `$object`, `$guess`, `$distance`) used undeclared implicit
  globals. These are now declared, and a guess made before `spacle.json`
  loads no longer throws
- Cassette reel demo: added the favicon/apple-touch-icon links, the only
  page without them. Added `type="button"` to its controls, and gave its
  readout table a `<thead>`/`<tbody>` with `scope="col"` headers
- "We arrived on four wheels": dropped WordPress filename `title`s from two
  decorative (`alt=""`) images

## [3.1.1] - 2026-07-02

### Added
- **Linting**: `html-proofer` added to the Gemfile (development group; local
  only, GitHub Pages ignores the Gemfile). Checks the built site's internal
  links, images, scripts, favicons and OpenGraph tags, command in the README.
  The full site now lints clean

### Changed
- **Performance: post styles moved into the shared stylesheet.** The `post`
  layout inlined ~2 KB of CSS into every one of the 57 story pages; those rules
  (and the Logbook `:root` design tokens) now live in `custom.scss`, so story
  pages shrink and the CSS rides the already-cached `custom.css`. Compiled
  output verified declaration-for-declaration identical
- **Security: SRI hashes on every Leaflet tag.** The per-post mini-map,
  Wellington Hills and the travel map loaded `leaflet.js` (and the post map its
  CSS) without integrity attributes; all now pinned with the same sha256 hashes
  the shared head uses

### Fixed
- Spacle: mystery-object image had no `alt` text (worded so it doesn't spoil
  the answer), invalid `width="230em"` attributes, and an empty meta
  description
- Games (hero, macaroon, Spacle): no favicon/apple-touch-icon links, the only
  three pages without them, as they hand-roll their `<head>`

### Removed
- `icons/` (8 files, ~100 KB): iOS AppIcon PNGs and a banner SVG uploaded with
  the very first commit and never referenced by any version of the site
- `samnikiel/samnikiel.sqlite`: raw guestbook database, unreferenced (the page
  fetches `samnikiel.json`) and not something to serve publicly; recoverable
  from git history
- Dead CSS in `custom.scss`: `.btn-secondary` rules (no Bootstrap buttons left
  anywhere) and the unused `$primary-color`/`$link-color` variables

## [3.1.0] - 2026-06-30

### Changed
- **Performance: dropped Bootstrap from the content pages.** It was loaded on
  ~60 pages but only ~35 utility classes were used and no JS components at all.
  Replaced those utilities with a faithful local subset in `custom.scss` (plus a
  minimal reset for what Bootstrap's Reboot provided) and removed the Bootstrap
  CSS link and JS bundle, roughly 50 KB off the critical path per page. Markup
  unchanged. (Spacle keeps its own Bootstrap.)
- **Performance: HTML minification** via the GitHub-Pages-safe `compress.html`
  layout (penibelst), applied to home, 404, the 57 posts and the Stories index.
  Stories index −30%, home −9%. Runs in production only; comments kept
- **Modernised the type system**: display face moved from Bricolage Grotesque
  to **Hanken Grotesk** (wordmark, hero, post titles and headings at a true 800
  weight); mono utility moved from Space Mono to **IBM Plex Mono** (nav, dates,
  coordinates, map/chart title chips, logbook years). One font-load point in
  `_includes/head.html`; all referencing files updated to match
- **Health and Sam Nikiel brought onto the shared head/theme**: the last two
  pages still hand-rolling their own `<head>` and bypassing the layout. Both now
  use `_includes/head.html`, inheriting site fonts, favicon, SEO and GA4
- Health chart migrated from CanvasJS to **Chart.js** (already used on NZ Hills;
  MIT, SRI-pinned, no trial watermark), themed horizontal stacked bar, green
  "fixed" / marker-red "still broken". All injuries and percentages unchanged.
  Added the back-home link and title chip used by the other chart pages
- Sam Nikiel restyled to "The Logbook" type system (display names, mono
  dates/locations, marker-red accent); photo background, cycling guestbook and
  all 17 entries kept, emails/IPs stay private
- **Repointed dead photo-gallery links to Flickr**: the old kitjunkie.org
  Gallery2 is gone (links 404 via the andybateman.com redirect). 8 of 11
  NZ-trip locations now point to their Flickr album; Taupo, Napier and Nelson
  Lakes await their album IDs (tracked in the project `TODO.md`)
- README refreshed, type system corrected to Hanken Grotesk + IBM Plex Mono,
  a 20-keyword line added, and a recent-updates entry for this release. The
  project-folder README's 20 keywords were also refreshed for the redesign

### Fixed
- Removed dead Universal Analytics (`UA-22038364-1`, `analytics.js`) still firing
  on NZ Hills and Sam Nikiel. NZ Hills was double-loading, GA4 already arrives
  via the shared head; UA has been shut down since July 2023
- Dropped Sam Nikiel's defunct Bootstrap 3.2.0 maxcdn dependency (loaded over a
  protocol-relative URL); the shared head supplies everything the page needs
- **Link audit**: swept every internal and external link. Internal nav all
  resolves. Fixed dead kitjunkie.org links: world-map → `/travelmap/`, Fiji
  bare URL → relative part 1, flask cross-ref relativised, dead `/kit/` index →
  `/posts/`, subscribe unwrapped, two wedding image links unwrapped (images are
  local and still show). The ~40 period third-party links in the stories are
  mostly alive and left as historical
- Spacle game: Bootstrap 5.1.3 → 5.3.3 (reusing the site SRI hash) and the
  protocol-relative jQuery UI CSS made `https`

## [3.0.1] - 2026-06-27

### Changed
- **Mohoe converted to the shared head/theme**: the last page still
  hand-rolling its own `<head>` now uses `_includes/head.html` via front
  matter (`map`/`leaflet`), inheriting site fonts, favicon, SEO and GA4. The
  bespoke map+sidebar layout is kept but restyled to "The Logbook" (Space Mono
  / Bricolage Grotesque, brand-yellow stats panel, marker-red accents)
- Mohoe markers swapped from base64 SVG sprites to themed Leaflet
  `circleMarker`s matching the other maps (green visited, red to-visit,
  yellow-with-red-ring for new openings)

### Fixed
- Mohoe "visited" list items were yellow text on a white sidebar (`#FBCA12` on
  `#fff`), nearly invisible; now green
- Removed a malformed `#9999` hex on the old unvisited marker icon

## [3.0.0] - 2026-06-27

### Added
- **Story blog restored**: 57 posts (2001–2011) recovered from the kitjunkie
  travel blog, with a new readable article layout
- **`/travelmap/`**: full-screen Leaflet/OpenTopoMap plotting every geotagged
  story chronologically with a route line and popups
- **Per-post location maps**: posts with `lat`/`lng` show a small map of where
  the story happened; 39 of 57 posts geotagged (coordinates recovered from the
  original WordPress export)
- **"The Logbook" theme**: distinctive visual identity: Bricolage Grotesque +
  Space Mono, brand yellow/ink with marker-red accent pulled from the map pins;
  `/posts/` rebuilt as a route-line journey grouped by year
- Shared `_includes/head.html` and `_includes/scripts.html`; `map.css` for map
  pages; `Gemfile` for working local builds (modern Jekyll, not `github-pages`)
- Recovered 4 kit-review photos from the 2018 backup (`images/posts/`)

### Changed
- Logo migrated from a ~50KB base64 PNG sprite to SVG (`images/logo.svg` +
  `logo-hover.svg`), later updated to the cleaner ab-05 pin
- Unified the `<head>` across all pages (content vs map) so the map/chart pages
  now get fonts, GA4, SEO and favicon they previously lacked
- Home masthead restyled (Bricolage brand, Space Mono nav) with a Stories link

### Fixed
- Post titles were rendering as the logo (global `h1` rule); scoped to the home
  hero only
- Story posts rendered unstyled (post layout was missing the Bootstrap CSS link)
  and used dead Universal Analytics / deprecated meta, brought to parity via the
  shared head
- Content cleanup across all posts: mojibake (`donâ€™t` → `don't`), WordPress
  front-matter cruft and exposed author emails removed, dead Flickr shortcodes
  resolved, broken image paths fixed

## [2.3.0] - 2026-05-27

### Security
- Removed exposed Google Maps API key from Wellington Hills; key deleted from Google Cloud Console

### Changed
- Migrated Wellington Hills map from Google Maps to Leaflet + OpenTopoMap (no API key required)
- Migrated analytics from dead Universal Analytics (UA-22038364-1) to GA4 (G-BQRMNNRYYZ)
- Updated Bootstrap CSS and JS from 5.0.2/5.1.2 to 5.3.3 via CDN
- Removed Bootstrap SCSS source from repo (`_scss/`, 85 files), now CDN-loaded
- Extracted 50KB base64 logo from `custom.scss` to `images/logo.png`
- Updated Chart.js 3.6.0 → 4.5.1 and d3 7.1.1 → 7.9.0 on NZ Hills page

### Fixed
- Removed duplicate `<title>` tag on homepage (jekyll-seo-tag now owns it)
- Removed deprecated meta tags: `revisit-after`, `Reply-to`, `rating`
- Fixed `og:locale` from `en_US` to `en_NZ`
- Added missing `lang="en"` attribute to NZ Hills page
- Added `.DS_Store` to `.gitignore` and removed tracked instances

### Added
- Home navigation link (← Home) on Wellington Hills, NZ Hills, and Mohoe subpages
- Meta descriptions on all three standalone subpages
- `og:image` default (1024×1024 icon) via Jekyll front matter defaults
- Favicon and apple-touch-icon link tags in default layout
- Error handling for `walks.csv` load failure on NZ Hills
- SRI integrity hashes on all CDN-loaded scripts and stylesheets
- 20 keywords in README

## [2.2.0] - 2026-01-12

### Changed
- Mohoe Coffee Map location item colours: visited items set to yellow (`#FBCA12`)
  with bold weight; unvisited darkened from `#7f8c8d` to `#666`
  (the yellow-on-white legibility regression later fixed in 3.0.1)

### Fixed
- Missing newline at end of `mohoe/index.html`

## [2.1.0] - 2025-12-30

### Added
- **Mohoe Coffee Map** (`mohoe/`) - Interactive Leaflet.js map for tracking Mojo coffee locations
  - 25 Mojo locations across Wellington, Auckland, and Christchurch
  - Interactive map with markers and popups
  - Sidebar with location list and progress statistics
  - New location highlighting (🆕 badges)
  - Visited/pending status tracking
- Navigation link to Mohoe map in main menu
- **iPhone-friendly responsive design**:
  - Mobile layout with sidebar at top (40vh max height)
  - Touch-optimized interactions (44px minimum tap targets)
  - Safe area support for notches and Dynamic Island
  - Momentum scrolling with `-webkit-overflow-scrolling`
  - Proper viewport configuration for iOS web app
  - Responsive breakpoint at 768px

### Changed
- Updated navigation to include Mohoe link
- Enhanced location-based content section in README
- Map responsive: desktop (side-by-side) and mobile (stacked)

### Discovered
- 4 new Mojo locations (total increased from 24 to 25):
  - Mojo AUT - Auckland
  - Mojo Quay - Auckland
  - Mojo CSB Hospital - Wellington
  - The Beanery by Mojo - Wellington

## [2.0.0] - 2025-12-12

### Added
- **PARA Project Structure:** Reorganized entire project using Projects, Areas, Resources, Archives method
- **Code Cleanup:** Refactored Will's Superhero Adventure game with improved documentation
- **Comprehensive README:** Added detailed project documentation
- **Changelog:** Implemented version tracking and change history
- **JSDoc Comments:** Added function documentation throughout codebase
- **Configuration Constants:** Centralized magic numbers and configuration values

### Changed
- **Code Organization:** Separated concerns (DOM manipulation, game logic, configuration)
- **CSS Structure:** Added section headers and improved visual hierarchy
- **Variable Naming:** Improved clarity and consistency throughout codebase
- **Template Literals:** Replaced string concatenation with modern JavaScript syntax
- **Game State Management:** Centralized game state in single object

### Improved
- Code readability and maintainability
- Function organization and structure
- CSS organization with clear sections
- Game logic flow and clarity
- Error handling and validation

## [1.5.0] - 2025-12-11

### Added
- Will's Superhero Adventure game (`will/hero/`)
  - 9 different superhero personas
  - Multiple story branches with win/fail scenarios
  - Stats tracking (decisions, victories, failures)
  - Terminal-style interface
  - Click-to-choose and keyboard input support
  - Responsive design for mobile devices

### Changed
- Reorganized project structure with `will/` namespace
- Moved macaroon game to `will/macaroon/`
- Moved spacle project to `will/spacle/`

## [1.4.0] - 2025-12-10

### Added
- Project generation script (`generate-all-projects.sh`)
- Raycast quicklinks integration
- Projects database (projects.json)
- Interactive Projects HTML dashboard

### Changed
- Updated project metadata tracking
- Improved last modified date tracking
- Enhanced project status detection

## [1.3.0] - 2025-11-15

### Added
- Health tracking page
- New Zealand hills walking guides
- Wellington hills walking information
- Enhanced navigation structure

### Changed
- Updated site styling and layout
- Improved responsive design
- Enhanced mobile experience

## [1.2.0] - 2025-10-01

### Added
- Satellite Phones project documentation
- Enhanced kit review section
- Additional travel content

### Changed
- Updated blog post organization
- Improved category structure
- Enhanced post metadata

## [1.1.0] - 2025-09-01

### Added
- QR code generation page
- Enhanced icon system
- Additional brand assets

### Changed
- Updated favicon and app icons
- Improved asset organization
- Enhanced CDN structure

## [1.0.0] - 2025-06-09

### Added
- Initial Jekyll site setup
- Basic site structure and layout
- Blog post system
- Navigation and menu
- Footer and header components
- Basic styling with Bootstrap
- SEO plugins and configuration
- Sitemap generation
- 404 error page

### Changed
- Initial project creation

## [0.9.0] - 2025-05-01

### Added
- Design assets and branding
- Logo variations
- Font files (Batemans-Logos)
- Photo assets
- Design templates

## [0.5.0] - 2025-04-01

### Added
- Project planning and structure
- Initial design concepts
- Branding guidelines
- Asset collection

---

## Version Numbering

This project follows [Semantic Versioning](https://semver.org/):
- **MAJOR** version for incompatible changes
- **MINOR** version for new functionality (backwards compatible)
- **PATCH** version for bug fixes

## How to Contribute

When making changes, please:
1. Update this CHANGELOG.md file
2. Follow the format: `### Added/Changed/Fixed/Removed`
3. Include date in ISO 8601 format (YYYY-MM-DD)
4. Commit with descriptive message

## Release Process

1. Update version number in relevant files
2. Update CHANGELOG.md with all changes
3. Create git tag: `git tag -a v1.0.0 -m "Release version 1.0.0"`
4. Push changes and tags: `git push origin master --tags`

---

**Last Updated:** 27 June 2026
**Current Version:** 3.0.1
**Status:** Active Development
