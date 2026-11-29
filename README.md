# vine-notices

## Application documentation baseline

Community notice and meeting publication with public embeds.

Repository: [jaymccray94/vine-notices](https://github.com/jaymccray94/vine-notices). Maintained by the repository maintainers for Vine Management; the change author and release operator own the update and verification evidence. [Start with the documentation index](docs/index.md).

This personal repository is distinct from Blankcut/vine-notices (Notice Hub). Confirm which application serves a domain before changing production content.

Local setup (use an isolated database and integration sandbox; see [development](docs/development.md) for prerequisites):

```sh
npm ci
npm run dev
```

Required configuration names: [.env.example](.env.example). Never copy production credentials into examples. See [operations](docs/operations.md) for deployment verification and recovery, and [documentation policy](docs/documentation-policy.md) for the release definition of done.

## Existing project reference

The material below is retained for detail and history. Use the documentation index above for the current baseline and distinguish historical deployment instructions from verified runtime state.

# VineAdmin Notices & Meetings

FL-compliant HOA notice and meeting management application for Vine Management Group.

## Features

- **Admin Notices** — 13 FL-compliant notice types with PDF upload/download
- **Admin Meetings** — Meeting records with video, agenda, and minutes URLs
- **AI Meeting Notices** — Auto-generate FL-statutory board/annual meeting notices
- **AI Meeting Minutes** — Record motions, action items, generate formatted minutes
- **Public Embed Pages** — Embeddable notices/meetings via association slug URLs
- **Public Document API** — Returns only `isPublic` + `current` status documents
- **Magic Link Auth** — 6-digit code, Bearer tokens, 24h expiry
- **Per-Association RBAC** — super_admin, association_admin, staff roles
- **CINC OAuth2 Integration** — Settings UI, test connection, sync

## Tech Stack

- **Frontend:** React + TypeScript + Vite + Tailwind + shadcn/ui
- **Backend:** Express.js + TypeScript
- **Auth:** Magic link (Bearer tokens)
- **Validation:** Zod schemas

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
NODE_ENV=production node dist/index.cjs
```

## Railway Deployment

Connect this repo to Railway. The `railway.json` and `Dockerfile` are pre-configured.

Set custom domain: `notices.vinemgmt.app`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |

## Seeded Users

- `jay@vinemgt.com` (super_admin)
- `admin@vinemgt.com` (super_admin)
