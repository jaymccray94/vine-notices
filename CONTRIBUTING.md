# Contributing

Use a focused branch and pull request; preserve existing local changes. Follow [AGENTS.md](AGENTS.md) and the [development guide](docs/development.md). Review existing source and documentation before changing behavior.

Every PR explains its documentation impact and verification. Follow the [documentation policy](docs/documentation-policy.md); substantial work needs a feature plan and acceptance evidence. Verify tenant/role restrictions alongside the happy path. Run the existing checks appropriate to the change and the documentation checker. Never seed production or trigger external communications merely to make a test pass. Changes to credentials, migrations and provider writes require the applicable authorization and recovery plan.
