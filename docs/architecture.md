# Architecture

React/Vite, Express/TypeScript and PostgreSQL/Drizzle.

## Data ownership and integration behavior

The app owns notice/meeting publication records; CINC provides integrated association context. Embedding sites display published content and should not become a second editing source.

Super admin, association admin and staff permissions limit publishing; anonymous visitors see only public content.

Integration updates occur through the handlers/jobs configured in source. Confirm the deployed schedule or webhook before promising a refresh interval. Preserve identifiers, attempt history and provider results. On a timeout or uncertain response, reconcile the existing attempt before retrying an external write. A failed refresh must remain visible rather than silently becoming empty data.

## Source map

- [server](../server)
- [client](../client)
- [Dockerfile](../Dockerfile)

See [command/configuration inventory](repository-map.json), [operations](operations.md) and [product boundaries](product.md). Document architectural changes and their reasons in [ADRs](decisions/TEMPLATE.md).
