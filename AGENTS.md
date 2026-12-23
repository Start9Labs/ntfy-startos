# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Set Admin Password must `touch` the auth file before `ntfy user add`**, which refuses a missing file; a zero-byte one passes and ntfy creates its tables on first open.
- **Provision/Revoke Publisher are an API to dependents (canary today).** Don't change their ids, input shapes, or the order of Provision's result members, which canary reads by position; and keep the account tied to `caller`, never to the input.
- **canary imports `uiHostId` and `uiInterfaceId` from `startos/utils.ts`** — renaming or moving them breaks its build.
