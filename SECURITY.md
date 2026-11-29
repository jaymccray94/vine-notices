# Security reporting and safe evidence

Report suspected vulnerabilities privately to the repository maintainers using GitHub private vulnerability reporting when available. If unavailable, ask the repository owner for a private reporting channel; do not open a public issue containing exploit details, credentials or personal records.

Include the affected commit/environment, a sanitized reproduction, expected/actual authorization and potential scope. Do not exploit other tenants or retrieve unrelated customer data. Maintainers should contain access, preserve sanitized audit evidence, rotate exposed credentials in the managed secret store, patch and verify the denied path as well as intended access. Never commit real secrets, request bodies with personal information, production database dumps or unredacted screenshots. Follow existing incident guidance and document recovery decisions privately.
