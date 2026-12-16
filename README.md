# Duet

A static singing guide and practice journal for friends.

Visual concept — an illustrated songbook with two singing birds, warm paper (#fffaf0), blue ink (#123441), vermilion (#ab3726), mint (#cee5db) and sun yellow (#ffce64).

Open index.html directly or use Vercel with Other, no build command and the repository root as output. No packages, accounts or network requests are needed for the app. Resource links open external websites.

Edit the trusted resources array in assets/resources.js. Each row contains stage digits (0 pitch through 4 harmony), title, source, description, URL and optional Paid flag. Watch links carry an unconfirmed label. The Learn page credits the teaching sources. Session lengths and readiness checks are suggestions.

Tracker stores all profiles and the active index in localStorage under duet.v1. Profiles share one browser and are not private from one another. File URL storage varies by browser. Use a stable hosted origin for regular practice. If storage fails, export before leaving. Weeks start Monday in local calendar dates. Streaks count consecutive weeks with practice including this week. Song titles in old logs are snapshots.

Backups & transfer downloads or copies a versioned JSON file for all singers. Import by file or pasted text. A valid import replaces all profiles after confirmation. Export first to keep a previous version. No sync or merging.