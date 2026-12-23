# makeupbynabiaxaleeza.com

Website for **Makeup by Nabia x Aleeza** — bridal and party makeup artistry.

Static site. No build step, no dependencies, no backend. Plain HTML, CSS and
vanilla JavaScript, deployed on GitHub Pages.

---

## Editing the site

Almost everything you'll ever want to change lives in **one file: `js/config.js`**.
Open it, change the values, save, commit. The pages read from it at load.

### Before going live — required

In `js/config.js`, replace these placeholders:

| Field | What to put |
|---|---|
| `whatsapp` | Real number, country code first, digits only (e.g. `923001234567`) |
| `instagram` | Instagram handle without the `@` |
| `city` / `region` | Real service area — also used for Google search data |
| `email` | An address, or leave as `null` to hide the email link everywhere |

### Prices

Edit `party`, `bridal.items` and `additional` in `js/config.js`.
Prices appear on the home page automatically — don't edit the HTML.

Also update the matching numbers in the `application/ld+json` block at the
bottom of `index.html` so Google shows correct pricing.

### Policies

Edit the `policies` array in `js/config.js`. Each entry:

```js
{ title: "Short heading", text: "Full policy wording here.", open: true }
```

`title` is the accordion heading, `text` is the full wording shown when it's
expanded and on `/policies.html`. `open: true` pins it open on the home page. Policies render on both
the home page and `/policies.html` from this one list.

### Photos

1. Put image files in `assets/img/` (portrait, roughly 4:5, under ~400 KB each).
2. In `js/config.js`, update `hero`, `about`, and the `portfolio` array.

```js
{ src: "assets/img/bride-ayesha.jpg", tag: "bridal", alt: "Barat bridal makeup" }
```

`tag` must be `bridal`, `party` or `mehndi` — it drives the gallery filters.
Add as many entries as you like; the home page shows the first 8, and
`gallery.html` shows all of them.

The current `.svg` files are placeholders. Delete them once real photos are in.

---

## How booking works

There is no server and no database, so nothing can break and no enquiry can be
lost in a spam folder.

The form on the home page validates the fields, then builds a formatted message
and opens WhatsApp with it already written:

```
*NEW BOOKING ENQUIRY*

Name: …
Date: …
Day: …            ← worked out automatically from the date
Package: …
Event: …
Number of people: …
WhatsApp contact: …
Ready time: …
Location: …

I have read and agree to all policies.
```

The client just presses send. The policy-agreement checkbox is required, and the
agreement line is included in the message.

---

## Local preview

No tooling needed — open `index.html` in a browser.

For a proper local server:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Deployment

Pushing to the `main` branch publishes the site via GitHub Pages.

### Custom domain — do this second

The custom domain is **not switched on yet**, on purpose: until DNS points at
GitHub, a `CNAME` file would redirect the working `github.io` address to a
domain that doesn't resolve, and the site would look broken.

So: set up DNS first, confirm it has propagated, then turn the domain on.

At your domain registrar, set these records:

**Apex domain** — four `A` records pointing to:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

**www** — one `CNAME` record pointing to `<github-username>.github.io`

Once those records resolve, go to **Settings → Pages → Custom domain**, enter
`makeupbynabiaxaleeza.com` and save. GitHub writes the `CNAME` file for you.
Tick **Enforce HTTPS** once the certificate is issued (can take up to 24h).

A local `CNAME.txt` is kept in the working folder as a reminder of the intended
domain; it is git-ignored and does nothing.

---

## Structure

```
index.html        Home — hero, about, pricing, portfolio, policies, booking
gallery.html      Full portfolio with filters and lightbox
policies.html     Full policy text, linkable to send to clients
404.html          Not-found page
css/styles.css    All styling and design tokens
js/config.js      ← all editable content
js/main.js        Rendering and interaction
assets/img/       Photography
CNAME             Custom domain for GitHub Pages
.nojekyll         Stops Pages running Jekyll on the files
```
