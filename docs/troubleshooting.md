# Support, troubleshooting and FAQs

## I cannot sign in or cannot see a record

Confirm the intended app, account, company/community and role. Super admin, association admin and staff permissions limit publishing; anonymous visitors see only public content. A missing record may be a permission boundary; do not widen permissions to work around it. Ask the administrator to inspect the authorized scope and verification state.

## The screen looks stale or the new feature is absent

Compare the deployed version with the intended commit. Check pending rollout, frontend build-time configuration and the relevant data-refresh job. A merged PR does not prove live deployment. This personal repository is distinct from Blankcut/vine-notices (Notice Hub). Confirm which application serves a domain before changing production content.

## The integration failed or the result is missing

The app owns notice/meeting publication records; CINC provides integrated association context. Embedding sites display published content and should not become a second editing source. Inspect the source/provider response and stored attempt identifier. Reconcile uncertain outcomes before retrying to avoid duplicates. Report incomplete source coverage explicitly.

## The document/output is wrong

Check the source record, selected association, dates and generated contents. Do not distribute an output until its totals/content match the intended source. For upload/viewer failures, record the file type/size and visible error without sharing private contents in a public issue.

## How do we prove a fix worked?

Check draft visibility, authorized publication, anonymous embed output and cross-association denial. Record observed results and limitations in [release evidence](releases/TEMPLATE.md); use the [operations runbook](operations.md) for recovery.

## Escalation

Give repository maintainers the app/environment, served version, timestamp, screen, role/tenant scope, sanitized record/job reference, expected/actual behavior and steps already tried. Suspected data exposure goes through [private security reporting](../SECURITY.md), not a public support ticket.
