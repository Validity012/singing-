# Putting Quarter Tone online

This folder is a finished static site. There is no build step, no install, no
database, no account system and no external service. Publishing means copying
these files somewhere that serves them over HTTP.

Everything below assumes the folder you upload contains `index.html` at its top
level, next to `plan.html`, `artists.html`, `resources.html`,
`wall-sheet.html` and `assets/`. `site.zip` is already arranged that way:
unzip it and the files are at the top level, not inside a second folder.

---

## 1. Vercel — the one you said you would use

You end up with: `https://<project-name>.vercel.app`

Free on the Hobby plan, no expiry, no build step. Two realistic routes.

**Route A — Vercel CLI, from inside this folder** (no Git)

1. Open a terminal in the `site` folder — the one with `index.html` in it.
2. Run `npx vercel`. The first run installs the CLI and asks you to log in: it
   prints a link you approve in the browser.
3. Answer the setup questions: link to an existing project — **No**; project
   name — `quarter-tone`; directory — Enter for `./`; modify settings — **No**.
4. It uploads and prints the live URL. The first deployment of a new project is
   always a production one, so the site is live already.
5. To update later, `npx vercel --prod`. Without the flag you get a *preview*
   deployment at a different URL, which is not the address you shared.

This leaves a hidden `.vercel` folder in `site/` remembering the project. Leave
it; it breaks nothing.

**Route B — import a Git repository in the dashboard** (no terminal)

1. Put these files in a GitHub repository, contents at the top level, as in the
   GitHub Pages section below.
2. Go to <https://vercel.com/new>, sign in, and under **Import Git Repository**
   pick the repository — connect GitHub first if the list is empty.
3. Set **Framework Preset → Other** and **Root Directory** `./`; leave **Build
   Command** and **Output Directory** untouched. Click **Deploy**.

A private repository under your own account is fine on the free plan; a private
one owned by a GitHub *organisation* cannot deploy to a Hobby account.

**Which is less friction if you are not a developer?** Route B — all browser,
and updating is a drag-and-drop onto the repository page. Route A needs a
terminal and installs a Node tool; it is shorter only if you already use one.
A third way exists: <https://vercel.com/drop> takes the folder or `site.zip` by
drag-and-drop and deploys before you have an account — but that deployment
expires on a countdown unless you claim it with a free account, so it is a way
to look at the site online in a minute, not where to keep it.

**No build command, no framework to pick.** This site is HTML, CSS, one JSON
file and one script: no `package.json`, nothing to compile. Set **Framework
Preset** `Other`, override **Build Command** and leave it empty, leave **Output
Directory** on the default, add no environment variables. `Other` is what makes
Vercel serve the project root — there is no `public/` folder — which is where
`index.html` sits. It does show a short build step, because Vercel's no-build
shortcut skips folders containing JavaScript and this one has
`assets/artists.js`. Seconds, not minutes.

**The result is public.** A plain deploy is a public URL with no password on the
free plan, so "personal use" here means *unlisted*, not private: anyone with the
link reads every page and the `artists.json` table, and search engines can index
it. `robots.txt` is a request, not a lock. `DEPLOY.md` and `README.md` get
published too — delete them from the copy you deploy.

To lock it down for real:

- **Free, and right for one reader:** **Deployment Protection → Vercel
  Authentication**, scope **All Deployments**. Included on the free plan;
  visitors must sign in to a Vercel account you have granted access to — for a
  page only you open, that is your own. Hobby allows one external user, so a
  second person means Pro.
- **Password Protection:** Pro only — $20 a month, plus $20 a month per
  protected project.
- **Cloudflare Access:** free to 50 users, but needs a domain on Cloudflare's
  nameservers. It will not wrap a `<project>.vercel.app` address, and Vercel
  does not support being proxied through Cloudflare. Only if you buy a domain
  anyway.

**Updating afterwards.** Route A: `npx vercel --prod` again. Route B: change the
files in the repository — GitHub's web uploader counts — and Vercel rebuilds.
A folder dropped onto the project in the dashboard also works.

