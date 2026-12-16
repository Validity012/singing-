# Quarter Tone

A static site built from a finished singing audit: what the recordings measured, what to fix first, an eight-week practice plan, an attribution sheet, and a printable wall sheet.

No build step, no framework, no CDN, no web fonts, no analytics. Open `index.html` from disk or drop the folder on any static host.

## Files

| Path | What it is |
|---|---|
| `index.html` | The verdict (quarter-tone typical, best takes at 17–19 c), the 32-take rug, seven ranked issues, the three first changes, what not to do |
| `plan.html` | The 30-minute day, the bad-day and three-minute versions, the fun track, weeks 0–8, tempo list, checkpoints, protocol, stall ladder |
| `artists.html` | All 32 measured files with their numbers, a singer field per row, live per-singer medians, JSON/CSV export and import |
| `resources.html` | Resources with `[read]` / `[listing]` / `remembered` labels, claim→source table, method, what is still missing |
| `wall-sheet.html` | One A4 page: rule, day, bad day, weeks, fun track, rehearsal, numbers, stalls. Print with background graphics on |
| `assets/site.css` | The only stylesheet |
| `assets/artists.js` | Attribution behaviour: storage, summary, export, import |
| `assets/artists.json` | The 32 measured rows, unchanged from `audit/results/audit.csv` |
| `assets/favicon.svg` | Paper square with a serif cent glyph |

## Deploy

- **Vercel / Netlify / any static host:** upload this folder as-is. No build command, no output directory setting beyond the folder root.
- **From disk:** works. `artists.html` needs no network: its data is embedded in the page, and names are stored in `localStorage`. Some browsers block storage on `file://`; the page says so in its status line.

## Data and privacy

- Every number comes from the three source documents (`audio_audit.md`, `fix_plan.md`, `training_plan.md`) and `audit/results/audit.csv`. Nothing was re-measured or rounded for display; phrase lengths are shown to one decimal from the CSV value.
- **No audio is included.** There are no media files in this folder.
- **No person-identifying filenames.** The attribution table uses song + take labels; the original filenames are not printed. The only names anywhere on the site are the ones a user types into the singer fields, and those live in that browser's `localStorage` and in files the user exports.
- `assets/artists.json` and the copy embedded in `artists.html` are generated from the same CSV in one pass; if the CSV changes, both must be regenerated (`gen_artists.py` in the design folder, then `reinject.py`).

## Identity

There was no existing brand, logo, colour or typeface for this project in the source folders. The wordmark “Quarter Tone ¢” and the favicon are **newly designed for this site**, not extracted from existing assets.

## Assurance

`SELF_REVIEW_ONLY`. Verified: 1440 px and 360 px full-page renders of all five pages, no horizontal overflow (`scrollWidth == clientWidth` at both widths), one `h1` per page, heading order without skipped levels, every internal link and `#fragment` resolved by script, the wall sheet at one A4 page (595.9 × 842.9 pt), and the attribution page's type → reload → summary → export CSV → export JSON → import → clear path exercised in Chrome.

Not verified: Safari and Firefox rendering; a screen-reader pass; machine-measured contrast ratios; a second person's design review.
