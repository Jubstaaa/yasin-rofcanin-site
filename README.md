# Yasin Rofcanin Site

Beta of yasinrofcanin.com, the personal academic site of Professor Yasin Rofcanin: home, about me, keynote talks, publications, opinions (media appearances linking to the original articles) and contact. The beta sends `noindex` on every page.

## Architecture

```mermaid
flowchart LR
    content[lib/content/ one file per entity] --> pages[app/ routes]
    assets[lib/content/assets/] --> pages
    pages -->|next build, output export| out[out/ static files]
    out -->|deploy-actions static| caddy[Shared Caddy on the droplet]
    visitor[Visitor] --> caddy
```

A Next.js static export. Content lives in `lib/content/`, one file per entity, and pages import the entity files directly; images sit next to it in `lib/content/assets/`, and the hero video is in `public/videos/`. Editing the site means editing those files.

- The site was originally backed by Payload CMS on MongoDB. The CMS was removed: all content was exported once into `lib/content/`, which is now the source of truth.
- `lib/metadata.ts` gives every route the same metadata through `pageMetadata()`.

## Getting started

```sh
bun install
bun run dev
```

No environment variables are needed to build the site.

## Development

```sh
bun run format:check && bun run lint && bun run typecheck && bun run test
bun run build && bun run lighthouse
```

## Deployment

Every push to `main` runs `deploy.yml`: it builds the export, sanity-checks the output and ships `out/` with the `static` action of [deploy-actions](https://github.com/Jubstaaa/deploy-actions), an atomic switch that rolls back if the site stops answering.

Pull requests run Lighthouse CI on the home, about, contact, opinions and publications pages. The crawlability audit is skipped because the beta sends `noindex` on purpose, and `/keynote-talks` is not audited because its findings all come from the embedded Elfsight LinkedIn widget, which the site does not control.

## License

[MIT](LICENSE)
