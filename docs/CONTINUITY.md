# Project continuity plan

`faxdrop-mcp` is maintained by a single individual (`@klodr`).
This document explains how the project can continue with minimal
interruption (≤1 week) if I become unavailable.

## Built-in resilience (FLOSS guarantees)

- **Source code**: public on GitHub under [MIT](../LICENSE). Anyone can fork
  and continue development.
- **Release artifacts**: every published version is signed with Sigstore
  (`dist/index.js.sigstore`) and ships an SLSA in-toto attestation
  (`dist/index.js.intoto.jsonl`), plus npm provenance. Downstream users
  can verify the chain of custody of any past release even if the
  original repo or npm scope becomes unmaintained.
- **Build & release pipeline** is fully automated in
  [`.github/workflows/release.yml`](../.github/workflows/release.yml) and
  documented in [`CHANGELOG.md`](../CHANGELOG.md). A fork can reproduce
  releases by registering the fork's `release.yml` workflow as an npm trusted publisher
  (OIDC, no `NPM_TOKEN`, with direct publishing enabled in the trusted-publisher settings) and setting up release-please
  (`release-please-config.json`, `.release-please-manifest.json`), then
  merging the release PR that release-please opens.
- **No proprietary infrastructure**: all third-party integrations
  (CodeQL, Scorecard, Socket Security, Codecov, Snyk, Dependabot) are
  free and re-attachable to a fork.

## Within 1 week of confirmed unavailability

If the maintainer is confirmed unable to continue, anyone can:

1. Fork [`klodr/faxdrop-mcp`](https://github.com/klodr/faxdrop-mcp).
2. Continue issue triage, PR review, and merges in the fork.
3. Publish releases under their own npm scope (e.g.
   `@yourname/faxdrop-mcp`) following the documented release flow —
   this typically takes minutes once the fork's workflow is registered as an npm trusted publisher.
4. Update downstream MCP client configs to point at the fork's package.

### Takeover checklist for the first release

- [ ] Run the full test suite locally: `npm ci && npm test` — must pass on Node 24 and 26
- [ ] Run `npm run build` and confirm the build succeeds with no warnings
- [ ] Make sure release-please is enabled in the fork: config and manifest files present, and a GitHub App of your own installed on the fork with Contents, Issues and Pull requests set to Read and write, and its credentials stored as the `RELEASE_PLEASE_CLIENT_ID` and `RELEASE_PLEASE_APP_PRIVATE_KEY` secrets (the workflow in `.github/workflows/release-please.yml` uses them to open the release PR; the original repository's credentials are not transferable). It bumps the version and updates `CHANGELOG.md`. Never run `npm version` with tag creation and never push a `v*` tag by hand; to force a number, add a `Release-As: X.Y.Z` footer to a commit
- [ ] Change `name` in `package.json` to the fork's npm scope, for example `@yourname/faxdrop-mcp`, before the first publish
- [ ] Merge the release PR opened by release-please; it creates the `vX.Y.Z` tag
- [ ] Confirm the `Release & npm publish` workflow ran green and uploaded **all three** assets to the GitHub Release: `dist/index.js`, `dist/index.js.sigstore`, `dist/index.js.intoto.jsonl`
- [ ] Verify npm provenance: `npm view <fork-package>@<version> dist.attestations` returns a non-empty array
- [ ] Verify the Sigstore signature using the procedure in [SECURITY.md → Verifying releases](../.github/SECURITY.md#verifying-releases)
- [ ] Update README badges and `CONTINUITY.md` references to point at the fork

There is no organisational lock-in: every secret and every external
service can be re-provisioned by the new maintainer, typically within
hours, depending on third-party account approval and token issuance times.

## Ongoing improvements

- Adding a second maintainer is welcomed. Contributors with multiple
  merged PRs may propose adding their handle to
  [`.github/CODEOWNERS`](../.github/CODEOWNERS).
- The maintainer's contact is on the
  [GitHub profile](https://github.com/klodr) for emergency hand-off
  coordination.
