# Documentation maintenance

Documentation is part of the change, not a separate cleanup task. The change author updates it; the reviewer checks accuracy; the release operator records the actual deployment and user-journey result. Repository maintainers own this baseline.

## Required pages

The [index](index.md) maps the product, architecture, development, operations, role-specific user guide and troubleshooting pages. Root README, AGENTS, CONTRIBUTING, SECURITY and .env.example remain entry points. Preserve existing detailed manuals and link to them instead of duplicating policy.

## Every pull request

State `Documentation impact: updated - <specific explanation>` or `Documentation impact: none - <specific reason>` in the PR body. Cover user behavior, configuration, operations and architecture, including permission and data-ownership changes. State `Substantial change: yes` or `Substantial change: no`.

New integrations, permission changes, workflows and database migrations require a document under `docs/features/` using the [feature template](features/TEMPLATE.md). Record the problem, expected behavior, screens, permissions, data changes, failures, implementation sequence, rollout, acceptance evidence and final outcome. Small corrections do not need a separate design document. Record durable tradeoffs in [an ADR](decisions/TEMPLATE.md).

Run `node scripts/test-documentation.mts` and `node scripts/check-documentation.mts`. If package scripts, runtime declarations or configuration names changed, update the affected prose, then run `node scripts/check-documentation.mts --refresh-map`. The map contains names and commands, never environment values. Do not refresh it merely to silence an unexplained change.

## Releases and ongoing checks

The Documentation workflow runs on pull requests, default-branch pushes, published releases, manual dispatch and weekly. It validates baseline files, maintained-page local links, command/configuration inventory and PR declarations. It uses no application secrets and cannot certify prose accuracy or production behavior. Keep the Documentation check required in repository branch rules where the organization permits; adding the workflow alone does not change branch protection.

Before publishing a GitHub release, commit `docs/releases/<tag>.md` using the [release template](releases/TEMPLATE.md). Replace tag characters outside letters, digits, dot, underscore and hyphen with hyphens. The published-release check requires `Verification: passed` or `Verification: not-required`, with a concrete `Evidence:` line. A failed post-publication check reports incomplete evidence; it does not undo a published release. For continuous deployments without tags, use a release record named for the commit and review it before marking the rollout complete.

A successful build, platform health and an actual user journey are separate facts. Record the served commit/version, affected roles, company/community, browser/device, expected/actual behavior, external provider results and rollback readiness. Keep personal data and credentials out of evidence. If verification is blocked, write the blocker and leave the release incomplete; never mark it passed by inference.

## Definition of done

Implemented, checked, documented, deployed where required, and verified in the actual user workflow. Record remaining limitations explicitly. Source-reviewed documentation is not a claim that every described integration is configured in production.
