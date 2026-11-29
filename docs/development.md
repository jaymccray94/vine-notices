# Development

React/Vite, Express/TypeScript and PostgreSQL/Drizzle.

## Setup

Read [AGENTS.md](../AGENTS.md) and existing setup references in the [index](index.md). Use the runtime/package-manager versions declared by the repository. Configure an isolated development database and test provider accounts from [.env.example](../.env.example); store actual values only in ignored local configuration or the managed secret store. Browser-prefixed variables are public and must not contain secrets.

```sh
npm ci
npm run dev
```

For Python repositories, the commands above install dependencies; consult the source entrypoint and existing README for the server command. For Node repositories, review the exact scripts below before using database or seed tasks. Do not apply production migrations during local setup.

## Commands and configuration

[repository-map.json](repository-map.json) lists every tracked package's script commands/runtime declarations and example configuration **names only**. It is validated against source in CI. Run existing lint/typecheck/test/build scripts appropriate to the changed component; if a command is absent, do not claim that check ran. For Python, use the configured test suite and dependency manifest rather than assuming npm is required for the application.

The standalone documentation check uses Node 22+ and no application dependencies:

```sh
node scripts/check-documentation.mts
# Only after reviewing changed commands/configuration and updating the prose:
node scripts/check-documentation.mts --refresh-map
```

## Common package scripts

Run these from the directory containing the named manifest, using its package manager. Test/build commands may require an isolated database; do not substitute production configuration.

| Manifest | Script | Declared command |
| --- | --- | --- |
| `package.json` | `dev` | `NODE_ENV=development tsx server/index.ts` |
| `package.json` | `build` | `tsx script/build.ts` |
| `package.json` | `start` | `NODE_ENV=production node dist/index.cjs` |
| `package.json` | `check` | `tsc` |

## Database and integration changes

Review existing schema/migrations, create a forward-compatible migration, test it on isolated data and record backup/rollback implications. Never edit a previously applied migration to hide drift. Document changed auth scopes, source ownership, timing and provider failure behavior. Use synthetic records and explicit QA labels for workflow tests.

## Acceptance

Check draft visibility, authorized publication, anonymous embed output and cross-association denial.

Follow [documentation policy](documentation-policy.md). Preserve existing specialized manuals linked from the index.
