# Yasin Rofcanin Site

Beta of yasinrofcanin.com, the personal academic site of Professor Yasin Rofcanin. Pages: home, about me, keynote talks, publications, opinions (media appearances linking to the original articles) and contact. The beta sends `noindex` on every page.

The site was originally backed by Payload CMS on MongoDB. The CMS has been removed: all content was exported once into `lib/content/`, which is now the source of truth, and the site is built as a static export. Editing the site means editing one file per entity there; pages import the entity files directly. Images live next to the content in `lib/content/assets/` and are imported where they are used; the hero video is in `public/videos/`.

## Getting started

```sh
bun install
bun run dev      # next dev
bun run build    # static export to out/
bun run lighthouse   # Lighthouse CI against out/ (after a build)
```

No environment variables are needed to build the site.

## Development

```sh
bun run lint
```

### Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19, TypeScript
- Tailwind CSS 4 (theme in `app/globals.css`), Framer Motion, Swiper
- Bun

### Layout

```
app/                      routes; root layout holds the header, footer and fonts
  _components/            parts used by more than one route
    home/                 parts used only by the home page
  about-me/_components/   parts used only by /about-me
lib/content/              site content, one file per entity (profile, blogs, publications, ...)
lib/site.ts               site URL and the default Open Graph image
lib/metadata.ts           pageMetadata(): the metadata every route shares
lib/cn.ts                 class-name helper
```

## Deployment

`.github/workflows/deploy.yml` builds the export on every push to `main`, sanity-checks the output, and ships `out/` to the droplet with `Jubstaaa/deploy-actions/static` (atomic switch, rolls back if the site stops answering), where Caddy serves it.

Pull requests also run Lighthouse CI (`lighthouserc.json`) on the home, about, contact, opinions and publications pages: below 0.9 for performance, 0.95 for accessibility and best practices, or 1 for SEO fails. The site sends `noindex` on purpose while it is in beta, so the crawlability audit is skipped (`skipAudits`) and every other SEO audit still counts. `/keynote-talks` is not audited: its contrast, tap-target and third-party-cookie findings all come from the embedded Elfsight LinkedIn widget, which the site does not control. The workflow reads the `DO_SSH_KEY`, `DO_HOST`, `DO_USER` and `DO_KNOWN_HOSTS` repository secrets.

## License

[MIT](LICENSE)
