# China Adventure

Live site: https://china-trip-website.vercel.app

A Next.js travel site deployed through the Vercel GitHub integration.

## Local development

Use pnpm with the committed lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm build` to create a production build.

## Pageviews

`app/layout.tsx` loads `https://metrics.aljufairi.org/script.js` with the site's public website ID. The tracker counts pageviews and deduplicates query/hash-only navigation. It sends origin/path and origin-only referrers, no queries/fragments/titles or custom events; it uses no cookies/storage, honors Do Not Track, and does not enable replay. Existing Vercel Analytics remains unchanged.

The private dashboard requires Tailscale and an app login. No analytics secret belongs in this repository. Change the layout's public website ID if moving the deployment to a different Umami instance.
