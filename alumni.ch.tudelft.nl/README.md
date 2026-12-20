# alumni.ch.tudelft.nl

Source for [alumni.ch.tudelft.nl](https://alumni.ch.tudelft.nl), the website of
Constantijn Huygens (CoH), the alumni committee of W.I.S.V. 'Christiaan
Huygens'. Built with [Eleventy](https://www.11ty.dev/).

## Project layout

```
_data/           Site-wide data (nav, blogroll, build-time year)
_includes/       Templates (base layout + event/page layouts)
events/          One Markdown file per event, newest + past
pages/           Static pages (About, Committee, Membership, ...)
public/          Passthrough assets (CSS, images, JS)
eleventy.config.js
```

Everything in `public/` is copied to the site root at build time, so an image
at `public/images/foo.jpg` ends up at `/images/foo.jpg`.

## Run locally

Prerequisite: Node 20 or later.

```sh
npm install
npx @11ty/eleventy      # builds into _site/
cd _site
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

For live-reload while editing:

```sh
npx @11ty/eleventy --serve
```

## Add a new event

1. Copy the most recent event from `events/`:

   ```sh
   cp events/newyear-2027.md events/newyear-2028.md
   ```

2. Edit the front matter — at minimum `title`, `shortTitle`, `eventDate`,
   `startTime`, `endTime`, `location`, `signupUrl`, `image`.

3. Drop the hero image at `public/images/<slug>.jpg` matching the `image:` path
   in the front matter.

4. Rebuild. The homepage automatically splits upcoming vs past based on
   `eventDate`, and the sidebar Calendar updates on every page.

### Participants

If you want to list attendees on an event page, add a `participants` block in
the front matter. Honorary members and CoH are rendered as separate groups
above everyone else.

```yaml
participants:
  honorary:
    - Ank Voets
    - Frans Ververs
  coh:
    - Waded Oudhuis
    # ...
  other:
    - Amanda
    - Dany
```

Who's an honorary member: <https://ch.tudelft.nl/association/honorary-members/>.

## Update the committee

Edit `pages/committee.md`. The list on the page is the single source of truth.

## Update other content

- Nav items: `_data/site.yaml`
- Sidebar links: `_data/site.yaml` (`blogroll`)
- Site title / tagline / absolute URL: `_data/site.yaml`
- Static pages (About, Membership, Privacy, etc.): `pages/*.md`

## Deploy

This directory is one of many archived-static hosts served by a single nginx
container. The repo root `Dockerfile` has a multi-stage build that runs
Eleventy on this directory in stage 1 and copies the output into
`/usr/share/nginx/html/alumni.ch.tudelft.nl` in stage 2. Pushing to `main`
triggers the GitHub Action, which builds and pushes the image to GHCR.

Source files (markdown, templates, `public/`, `node_modules/`, `_site/`) are
**not** served; only the built output is in the final image, via a
`COPY --exclude=alumni.ch.tudelft.nl` in stage 2 of the Dockerfile.
