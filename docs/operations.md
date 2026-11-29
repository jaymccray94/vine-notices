# Operations runbook

## Ownership and target

Repository maintainers own technical operation; the authorized release operator owns deployment and verification. This personal repository is distinct from Blankcut/vine-notices (Notice Hub). Confirm which application serves a domain before changing production content.

Use the current hosting project's configured domain and served version. A URL in an old README or a healthy container is not proof that the expected release is serving. If the repository is onboarded to Blank Cut, follow its managed guide: update/check the CLI as required, inspect app context, promote through the supported workflow and confirm `blankcut status --app <confirmed-app>` has no pending change. Do not infer the app identifier from a similarly named repository. For other hosts, use the existing deployment configuration and provider status; do not introduce a second host during a documentation change.

## Release procedure

1. Review the PR, relevant checks, migrations, configuration names and feature acceptance plan.
2. Confirm a recoverable database/storage backup before any stateful change. Keep credentials in the managed secret store and confirm configuration reaches the running workload.
3. Deploy through the existing pipeline. Record the build SHA, deployed image/version and target independently.
4. Verify health and then the actual journey: Check draft visibility, authorized publication, anonymous embed output and cross-association denial.
5. Inspect integration results and duplicate/retry behavior where the change affects writes. Record the result in [release evidence](releases/TEMPLATE.md) and update user/support guides.

## Failure investigation

Capture time, deployed version, sanitized request/job identifier, role, tenant and observed error. Check application logs, authentication, database/schema compatibility, storage access and the relevant provider result. Do not paste secret values or raw customer payloads into issues. The app owns notice/meeting publication records; CINC provides integrated association context. Embedding sites display published content and should not become a second editing source.

## Recovery and rollback

Pause the affected write/dispatch path using its existing controls when repeat attempts could duplicate external actions. Reconcile provider IDs before retrying. Redeploy the last known compatible application version through the existing pipeline; do not assume code rollback reverses a database migration or an email/CINC write.

Before restoring data, identify the exact tenant/database, backup timestamp and object-storage dependencies. Restore into an isolated target first, validate counts and representative records with the owner, then use an approved cutover. Backup schedule, retention, point-in-time recovery and restore credentials must be confirmed in the hosting account: this source review did not verify those settings or perform a restore drill. Record them and the drill outcome privately before claiming recovery readiness.

See [troubleshooting](troubleshooting.md) and [documentation policy](documentation-policy.md).
