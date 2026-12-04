# E32 Sports homepage

Run these commands from `website/`:

```sh
pnpm install --frozen-lockfile
pnpm start
pnpm build
```

Eleventy builds the static site to `_site/`. Deploy that directory as the site root. Asset references work on a root domain or under a GitHub Pages repository path.

## Source design and signup

The Pug pages live in `src/`. The shared layout and homepage sections live in `src/_includes/`. Edit `src/_includes/spotlight.pug` to update the featured stories carousel.

- **Tally:** The signup card embeds the live Tally form from `src/_includes/tally.pug`. Manage fields, text colors, and consent in Tally. Verify the form on the dark card and check that submissions include email, consent, and any selected sports.

The homepage uses the supplied v6 layout, artwork, two-slide spotlight, and Instagram Reels section. The bundled privacy notice is the draft from the package.

The local preview uses the same live Tally form. A submission from localhost is recorded in Tally.

## Instagram Reels

Provide an authorized Instagram access token for the E32 Sports professional
account as the private build environment variable `INSTAGRAM_ACCESS_TOKEN`.
Eleventy reads recent media at build time and publishes Reel links, thumbnails,
and series labels based on caption hashtags. Rebuild to pick up new Reels.
Without a token, the gallery uses the snapshot in `src/_data/reelsFallback.json`.
The public Instagram profile embed exposed four verifiable videos on December 3, 2026.

## GitHub Pages deployment

The contents of this directory are the root of the `e32sports/website`
repository. In that repository, select **Settings → Pages → Source → GitHub
Actions**. The Pages workflow runs on pushes to `main` and can also be run
manually from **Actions** on the default branch. It publishes the Eleventy
`_site/` output.

To use the Instagram API during deployment, add `INSTAGRAM_ACCESS_TOKEN` under
**Settings → Secrets and variables → Actions**. The workflow uses the bundled
Reels snapshot when the secret is absent.