**Custom domain.** Vercel resells at cost: a `.com` is $11.90 a year to register
and $11.90 a year to renew, WHOIS privacy included
(<https://vercel.com/domains/pricing>). Attaching one you already own is free.
For a page you open alone it is not worth it — `quarter-tone.vercel.app` is
free, permanent and as short to type. It becomes worth it if you share the site,
or want the address to outlive a project rename.

---

## 2. Netlify Drop — the shortest path (about 2 minutes)

You end up with: `https://<name>.netlify.app`

1. Open <https://app.netlify.com/drop> in a browser.
2. If it asks you to sign in, sign in with GitHub, GitLab, Bitbucket or email.
   It is free, and signing in is what keeps the site from expiring.
3. Drag the whole `site` folder — or drag `site.zip` — onto the dashed drop
   area. Do not drag the individual HTML files.
4. Wait for the upload bar to finish. The page shows the live address, usually
   `https://something-random-123456.netlify.app`. That URL is live already.
5. To make the address readable: **Site configuration → General → Site details
   → Change site name**, type a name such as `quarter-tone`, and save. The site
   moves to `https://quarter-tone.netlify.app`.
6. To publish a change later, repeat the drag-and-drop on the same site, or
   connect it to a Git repository.

Menu labels occasionally move; if a label is not where this says, look for
"Site configuration" and "Change site name".

**Folder name matters here.** Netlify suggests the folder name as the site
subdomain, so rename the folder from `site` to something you would be happy to
show, lowercase with hyphens: `quarter-tone`, `singing-fix`, `choir-plan`.
Renaming `site` breaks nothing inside the folder.

---

## 3. GitHub Pages — good if the group already uses GitHub

You end up with: `https://<username>.github.io/<repository>/`

1. Sign in at <https://github.com> and create a new repository:
   **+ → New repository**. Name it, for example, `quarter-tone`, choose
   **Public**, and create it. Do not add a README or .gitignore.
2. On the empty repository page click **uploading an existing file**.
3. Open the `site` folder on your computer and drag its **contents** into the
   upload area: the five `.html` files, `README.md`, `DEPLOY.md` and the
   `assets` folder. Do **not** drag the `site` folder itself — that would put
   everything one level too deep and the site would 404.
4. Click **Commit changes** and wait for the upload to finish.
5. Go to **Settings → Pages**. Under **Build and deployment**, set
   **Source** to **Deploy from a branch**, **Branch** to `main` and the folder
   to `/ (root)`. Click **Save**.
6. Wait one to two minutes, reload the page, and the address appears at the top:
   `https://<username>.github.io/quarter-tone/`.

**Privacy warning:** on a free GitHub account a Pages site can only be
published from a **public** repository. The files, including the data table,
are then public and searchable. Pages from a private repository requires a paid
GitHub plan. If that is not acceptable, use the Vercel or Netlify Drop sections
above and read the privacy section below.

The site uses relative links throughout, so living under `/quarter-tone/`
instead of at a domain root works — this was tested by serving it from a
subdirectory.

---

## 4. Any static host — your own domain or existing web space

You end up with: `https://yourdomain.com/` (or `https://yourdomain.com/folder/`)

Any host that serves files works: cPanel/shared hosting, Cloudflare Pages,
Vercel, GitHub Pages, an S3 bucket, a university web server. Upload the
**contents** of `site.zip`, not the folder containing them.

**cPanel or similar (most common with a domain):**

1. Log in to the host's control panel and open **File Manager**.
2. Open `public_html` (sometimes called `www` or `httpdocs`).
3. Click **Upload**, choose `site.zip`, and wait for it to finish.
4. Back in File Manager, right-click `site.zip` and choose **Extract**.
5. Delete the zip afterwards, and confirm `index.html` sits directly inside
   `public_html`. Visit `https://yourdomain.com`.

**Cloudflare Pages (free, no server):**

1. Go to <https://dash.cloudflare.com> → **Workers & Pages → Create → Pages →
   Upload assets**.
2. Name the project, drag the folder or zip, and click **Deploy**.
3. You get `https://<project>.pages.dev`.

If you upload into a subfolder instead of the web root, the URL is
`https://yourdomain.com/<folder>/`. Keep the folder name lowercase and without
spaces.

---

## Keeping it private

What is in this folder: 32 de-identified measurement rows (song plus take
label), pitch and recording statistics, and the practice plan. There is **no
audio**, no original filenames, and no singer names. The attribution page lets
a reader type names, but those stay in that reader's browser (`localStorage`)
and are never sent anywhere.

Even so, a list of the songs a group recorded is identifying to the group.
Decide before publishing:

- **"Unlisted" is not private.** A Netlify or Pages URL that is hard to guess
  is still public to anyone who has the link, and search engines can index it.
  Do not treat it as access control.
- **Free and genuinely restricted:** put the site behind Cloudflare Access
  (Cloudflare Zero Trust, free for small teams up to 50 users) by serving it
  through Cloudflare Pages. Visitors must sign in with an email address you
  approve.
- **Netlify password protection** is a paid feature, not part of the free
  Drop plan.
- **Simplest private option:** do not host it publicly at all. Send the zip
  through a restricted Google Drive or Dropbox link, or read it locally by
  double-clicking `index.html`.
- **If you do publish it openly:** delete `README.md` and `DEPLOY.md` from the
  uploaded copy first — they are working notes, not part of the site — and add
  a `robots.txt` containing `User-agent: *` / `Disallow: /` if you want search
  engines to stay away. That is a request, not a lock.

---

## After publishing — a 60-second check

1. Open the URL. The paper-coloured page with "You don't have a bad ceiling.
   You have a bad floor." should appear, with the masthead navigation.
2. Click all five navigation items: The verdict, Eight weeks, Who sang it,
   Resources, Wall sheet. None should 404.
3. On a phone, open the site and check that the page scrolls only vertically
   and the navigation wraps into two columns rather than running off-screen.
4. Open **Wall sheet**, press the browser's Print command, and preview. The
   navigation, footer and toolbar must disappear and the sheet must fit one A4
   page. Turn on "Background graphics" for the shaded cells.
5. On **Who sang it**, type a name into any field. A summary card should appear
   immediately and the name should still be there after a reload.

If a page 404s, the usual cause is uploading the folder instead of its
contents, so `index.html` ends up at `/site/index.html`. Move the files up one
level and it will work.
