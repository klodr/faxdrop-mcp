# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

SemVer 2.0.0 applies as of 1.0.0. For this MCP server, a breaking change,
which calls for a new major version, is a tool removed or renamed, a parameter
that becomes required, or an output format or configuration that is no longer
compatible.

Numbering corrected as of 6.0.0 (the release that follows 1.0.1): the history
was reconstructed under SemVer 2.0.0 (first release 1.0.0; five breaking
changes: Node 18, the default pairing and path guards, Node 20, Node 22, and
the reduced structured output of 5.1.8), which gives 6.0.0 for the current
state. The versions published before (0.1.4 to 0.12.6, 1.0.0, 1.0.1) stay on
npm unchanged.

## [7.0.6](https://github.com/klodr/faxdrop-mcp/compare/v7.0.5...v7.0.6) (2027-01-02)


### Changed

* **deps:** bump eslint-config-prettier to 10.3.0 ([#368](https://github.com/klodr/faxdrop-mcp/issues/368)) ([a65de1b](https://github.com/klodr/faxdrop-mcp/commit/a65de1b37bb5c6aacb88cf947fc14d51512d5934))

## [7.0.5](https://github.com/klodr/faxdrop-mcp/compare/v7.0.4...v7.0.5) (2026-12-31)


### Changed

* **deps-dev:** bump minimatch from 11.0.21 to 11.0.31 ([#365](https://github.com/klodr/faxdrop-mcp/issues/365)) ([83b52fb](https://github.com/klodr/faxdrop-mcp/commit/83b52fb707735a250b140a46f0c9503033be2156))
* **deps:** bump lockfile-lint, import-x and typescript-eslint ([#367](https://github.com/klodr/faxdrop-mcp/issues/367)) ([e3a10d6](https://github.com/klodr/faxdrop-mcp/commit/e3a10d67a0d4df5dfec8befe9cbe0fc13f3c467d))

## [7.0.4](https://github.com/klodr/faxdrop-mcp/compare/v7.0.3...v7.0.4) (2026-12-29)


### Changed

* bump the github-actions group with 2 updates ([#363](https://github.com/klodr/faxdrop-mcp/issues/363)) ([b21f714](https://github.com/klodr/faxdrop-mcp/commit/b21f714bd377aff49810d3565e27845dc311e670))
* **deps:** bump eslint-plugin-unicorn to 81.0.2 ([5436a0f](https://github.com/klodr/faxdrop-mcp/commit/5436a0f47c7a32b8c09fd642a59fd1bf5b1cd11a))
* **deps:** bump fast-check to 5.0.1 ([97253d5](https://github.com/klodr/faxdrop-mcp/commit/97253d515ad36c880b4f8147868633676cea2378))

## [7.0.3](https://github.com/klodr/faxdrop-mcp/compare/v7.0.2...v7.0.3) (2026-12-22)


### Changed

* bump the github-actions group with 4 updates ([#357](https://github.com/klodr/faxdrop-mcp/issues/357)) ([ab1591e](https://github.com/klodr/faxdrop-mcp/commit/ab1591e1ca934e3122385d19fef0ef2c4b63b77a))
* **deps:** update lockfile to latest minor and patch versions ([#358](https://github.com/klodr/faxdrop-mcp/issues/358)) ([df706f6](https://github.com/klodr/faxdrop-mcp/commit/df706f65519cd76654046655a18213a7d9994931))

## [7.0.2](https://github.com/klodr/faxdrop-mcp/compare/v7.0.1...v7.0.2) (2026-12-19)


### Changed

* **deps:** bump eslint-plugin-import-x to 4.20.3 (lockfile) ([7628748](https://github.com/klodr/faxdrop-mcp/commit/7628748fb4a560bdefcd3fa6e221d57f89c68694))
* **deps:** bump mcp sdk and dev tooling ([#356](https://github.com/klodr/faxdrop-mcp/issues/356)) ([1a6efc0](https://github.com/klodr/faxdrop-mcp/commit/1a6efc0caadc2cb43ac9f46b704c71d07dd67828))

## [7.0.1](https://github.com/klodr/faxdrop-mcp/compare/v7.0.0...v7.0.1) (2026-12-15)


### Changed

* **deps:** bump prettier, eslint-plugin-import-x, typescript-eslint ([#352](https://github.com/klodr/faxdrop-mcp/issues/352)) ([314cb4d](https://github.com/klodr/faxdrop-mcp/commit/314cb4dcb5d4a20e0f1cae39e5c0030843df3352))

## [7.0.0](https://github.com/klodr/faxdrop-mcp/compare/v6.0.0...v7.0.0) (2026-12-12)


### ⚠ BREAKING CHANGES

* pairing from the tool, and re-sending within the duplicate window, now require a client that supports MCP form elicitation.

### Fixed

* confirm repeat sends and pairing, require an audit trail ([#349](https://github.com/klodr/faxdrop-mcp/issues/349)) ([15d2bac](https://github.com/klodr/faxdrop-mcp/commit/15d2bacc2f873ddc13944c663db0f850e51daa8d))

## [6.0.0](https://github.com/klodr/faxdrop-mcp/compare/v1.0.1...v6.0.0) (2026-12-12)


### Fixed

* harden pairing revocation, response bounds and OIDC isolation ([#346](https://github.com/klodr/faxdrop-mcp/issues/346)) ([593cde3](https://github.com/klodr/faxdrop-mcp/commit/593cde31577046c17c4213743b141d4f54358e5a))


### Documentation

* correct the version numbering to 5.1.8 ([#342](https://github.com/klodr/faxdrop-mcp/issues/342)) ([d6b68c6](https://github.com/klodr/faxdrop-mcp/commit/d6b68c60a58d18f1c543eaf3150043e2e947b0c5))
* reword the numbering note in the changelog ([#345](https://github.com/klodr/faxdrop-mcp/issues/345)) ([6a99436](https://github.com/klodr/faxdrop-mcp/commit/6a99436622c855ef1093b399349af688ca56107b))
* set the corrected numbering to 6.0.0 ([#347](https://github.com/klodr/faxdrop-mcp/issues/347)) ([c13ae20](https://github.com/klodr/faxdrop-mcp/commit/c13ae202337480f42278e63f815146ae2efeb181))
* state in the changelog that 5.1.8 follows 1.0.1 ([#344](https://github.com/klodr/faxdrop-mcp/issues/344)) ([ca9bcb9](https://github.com/klodr/faxdrop-mcp/commit/ca9bcb9cb097b017789e80091144bbc775f5f96b))

## [1.0.1](https://github.com/klodr/faxdrop-mcp/compare/v1.0.0...v1.0.1) (2026-12-12)


### Changed

* **deps:** bump eslint and type packages ([#340](https://github.com/klodr/faxdrop-mcp/issues/340)) ([8b8060f](https://github.com/klodr/faxdrop-mcp/commit/8b8060f03cbb948d86405ef1831070c18b5bdb12))

## [1.0.0](https://github.com/klodr/faxdrop-mcp/compare/v0.12.6...v1.0.0) (2026-12-11)


### Documentation

* apply SemVer 2.0.0 as of 1.0.0 ([#338](https://github.com/klodr/faxdrop-mcp/issues/338)) ([31c5244](https://github.com/klodr/faxdrop-mcp/commit/31c52447d90cb8d63f3da832668effdc80b44996))

## [0.12.6](https://github.com/klodr/faxdrop-mcp/compare/v0.12.5...v0.12.6) (2026-12-10)


### Changed

* **deps:** bump dependencies (lockfile) ([#336](https://github.com/klodr/faxdrop-mcp/issues/336)) ([0c266bb](https://github.com/klodr/faxdrop-mcp/commit/0c266bbca80f562b12973cd6540d9d9bc084d244))

## [0.12.5](https://github.com/klodr/faxdrop-mcp/compare/v0.12.4...v0.12.5) (2026-12-07)


### Changed

* allow manual run of the scheduled gitleaks scan ([#330](https://github.com/klodr/faxdrop-mcp/issues/330)) ([f9b7e42](https://github.com/klodr/faxdrop-mcp/commit/f9b7e421a09aaf1ee835f31d0c401e3faebd90e4))
* **deps:** bump dev-dependencies (lockfile) ([#333](https://github.com/klodr/faxdrop-mcp/issues/333)) ([6a1b4c0](https://github.com/klodr/faxdrop-mcp/commit/6a1b4c04152b24669222494b6396b4f1f265f07e))
* wait up to 10 min for npm in verify-release ([#332](https://github.com/klodr/faxdrop-mcp/issues/332)) ([490bfa6](https://github.com/klodr/faxdrop-mcp/commit/490bfa6dc67b165b4af8a9262ae5dc80e4532488))

## [0.12.4](https://github.com/klodr/faxdrop-mcp/compare/v0.12.3...v0.12.4) (2026-12-02)


### Changed

* **deps:** bump eslint-plugin-unicorn from 64.0.0 to 80.0.0 ([#328](https://github.com/klodr/faxdrop-mcp/issues/328)) ([b181152](https://github.com/klodr/faxdrop-mcp/commit/b18115273c7794ccec89a71f0c2e2b7650c7e9f7))

## [0.12.3](https://github.com/klodr/faxdrop-mcp/compare/v0.12.2...v0.12.3) (2026-12-01)


### Changed

* **deps:** bump dependencies and fix gitleaks scheduled scan ([#327](https://github.com/klodr/faxdrop-mcp/issues/327)) ([df4a855](https://github.com/klodr/faxdrop-mcp/commit/df4a855acdbcaac582ff0157fda13f5fb978ce90))
* **deps:** bump fast-check and drop unused OSV exception ([#322](https://github.com/klodr/faxdrop-mcp/issues/322)) ([2b792d5](https://github.com/klodr/faxdrop-mcp/commit/2b792d5b48d70a0ed92d78e869c5393f0070825c))

## [0.12.2](https://github.com/klodr/faxdrop-mcp/compare/v0.12.1...v0.12.2) (2026-11-18)


### Changed

* **deps-dev:** bump typescript-eslint to 8.72.2 ([a623d43](https://github.com/klodr/faxdrop-mcp/commit/a623d4331af6a151e5eda22377f7a2fd03bdc2fa))
* **deps:** update lockfile and ignore picomatch dev-only advisory ([#321](https://github.com/klodr/faxdrop-mcp/issues/321)) ([d807a11](https://github.com/klodr/faxdrop-mcp/commit/d807a115cf150b0d60b722a131449695a9862355))

## [0.12.1](https://github.com/klodr/faxdrop-mcp/compare/v0.12.0...v0.12.1) (2026-11-16)


### Fixed

* **expect:** keep soft .resolves/.rejects error location (&lt;… ([40bd934](https://github.com/klodr/faxdrop-mcp/commit/40bd9348e16df1521a4c2a63811a0cc0854eeb1e))


### Changed

* bump the github-actions group across 1 directory with 5 updates ([#317](https://github.com/klodr/faxdrop-mcp/issues/317)) ([0739c67](https://github.com/klodr/faxdrop-mcp/commit/0739c67da5a004ae0bc3a8ad09e21b04da2890f1))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 7 updates ([#312](https://github.com/klodr/faxdrop-mcp/issues/312)) ([40bd934](https://github.com/klodr/faxdrop-mcp/commit/40bd9348e16df1521a4c2a63811a0cc0854eeb1e))
* **deps-dev:** bump tsup from 8.5.1 to 9.0.0 ([#309](https://github.com/klodr/faxdrop-mcp/issues/309)) ([13a6874](https://github.com/klodr/faxdrop-mcp/commit/13a6874e9b7d7f7ff24059552901aae51fb080bd))
* **deps:** bump @modelcontextprotocol/sdk from 1.32.1 to 1.32.2 in the production-dependencies group across 1 directory ([#311](https://github.com/klodr/faxdrop-mcp/issues/311)) ([d9d5191](https://github.com/klodr/faxdrop-mcp/commit/d9d51912d30ee85b0a5da2275810573b755256e1))
* **deps:** clear the OSV findings on node-server, hono, minimatch ([#315](https://github.com/klodr/faxdrop-mcp/issues/315)) ([002f5a6](https://github.com/klodr/faxdrop-mcp/commit/002f5a6df34bb0f2cde97e24a5d0468e7a8d64df))
* **deps:** pin re2js to ^2.8.7 (GHSA-gg6h-894w-4m9c) ([#318](https://github.com/klodr/faxdrop-mcp/issues/318)) ([68f4ec4](https://github.com/klodr/faxdrop-mcp/commit/68f4ec4aeb06a19f306c4b646d97c2a6229e7cc4))


### Documentation

* **security:** say the SSRF guard mitigates DNS rebinding ([#307](https://github.com/klodr/faxdrop-mcp/issues/307)) ([6118d38](https://github.com/klodr/faxdrop-mcp/commit/6118d38b1d2e3b5d053feee8e1b922ac71af3763))

## [0.12.0](https://github.com/klodr/faxdrop-mcp/compare/v0.11.3...v0.12.0) (2026-10-26)


### Added

* **safe-url:** trust the ranges listed in MCP_TRUSTED_CIDRS ([#305](https://github.com/klodr/faxdrop-mcp/issues/305)) ([ac8bffb](https://github.com/klodr/faxdrop-mcp/commit/ac8bffb5fadaadacc63513bd4cf539c2abb3fea6))

## [0.11.3](https://github.com/klodr/faxdrop-mcp/compare/v0.11.2...v0.11.3) (2026-10-21)


### Fixed

* **deps:** clear the hono and markdown-it OSV findings ([#303](https://github.com/klodr/faxdrop-mcp/issues/303)) ([da1185b](https://github.com/klodr/faxdrop-mcp/commit/da1185b6e7a8bdeebcd1953ce1280f3c49d4bbb2))

## [0.11.2](https://github.com/klodr/faxdrop-mcp/compare/v0.11.1...v0.11.2) (2026-10-20)


### Changed

* **deps-dev:** bump the dev-dependencies group across 1 directory with 3 updates ([#299](https://github.com/klodr/faxdrop-mcp/issues/299)) ([250143b](https://github.com/klodr/faxdrop-mcp/commit/250143b81a109a1741237843985f91cf678507fc))
* **deps:** bump zod from 4.6.6 to 4.6.7 in the production-dependencies group across 1 directory ([#300](https://github.com/klodr/faxdrop-mcp/issues/300)) ([1a3d188](https://github.com/klodr/faxdrop-mcp/commit/1a3d188088774ae320e34c2b05a6718e7146db1b))
* **qodo:** run pr-agent 0.47.0 with its image pinned by digest ([#298](https://github.com/klodr/faxdrop-mcp/issues/298)) ([bcb31ce](https://github.com/klodr/faxdrop-mcp/commit/bcb31ce2bc1ac11e9cbd3a5b168e1410655c86c8))


### Documentation

* state the reference servers' node 24 floor accurately ([#297](https://github.com/klodr/faxdrop-mcp/issues/297)) ([39fda61](https://github.com/klodr/faxdrop-mcp/commit/39fda6155df6d55e2caee997ff5e140f54cbfa9c))

## [0.11.1](https://github.com/klodr/faxdrop-mcp/compare/v0.11.0...v0.11.1) (2026-10-19)


### Changed

* **deps:** bump zod from 4.6.5 to 4.6.6 in the production-dependencies group across 1 directory ([#293](https://github.com/klodr/faxdrop-mcp/issues/293)) ([2e428b5](https://github.com/klodr/faxdrop-mcp/commit/2e428b5b64f53e8ac56677a687f7db3e95a26cae))

## [0.11.0](https://github.com/klodr/faxdrop-mcp/compare/v0.10.3...v0.11.0) (2026-10-19)


### ⚠ BREAKING CHANGES

* Node 22 is no longer supported; Node >= 24.18.1 is required.

### Added

* require node 24.18.1 and test on node 24 and 26 ([#291](https://github.com/klodr/faxdrop-mcp/issues/291)) ([0b1088b](https://github.com/klodr/faxdrop-mcp/commit/0b1088b621c03b537e12b4568ff01a80255b4e8b))

## [0.10.3](https://github.com/klodr/faxdrop-mcp/compare/v0.10.2...v0.10.3) (2026-10-18)


### Changed

* bump the github-actions group across 1 directory with 7 updates ([#289](https://github.com/klodr/faxdrop-mcp/issues/289)) ([44f644c](https://github.com/klodr/faxdrop-mcp/commit/44f644c80c2eb5993c0918af58846da2adb9d663))
* **deps-dev:** bump vitest and @vitest/coverage-v8 to 5.0.3 together ([#288](https://github.com/klodr/faxdrop-mcp/issues/288)) ([85262c7](https://github.com/klodr/faxdrop-mcp/commit/85262c77c3d19b0d29689d2f76360d7c10073134))

## [0.10.2](https://github.com/klodr/faxdrop-mcp/compare/v0.10.1...v0.10.2) (2026-10-18)


### Fixed

* **deps:** clear every OSV finding blocking the required scan ([#284](https://github.com/klodr/faxdrop-mcp/issues/284)) ([d1ccbbe](https://github.com/klodr/faxdrop-mcp/commit/d1ccbbe6b7da932829999002d98d16fc7d0157ab))


### Changed

* **deps:** bump libphonenumber-js from 1.13.13 to 1.13.15 in the production-dependencies group across 1 directory ([#286](https://github.com/klodr/faxdrop-mcp/issues/286)) ([2480e11](https://github.com/klodr/faxdrop-mcp/commit/2480e11831dc6e10427735686aac33942f6eac55))

## [0.10.1](https://github.com/klodr/faxdrop-mcp/compare/v0.10.0...v0.10.1) (2026-09-26)


### Fixed

* **deps:** relock runtime dependencies: @modelcontextprotocol/sdk 1.30.0, zod 4.6.2, ipaddr.js 2.5.0, libphonenumber-js 1.13.13, hono 4.13.7, qs 6.16.0, ip-address 10.7.0, jose 6.2.12, express-rate-limit 8.7.0 ([83bfbf9](https://github.com/klodr/faxdrop-mcp/commit/83bfbf9f6d05c80ae54027cdbe81d141470f92ae))
* **deps:** unpin the vulnerable fast-uri and js-yaml overrides and add smol-toml ^1.8.0 so OSV-Scanner passes again ([83bfbf9](https://github.com/klodr/faxdrop-mcp/commit/83bfbf9f6d05c80ae54027cdbe81d141470f92ae))


### Changed

* auto-approve dependabot minor and patch updates ([#266](https://github.com/klodr/faxdrop-mcp/issues/266)) ([f50935d](https://github.com/klodr/faxdrop-mcp/commit/f50935dcbfa70a0deecf9565cec6d9983f15560a))
* bump actions/attest 4.2.2, actions/attest-build-provenance 4.2.2, anchore/sbom-action 0.24.2, docker/setup-buildx-action 4.4.1, docker/build-push-action 7.4.0, editorconfig-checker action 3.0.0 ([70ab322](https://github.com/klodr/faxdrop-mcp/commit/70ab322b44974661f493fa34dabf8dc52d4eb19a))
* bump actions/checkout 7.0.1, actions/setup-node 7.0.0, github/codeql-action 4.38.1 (init, analyze, upload-sarif), ossf/scorecard-action 2.4.4 ([70ab322](https://github.com/klodr/faxdrop-mcp/commit/70ab322b44974661f493fa34dabf8dc52d4eb19a))
* **deps-dev:** bump @types/node 22.20.4, eslint 10.11.0, fast-check 4.10.1, prettier 3.9.8 ([a98e9bd](https://github.com/klodr/faxdrop-mcp/commit/a98e9bd0441a2e1e423055ce2f2dc9b6c1570ddf))
* **deps-dev:** relock dev dependencies: vitest 4.1.11, eslint 10.10.0, typescript-eslint 8.70.0, prettier 3.9.6, browserslist 4.28.9 ([83bfbf9](https://github.com/klodr/faxdrop-mcp/commit/83bfbf9f6d05c80ae54027cdbe81d141470f92ae))
* **deps:** bump zod from 4.6.2 to 4.6.5 ([4582aec](https://github.com/klodr/faxdrop-mcp/commit/4582aec67e0055f0b9313402f3d331986218f4f6))
* fix stale version comments on actions/checkout pins ([#271](https://github.com/klodr/faxdrop-mcp/issues/271)) ([de27fe4](https://github.com/klodr/faxdrop-mcp/commit/de27fe4a1feda94d775101e490983fb116d41f14))
* pin editorconfig-checker to v3.11.3 (v4.0.0 dropped the artifact the action downloads) ([83bfbf9](https://github.com/klodr/faxdrop-mcp/commit/83bfbf9f6d05c80ae54027cdbe81d141470f92ae))

## [0.10.0](https://github.com/klodr/faxdrop-mcp/compare/v0.9.1...v0.10.0) (2026-07-27)


### Added

* **tool:** add sendEmail param to faxdrop_send_fax, default false ([#200](https://github.com/klodr/faxdrop-mcp/issues/200)) ([be0076f](https://github.com/klodr/faxdrop-mcp/commit/be0076fdd900fec8c58d4a84cb757db0ce9b6e89))


### Fixed

* **deps:** clear all open Dependabot security alerts ([#244](https://github.com/klodr/faxdrop-mcp/issues/244)) ([2eaa88e](https://github.com/klodr/faxdrop-mcp/commit/2eaa88e46dfe1215b467b3202f1361a9fca55531))
* **status:** accept both "completed" (live) and "delivered" (doc) as terminal ([#193](https://github.com/klodr/faxdrop-mcp/issues/193)) ([4f45ec0](https://github.com/klodr/faxdrop-mcp/commit/4f45ec0c5c2100027d98663ec00c1a5a32c24e03))


### Changed

* bump actions/attest from 4.1.0 to 4.1.1 ([#225](https://github.com/klodr/faxdrop-mcp/issues/225)) ([fb5829a](https://github.com/klodr/faxdrop-mcp/commit/fb5829a1b41a328b517cc597994b5db998a4fc4c))
* bump actions/attest-build-provenance from 4.1.0 to 4.1.1 ([#221](https://github.com/klodr/faxdrop-mcp/issues/221)) ([75755fe](https://github.com/klodr/faxdrop-mcp/commit/75755feff391fbc05e3051299d455b1aab822799))
* bump actions/checkout from 6.0.2 to 7.0.0 ([#201](https://github.com/klodr/faxdrop-mcp/issues/201)) ([bd8597b](https://github.com/klodr/faxdrop-mcp/commit/bd8597bc7f4cf14af7e997f0050a311b34f96f05))
* bump actions/create-github-app-token from 3.1.1 to 3.2.0 ([#190](https://github.com/klodr/faxdrop-mcp/issues/190)) ([d8d9a6b](https://github.com/klodr/faxdrop-mcp/commit/d8d9a6bac5c402eda1d545314d0d8137ba1e29a9))
* bump docker/build-push-action from 7.1.0 to 7.3.0 ([#197](https://github.com/klodr/faxdrop-mcp/issues/197)) ([ab84b6c](https://github.com/klodr/faxdrop-mcp/commit/ab84b6cf851b910fe84dce9fbf2fcdafe00381cd))
* bump docker/setup-buildx-action from 4.0.0 to 4.2.0 ([#196](https://github.com/klodr/faxdrop-mcp/issues/196)) ([a5b9069](https://github.com/klodr/faxdrop-mcp/commit/a5b90693029c77c943add68b59fc60b463687bc9))
* bump github/codeql-action from 4.35.4 to 4.35.5 ([#189](https://github.com/klodr/faxdrop-mcp/issues/189)) ([b3e7d1b](https://github.com/klodr/faxdrop-mcp/commit/b3e7d1b36a2c3dedd41c3d99385b4d09c6019b27))
* bump github/codeql-action/analyze from 4.35.5 to 4.36.3 ([#222](https://github.com/klodr/faxdrop-mcp/issues/222)) ([e865263](https://github.com/klodr/faxdrop-mcp/commit/e865263546a595fa9b85d51838934b9ed670ff4d))
* bump gitleaks/gitleaks-action from 2.3.9 to 3.0.0 ([#220](https://github.com/klodr/faxdrop-mcp/issues/220)) ([5a4ec06](https://github.com/klodr/faxdrop-mcp/commit/5a4ec06e955be9b394d5160781c033cafa3e7a1f))
* bump pinned Node 22.x to 22.23.1 ([#219](https://github.com/klodr/faxdrop-mcp/issues/219)) ([1469fd1](https://github.com/klodr/faxdrop-mcp/commit/1469fd133f4d183d2f3f281853af6362bae4c84a))
* bump reusable SHAs to current klodr/.github main (orphan fix) ([#187](https://github.com/klodr/faxdrop-mcp/issues/187)) ([cf8d4a0](https://github.com/klodr/faxdrop-mcp/commit/cf8d4a00443e3147f435efd9103c32b590d6a1a8))
* bump suzuki-shunsuke/pinact-action from 2.0.0 to 3.0.0 ([#195](https://github.com/klodr/faxdrop-mcp/issues/195)) ([3fcf9c8](https://github.com/klodr/faxdrop-mcp/commit/3fcf9c8d0810a74490fbb67463b2c1ad996d2ca9))
* **ci:** reduce release-please trigger to 1 workflow_run ([#185](https://github.com/klodr/faxdrop-mcp/issues/185)) ([e673a52](https://github.com/klodr/faxdrop-mcp/commit/e673a520d25d5494c16606bfcc7ebbb8a576f33a))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 12 updates ([#218](https://github.com/klodr/faxdrop-mcp/issues/218)) ([0f36e56](https://github.com/klodr/faxdrop-mcp/commit/0f36e5624849e7faef1b095dd04a673e9cc15356))
* **deps-dev:** bump the dev-dependencies group with 3 updates ([#226](https://github.com/klodr/faxdrop-mcp/issues/226)) ([12f1a7c](https://github.com/klodr/faxdrop-mcp/commit/12f1a7c260f5d5246714ed48d5bf87b01dcc1a50))
* **deps-dev:** bump typescript-eslint from 8.59.3 to 8.59.4 in the dev-dependencies group ([#191](https://github.com/klodr/faxdrop-mcp/issues/191)) ([81ae274](https://github.com/klodr/faxdrop-mcp/commit/81ae2741d3530ecd4a01725fcc691851481980f4))
* **deps:** bump libphonenumber-js from 1.13.2 to 1.13.4 in the production-dependencies group across 1 directory ([#199](https://github.com/klodr/faxdrop-mcp/issues/199)) ([4736780](https://github.com/klodr/faxdrop-mcp/commit/47367807a8b729ffd8af3ec2a99d684f16bb5ef8))
* **deps:** bump libphonenumber-js from 1.13.4 to 1.13.8 in the production-dependencies group across 1 directory ([#205](https://github.com/klodr/faxdrop-mcp/issues/205)) ([9269122](https://github.com/klodr/faxdrop-mcp/commit/9269122c2fb308ac36d71d0751d2a318825ced3c))
* **deps:** clear all OSV-Scanner vulnerabilities ([#215](https://github.com/klodr/faxdrop-mcp/issues/215)) ([f14b4d3](https://github.com/klodr/faxdrop-mcp/commit/f14b4d34b514599027c06619c700cab6a0ed0af5))
* **deps:** relock to pull qs 6.15.2 fix for CVE-2026-8723 ([#186](https://github.com/klodr/faxdrop-mcp/issues/186)) ([b739b14](https://github.com/klodr/faxdrop-mcp/commit/b739b14b35c30245cc6991d1dd742240a463e16d))
* **leak-detect:** bump reusable to skip bot-authored PRs ([#192](https://github.com/klodr/faxdrop-mcp/issues/192)) ([9e2e915](https://github.com/klodr/faxdrop-mcp/commit/9e2e9150d6fcede860b745abab031be83fa949c8))
* **leak-detect:** bump to inline-JWT reusable + drop client-id ([#188](https://github.com/klodr/faxdrop-mcp/issues/188)) ([6c69388](https://github.com/klodr/faxdrop-mcp/commit/6c693880a76880816ab7b7fe8c2b155090a627ca))
* **lint:** enable prevent-abbreviations with klodr/* allowList ([#183](https://github.com/klodr/faxdrop-mcp/issues/183)) ([99a681c](https://github.com/klodr/faxdrop-mcp/commit/99a681cf8a10b6b0501f35bbd2366bf93d7751a5))
* pinact ignores for internal reusables + checkout hardening ([#217](https://github.com/klodr/faxdrop-mcp/issues/217)) ([220a85d](https://github.com/klodr/faxdrop-mcp/commit/220a85d4fab8b5ea756cbbf362442f43ce2565d0))
* **release:** drop setup-node registry-url for OIDC publish ([#228](https://github.com/klodr/faxdrop-mcp/issues/228)) ([95f5301](https://github.com/klodr/faxdrop-mcp/commit/95f5301da36f4d36982f09a9c1bf39808e91ee81))
* **release:** publish to npm via OIDC trusted publishing ([#227](https://github.com/klodr/faxdrop-mcp/issues/227)) ([433c403](https://github.com/klodr/faxdrop-mcp/commit/433c4035e665d7667863cdba21a39589dc70ed0a))
* **release:** run publish on Node 24 (bundled npm 11.16, OIDC-ready) ([#229](https://github.com/klodr/faxdrop-mcp/issues/229)) ([2e29c81](https://github.com/klodr/faxdrop-mcp/commit/2e29c812e2747cd2e9366f3c3b489ec520bbf6bb))

## [0.9.1](https://github.com/klodr/faxdrop-mcp/compare/v0.9.0...v0.9.1) (2026-05-13)


### Fixed

* **ci:** add top-level permissions: contents: read to auto-merge ([#180](https://github.com/klodr/faxdrop-mcp/issues/180)) ([193591a](https://github.com/klodr/faxdrop-mcp/commit/193591a1c0e32c9cc29bc725481b0ac63759640b))


### Changed

* **lint:** adopt eslint-plugin-unicorn (pass 1) ([#182](https://github.com/klodr/faxdrop-mcp/issues/182)) ([ac93b46](https://github.com/klodr/faxdrop-mcp/commit/ac93b4649d9e2532a52324bbbfab91fb858c4d56))

## [0.9.0](https://github.com/klodr/faxdrop-mcp/compare/v0.8.8...v0.9.0) (2026-05-12)


### Added

* **tools:** declare openWorldHint:true on every tool ([#178](https://github.com/klodr/faxdrop-mcp/issues/178)) ([ade1302](https://github.com/klodr/faxdrop-mcp/commit/ade1302e480bc8ae4fad2411e60b0f1431755da6))


### Fixed

* **verify-release:** pin cosign predicate to SLSA Provenance v1 ([#177](https://github.com/klodr/faxdrop-mcp/issues/177)) ([fbc958f](https://github.com/klodr/faxdrop-mcp/commit/fbc958fc689d3050404644e2dc5c1726f8b578f4))


### Changed

* **lint:** reactivate 6 markdownlint rules previously disabled ([#176](https://github.com/klodr/faxdrop-mcp/issues/176)) ([8a80c3c](https://github.com/klodr/faxdrop-mcp/commit/8a80c3cb815d0c5a0c52c0a48d2f3625e7950b19))

## [0.8.8](https://github.com/klodr/faxdrop-mcp/compare/v0.8.7...v0.8.8) (2026-05-12)


### Fixed

* **pre-commit:** call ./node_modules/.bin/lint-staged directly ([#168](https://github.com/klodr/faxdrop-mcp/issues/168)) ([470d528](https://github.com/klodr/faxdrop-mcp/commit/470d528bfc87ce1173be263333e4963b5da0bc52))


### Changed

* add leak-detect caller workflow ([#170](https://github.com/klodr/faxdrop-mcp/issues/170)) ([4939f3b](https://github.com/klodr/faxdrop-mcp/commit/4939f3b72a38cfcd5521a5ec1f142c3870987433))
* bump actions/checkout from 4.2.2 to 6.0.2 ([#164](https://github.com/klodr/faxdrop-mcp/issues/164)) ([d737937](https://github.com/klodr/faxdrop-mcp/commit/d737937fa74d93f228d23bc8bc281134a4c00cae))
* **ci:** migrate leak-detect to GitHub App credentials ([#171](https://github.com/klodr/faxdrop-mcp/issues/171)) ([9415453](https://github.com/klodr/faxdrop-mcp/commit/9415453a45ee19ad698440ced1722e96561048a2))
* **deps:** bump libphonenumber-js from 1.13.0 to 1.13.1 in the production-dependencies group ([#166](https://github.com/klodr/faxdrop-mcp/issues/166)) ([5253647](https://github.com/klodr/faxdrop-mcp/commit/5253647a58b88e45a851a986c01197701a07ba36))
* fix four workflow errors (pinact, gitleaks, auto-merge, coderabbit) ([#175](https://github.com/klodr/faxdrop-mcp/issues/175)) ([e8342fc](https://github.com/klodr/faxdrop-mcp/commit/e8342fcd79df0139138104ebf526b980d54ee528))
* **leak-detect:** re-pin reusable workflow to fix yq checksum SHA ([#174](https://github.com/klodr/faxdrop-mcp/issues/174)) ([a0059be](https://github.com/klodr/faxdrop-mcp/commit/a0059bedf6372583c35aac1a04eb431354c8fa6c))
* **node:** align .npmrc rationale + bump .nvmrc to 22.22.2 (CVE floor) ([#167](https://github.com/klodr/faxdrop-mcp/issues/167)) ([7750046](https://github.com/klodr/faxdrop-mcp/commit/77500469e801f2ddf5dad05ed616f45d544544c3))
* **pre-commit:** warn on missing system tooling (yamllint) ([#162](https://github.com/klodr/faxdrop-mcp/issues/162)) ([c5876b7](https://github.com/klodr/faxdrop-mcp/commit/c5876b73d4a46eae621116df52c6720f4e293961))
* **pre-push:** sync with canonical template (SC2034 + drop npm audit) ([#163](https://github.com/klodr/faxdrop-mcp/issues/163)) ([ede1572](https://github.com/klodr/faxdrop-mcp/commit/ede1572da2f7fe0adb84e9eda1a84a3fa3f85fbc))
* **scripts:** canonicalise sync-version with ecosystem ([#173](https://github.com/klodr/faxdrop-mcp/issues/173)) ([e06d303](https://github.com/klodr/faxdrop-mcp/commit/e06d30383be7da19ac171798f0b18d990c128feb))
* **test:** harmonise vitest coverage config with klodr/* ecosystem ([#172](https://github.com/klodr/faxdrop-mcp/issues/172)) ([93c305b](https://github.com/klodr/faxdrop-mcp/commit/93c305b79952befb8695b04153662f007d16d8df))

## [0.8.7](https://github.com/klodr/faxdrop-mcp/compare/v0.8.6...v0.8.7) (2026-05-11)


### Fixed

* **ci:** align auto-merge filter on klodr-release-please[bot] ([#157](https://github.com/klodr/faxdrop-mcp/issues/157)) ([0f20737](https://github.com/klodr/faxdrop-mcp/commit/0f20737c5fdb0bdc21a7c0ee3d1984d7cb6acd46))
* **ci:** drop paths filter on actions-pinned ([#156](https://github.com/klodr/faxdrop-mcp/issues/156)) ([37511b3](https://github.com/klodr/faxdrop-mcp/commit/37511b3bab6029783a426cce2b1d4d2db56c8850))
* **ci:** repin reusable auto-merge to a reachable SHA ([#158](https://github.com/klodr/faxdrop-mcp/issues/158)) ([0d97f72](https://github.com/klodr/faxdrop-mcp/commit/0d97f72222a0335b698ee2c751070c73ec7b5bd6))


### Changed

* **lint-staged:** add prettier --write to all globs ([#160](https://github.com/klodr/faxdrop-mcp/issues/160)) ([961bec0](https://github.com/klodr/faxdrop-mcp/commit/961bec065db9df4a1ed8cade908e21ae1b5d6126))
* migrate ci.yml to reusable-node-ci ([#159](https://github.com/klodr/faxdrop-mcp/issues/159)) ([4201f1b](https://github.com/klodr/faxdrop-mcp/commit/4201f1b7e8c602e9d8108a8b4aeceff3f0c0b058))

## [0.8.6](https://github.com/klodr/faxdrop-mcp/compare/v0.8.5...v0.8.6) (2026-05-11)


### Fixed

* **ci:** gate auto-merge caller on bot login before passing secrets ([#148](https://github.com/klodr/faxdrop-mcp/issues/148)) ([64ff952](https://github.com/klodr/faxdrop-mcp/commit/64ff952bff6444114bf48f5df56d15e35b28eab3))
* **ci:** re-arm release-please auto-merge on synchronize ([#140](https://github.com/klodr/faxdrop-mcp/issues/140)) ([510ca42](https://github.com/klodr/faxdrop-mcp/commit/510ca424852d57cdf63dca427237ee63a2d01baa))
* **lint:** drain CR findings + valid globs syntax ([#153](https://github.com/klodr/faxdrop-mcp/issues/153)) ([cb2c73a](https://github.com/klodr/faxdrop-mcp/commit/cb2c73aafa1ea547f4eb3d54469ec1d405274d88))
* scope release-please app token to least-privilege ([#139](https://github.com/klodr/faxdrop-mcp/issues/139)) ([9dc0761](https://github.com/klodr/faxdrop-mcp/commit/9dc07614a10248b991e1f744a6a3943014386ea1))


### Changed

* add auto-merge caller for release-please PRs ([#138](https://github.com/klodr/faxdrop-mcp/issues/138)) ([a6f6078](https://github.com/klodr/faxdrop-mcp/commit/a6f60780cc5e92707257b720cfc9ed2243cab5f9))
* add pinact config + actions-pinned CI gate ([#151](https://github.com/klodr/faxdrop-mcp/issues/151)) ([786c465](https://github.com/klodr/faxdrop-mcp/commit/786c465abed83bb9d0448c140b1cf8cdacc7324a))
* add yamllint+markdownlint+commitlint+lint-staged pack ([#149](https://github.com/klodr/faxdrop-mcp/issues/149)) ([54e40f2](https://github.com/klodr/faxdrop-mcp/commit/54e40f2ca682573c5de549bf4c99de324285d4cb))
* bump github-script v9 + migrate to client-id ([#137](https://github.com/klodr/faxdrop-mcp/issues/137)) ([4d28206](https://github.com/klodr/faxdrop-mcp/commit/4d28206e0d6b0320d9f2b71e66d29e81a46aaed0))
* bump github/codeql-action from 4.35.3 to 4.35.4 ([#144](https://github.com/klodr/faxdrop-mcp/issues/144)) ([a82e4d5](https://github.com/klodr/faxdrop-mcp/commit/a82e4d567b10b64e9b6dfb6b8c865595a1b6791a))
* bump sigstore/cosign-installer from 4.1.1 to 4.1.2 ([#143](https://github.com/klodr/faxdrop-mcp/issues/143)) ([adfc22f](https://github.com/klodr/faxdrop-mcp/commit/adfc22fafb3b3f71fc93f3dbb1e8c314f5fd0985))
* **bundle-analysis:** run on Dependabot PRs to satisfy required check ([#147](https://github.com/klodr/faxdrop-mcp/issues/147)) ([f0ffcdf](https://github.com/klodr/faxdrop-mcp/commit/f0ffcdf7ae9bab3afb25dd469771a8ddccef829c))
* **dependabot:** use chore(deps) prefix for Conventional Commits ([#141](https://github.com/klodr/faxdrop-mcp/issues/141)) ([10eb568](https://github.com/klodr/faxdrop-mcp/commit/10eb5680c4a44e4a662ac27c0ffefbe9610fe5da))
* **deps-dev:** bump @types/node 22.19.17→22.19.18 ([#145](https://github.com/klodr/faxdrop-mcp/issues/145)) ([ad566e8](https://github.com/klodr/faxdrop-mcp/commit/ad566e86ec2776dd228b90d871842667a3d9ff65))
* **deps:** bump actions/github-script SHA ([#142](https://github.com/klodr/faxdrop-mcp/issues/142)) ([e38bb75](https://github.com/klodr/faxdrop-mcp/commit/e38bb75496ea6f86ce6db2a78bbfa1cde3a51113))
* **deps:** bump libphonenumber-js from 1.12.42 to 1.13.0 in the production-dependencies group across 1 directory ([#146](https://github.com/klodr/faxdrop-mcp/issues/146)) ([7c4212f](https://github.com/klodr/faxdrop-mcp/commit/7c4212ff76cb579c5d5f9b324b13894ae3c8a1ee))

## [0.8.5](https://github.com/klodr/faxdrop-mcp/compare/v0.8.4...v0.8.5) (2026-05-10)


### Changed

* add CR title baseline (Conventional Commits + 72c cap) ([#134](https://github.com/klodr/faxdrop-mcp/issues/134)) ([77882ee](https://github.com/klodr/faxdrop-mcp/commit/77882ee1534f3a2bdcaa0909387bdd6ef5394dff))
* add eslint-plugin-jsonc for JSON file linting ([#135](https://github.com/klodr/faxdrop-mcp/issues/135)) ([e0d1e9c](https://github.com/klodr/faxdrop-mcp/commit/e0d1e9c7bb143407ba5fabe4355bb46afe060774))
* **codecov:** upload v8 JSON alongside lcov for branch detail ([#131](https://github.com/klodr/faxdrop-mcp/issues/131)) ([6f77764](https://github.com/klodr/faxdrop-mcp/commit/6f777645ffa06b0b3cd824c630000ca2341bfcb0))
* factor ci.yml via klodr/.github composite actions ([#133](https://github.com/klodr/faxdrop-mcp/issues/133)) ([4905aca](https://github.com/klodr/faxdrop-mcp/commit/4905aca7dcbfba388f196b96c3ea471100f8c330))


### Documentation

* add AGENTS.md + CLAUDE.md + copilot-instructions stubs ([#132](https://github.com/klodr/faxdrop-mcp/issues/132)) ([44c95ce](https://github.com/klodr/faxdrop-mcp/commit/44c95ce1dc5ca36d0f780703b50a2c6c3c5eb36c))

## [0.8.4](https://github.com/klodr/faxdrop-mcp/compare/v0.8.3...v0.8.4) (2026-05-09)


### Changed

* **codecov:** silence GPG trust + multi-language search warnings ([#128](https://github.com/klodr/faxdrop-mcp/issues/128)) ([fb165a1](https://github.com/klodr/faxdrop-mcp/commit/fb165a12f8042362e25f703078678e6043495d13))
* harmonize cross-repo (typecheck pre-push + fail_ci_if_error) ([#129](https://github.com/klodr/faxdrop-mcp/issues/129)) ([8294275](https://github.com/klodr/faxdrop-mcp/commit/82942753525051067f49f668ded78a8bff71903c))

## [0.8.3](https://github.com/klodr/faxdrop-mcp/compare/v0.8.2...v0.8.3) (2026-05-09)


### Changed

* **release-please:** chain on workflow_run instead of racing CI ([#124](https://github.com/klodr/faxdrop-mcp/issues/124)) ([d7e6d2d](https://github.com/klodr/faxdrop-mcp/commit/d7e6d2dba7cb217c50fb5ac2125beedad24ef6aa))
* **release:** re-publish 0.8.3 after husky strip-prepare fix ([#126](https://github.com/klodr/faxdrop-mcp/issues/126)) ([26721b6](https://github.com/klodr/faxdrop-mcp/commit/26721b63bcf5ac08a61cbd4f9674b21871d03858))
* **release:** strip prepare + prepublishOnly before npm publish ([#125](https://github.com/klodr/faxdrop-mcp/issues/125)) ([38286f6](https://github.com/klodr/faxdrop-mcp/commit/38286f69067fac6dbfe2991406db89b527705d1e))

## [0.8.2](https://github.com/klodr/faxdrop-mcp/compare/v0.8.1...v0.8.2) (2026-05-09)


### Changed

* **release-please:** expose chore + ci in CHANGELOG sections ([#122](https://github.com/klodr/faxdrop-mcp/issues/122)) ([413030f](https://github.com/klodr/faxdrop-mcp/commit/413030fcd5584c80c06459220eb4917140df835c))

## [0.8.1](https://github.com/klodr/faxdrop-mcp/compare/v0.8.0...v0.8.1) (2026-05-09)


### Fixed

* **husky:** node codepoint count instead of locale-dependent wc -m ([#120](https://github.com/klodr/faxdrop-mcp/issues/120)) ([554c8f8](https://github.com/klodr/faxdrop-mcp/commit/554c8f8d14a2cb3d3fc6e1a70bf643d14be1a72d))

## [0.8.0](https://github.com/klodr/faxdrop-mcp/compare/v0.7.1...v0.8.0) (2026-05-08)


### Added

* **security:** aggregate supply-chain hardenings into a release ([#109](https://github.com/klodr/faxdrop-mcp/issues/109)) ([321e4c2](https://github.com/klodr/faxdrop-mcp/commit/321e4c26e3fd4ab630a5324b75279c4ee8d12f8f))

## [0.7.1](https://github.com/klodr/faxdrop-mcp/compare/v0.7.0...v0.7.1) (2026-05-07)


### Changed

* bump hono from 4.12.14 to 4.12.18 ([#98](https://github.com/klodr/faxdrop-mcp/issues/98)) ([a0775d9](https://github.com/klodr/faxdrop-mcp/commit/a0775d9d31f7e19b0da7028f0e46d2ddc933de9a))
* bump ip-address and express-rate-limit ([#96](https://github.com/klodr/faxdrop-mcp/issues/96)) ([bad6105](https://github.com/klodr/faxdrop-mcp/commit/bad61055a28dbb5df73c0f347dd3805c86c3adb6))
* bump the production-dependencies group with 2 updates ([#95](https://github.com/klodr/faxdrop-mcp/issues/95)) ([e03c48e](https://github.com/klodr/faxdrop-mcp/commit/e03c48e15f4516d368856a0435d78fc46fd9c37e))
* bump typescript-eslint 8.59.1 → 8.59.2 (dev-deps) ([#94](https://github.com/klodr/faxdrop-mcp/issues/94)) ([2252adb](https://github.com/klodr/faxdrop-mcp/commit/2252adb258f20642b659d0d8b110e53f11938428))

## [Unreleased]

## [0.7.0] - 2026-05-03 — Dependency refresh

### Changed

- **`zod`** 4.3.6 → 4.4.2 (production). Schemas drive every tool input/output in this repo; bumped on its own PR (#91) for independent triage. Tests 218/218 pass against the new minor.
- **`eslint`** 10.2.1 → 10.3.0 (dev, minor).
- **`typescript-eslint`** 8.59.0 → 8.59.1 (dev, patch).

Pre-empts the weekly dependabot run rather than letting it open the bumps over multiple cycles. Two PRs: dev-deps (#90) and prod-deps (#91). The earlier dependabot-authored bump (#89, typescript-eslint only) was closed because the codecov upload step is gated out of the dependabot context, leaving the merge gate stuck on missing required checks.

## [0.6.0] - 2026-04-26 — Layered SSRF defense + LOW/INFO security findings

A minor release closing the LOW/INFO findings raised by the
`docker/mcp-registry` security-reviewer audit on `0.5.0` and adding a
runtime SSRF defense layer (`assertSafeUrl`, `src/safe-url.ts`) that
re-classifies every outbound URL's resolved IPs before each `fetch`.

The `validateBaseUrl` startup gate is rebuilt on top of `ipaddr.js`
(RFC-based range classification: loopback / RFC 1918 / RFC 3927
link-local / RFC 6598 carrier-grade NAT / RFC 2544 benchmarking /
RFC 5737 documentation / multicast / IPv6 ULA / IPv6 link-local) and a
new exact-match FaxDrop hostname allowlist (`FAXDROP_HOSTS =
["www.faxdrop.com"]`) with an opt-out
(`FAXDROP_MCP_ALLOW_NON_FAXDROP_HOST=true`) for advanced operators
running a forward proxy or a self-hosted FaxDrop endpoint.

The audit-log path denylist, the `O_NOFOLLOW` mandatory load, the
`Atomics.wait`-backed `acquireLock` retry loop, and the outbox
file-content magic-byte verification ride along.

No breaking change for legacy users (the FaxDrop hostname allowlist is
opt-in via env var; the runtime SSRF gate is transparent for clients
already pointing at `www.faxdrop.com`). New runtime dependency:
`ipaddr.js` (BSD-3-Clause, ~10 KB minified, used by every major
SSRF-defense library in the Node ecosystem).

### Security

- **`FaxDropClient.request` passes `redirect: "manual"` to native `fetch`** (`src/client.ts`). The default `redirect: "follow"` would let undici chase a `Location` header transparently, bouncing the `X-API-Key` + every fax payload to whatever host the redirect points at — which `assertSafeUrl()` never re-classifies because the redirect is handled below the public fetch surface. The handler now throws an `unexpected_redirect` `FaxDropError` on any 30x, failing closed instead of leaking the API key. Mirrors the same gate landed on `klodr/mercury-invoicing-mcp` `src/client.ts`.
- **`FAXDROP_API_BASE_URL` is now strictly validated at server startup** (`src/server.ts:validateBaseUrl`). The bearer API key + every fax payload + every recipient number is sent to this URL, so a misconfigured (or env-tampered) override pointing at `http://attacker.example` would have exfiltrated the full trust radius in cleartext. The validator mirrors the strict outbound webhook URL gate in `klodr/mercury-invoicing-mcp` (`src/tools/webhooks.ts:HttpsWebhookUrl`): HTTPS-only, with loopback / RFC 1918 / link-local / cloud-metadata / IPv6 ULA / `*.localhost` rejected. Asymmetric posture vs the outbound-webhook check is now closed.
- **`O_NOFOLLOW` is now mandatory at module load** (`src/file-io.ts`). Previously `(fsConstants.O_NOFOLLOW || 0)` silently degraded to flag `0` on platforms that did not expose the constant (Windows), reducing the symlink TOCTOU guard to lstat+realpath alone. The server now refuses to start on Windows with a clear error pointing at WSL — no more silent platform-degradation of the TOCTOU barrier.
- **`acquireLock` retry loop no longer pins a CPU core** (`src/phone-gate.ts:acquireLock`). The previous busy-wait pinned 100% of one core for each ~25 ms quantum (≈120 retries over the 3 s timeout), which under multi-process contention on a shared `FAXDROP_MCP_STATE_DIR` blocked the Node event loop and any concurrent stdio JSON-RPC frames. Replaced with `Atomics.wait`-backed sleep (5–15 ms jittered), which parks the thread cheaply at the kernel level. Regression-guarded by a CPU-time-vs-wall-time ratio test (`test/phone-gate.test.ts`).
- **Audit-log path now rejects POSIX system-root prefixes** (`src/middleware.ts:logAudit`). `FAXDROP_MCP_AUDIT_LOG=/etc/foo.log` was accepted by `appendFileSync` if the process happened to have write permission, which would let a confused-deputy write poison `/etc/cron.daily/audit.log` or similar with attacker-influenced cover-page args. The denylist now rejects `/etc`, `/usr`, `/bin`, `/sbin`, `/sys`, `/proc`, `/boot`, `/dev` with a clear remediation hint pointing operators at `$HOME` or another user-owned writable directory.
- **Outbox file-content magic-byte verification** (`src/file-io.ts`). The extension allowlist (`.pdf`/`.docx`/`.jpeg`/`.jpg`/`.png`) was previously matched on filename suffix only, so an attacker (or a confused agent) with write access to the outbox could rename `id_rsa` to `id_rsa.pdf` and have it forwarded to FaxDrop. The bytes are already in memory after the chunked read, so the magic-byte check (`%PDF-`, `PK\x03\x04`/`PK\x05\x06`, `FFD8FF`, `89PNG`) is essentially free. Catches both attacker-placed misnamings AND operator typos (`.docx` that's actually a legacy `.doc`).

### Documentation

- **`src/middleware.ts`**: the `redactSensitive` deprecated alias gains a proper `@deprecated` JSDoc tag with explicit drift-risk notes, so TypeScript / VS Code / ESLint `no-deprecated` consumers flag any new production import. The alias remains exported for `test/fuzz.test.ts`; removal tracked for the next minor.
- **`src/phone-gate.ts:validateTypeAndCountry`**: catch block on `parsePhoneNumber` gains an inline comment documenting why the defensive paranoia is kept (libphonenumber-js's exact throw shape varies across 1.10.x → 1.12.x minor versions; collapsing to a single `layer: "parse"` GateFail keeps the gate contract stable across upgrades).
- **`.github/SECURITY.md`**: new "Transitive HTTP/OAuth dependencies — installed but not bundled" section explains why express/hono/jose/ajv/cors/etc. land in `node_modules/` despite the stdio-only transport (MCP SDK's other transports), pointing at tsup tree-shaking + Socket.dev rules + Dependabot + upstream `modelcontextprotocol/typescript-sdk#1924` as the install-time risk mitigations. New audit-log path / HTTPS-only base URL / POSIX-only platform notes added to the "What this MCP provides" section. Symlink hardening note expanded to include the new file-content magic-byte verification.

## [0.5.0] - 2026-04-25 — Tool descriptions polish

A documentation-quality release. The 3 tool definitions in `src/tools/fax.ts` are rewritten in a structured TDQS form (USE WHEN / DO NOT USE / SIDE EFFECTS / RETURNS), driven by an LLM-agent-orientation review and cross-validated against [Anthropic — Writing Tools for Agents](https://www.anthropic.com/engineering/writing-tools-for-agents), the [MCP Tools Specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools), and [SEP-1382](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1382). Two small dependency-hygiene fixes ride along (`packageManager` and `pnpm.onlyBuiltDependencies` pinned for reproducibility on pnpm-based registries). No runtime change. No schema change.

### Changed

- **Tool descriptions adopt the TDQS pattern** — the 3 tool definitions (`faxdrop_send_fax`, `faxdrop_pair_number`, `faxdrop_get_fax_status`) are restructured into explicit USE WHEN / DO NOT USE / SIDE EFFECTS / RETURNS sections. `faxdrop_send_fax` keeps a strong `SIDE EFFECTS` block (charges FaxDrop balance, audit log entry, ALWAYS confirm with user). `faxdrop_pair_number` documents the persistence to `paired.json` and the gate-mode prerequisite. `faxdrop_get_fax_status` drops the trivial rate-limit-only `SIDE EFFECTS` line and folds the `_cached: true` cache nuance into `DO NOT USE` and `RETURNS` where it is actionable.
- **`packageManager` field pinned to `npm@10.9.7`** — matches the npm version bundled with Node 22.22.2 (our `engines.node` floor), so Corepack stays a no-op for default Node 22 installs and a no-cost pin elsewhere. Stops a contributor or CI runner with an older npm from regenerating a lockfileVersion 2 lockfile.
- **`pnpm.onlyBuiltDependencies: ["esbuild"]`** — pnpm-based registries (Glama, Smithery, etc.) can now build cleanly without operator-prompt for esbuild's post-install hook. Other transitive post-install scripts stay blocked.
- **README MIT badge dropped** — license is already surfaced by GitHub (sidebar, auto-detected from `LICENSE`) and npm (right rail, parsed from `package.json` `license`). The third copy in the README was noise without information.

### Added

- **`docs/ROADMAP.md` — MCP `outputSchema` per tool item** — extend `defineTool()` with an optional `outputSchema?: ZodRawShape` for the 3 tools so clients can validate `structuredContent` per MCP spec 2025-06-18+. Lets us drop the textual `RETURNS:` block from tool descriptions and rely on a machine-readable contract instead.

## [0.4.0] - 2026-04-25

### Added

- **Community-health files** — `.github/SUPPORT.md` (issue-redirection page surfaced by GitHub on issue creation, with best-effort response SLOs) and `CITATION.cff` (Citation File Format metadata enabling the GitHub "Cite this repository" button on the repo page).
- **`package.json` discoverability** — `funding` field now points at `https://github.com/sponsors/klodr` (renders as the ❤️ Sponsor button on `npmjs.com`). `CHANGELOG.md` added to the `files` allowlist so it stays in the published tarball — npm v11 dropped `CHANGELOG.md` from the always-included list, so consumers who read changelog from `node_modules/` would otherwise see it disappear silently.

### Changed

- **Dotfile alignment with sibling klodr/* repos** — adds `.npmrc` (`engine-strict=true`, with the same comment block as mercury explaining the rationale) and `.nvmrc` (`22`). The `.npmrc` flip makes `npm install` on Node < 22.22.2 a hard error instead of a warning, matching the engines field in `package.json`. The `.nvmrc` lets contributors `nvm use` to the right Node major.
- **Socket Security stricter posture (aligned with `klodr/gmail-mcp`)** — `socket.yml` no longer silences the three high-value supply-chain alerts `unstableOwnership`, `unmaintained`, and `manifestConfusion`. The original blanket-suppression (PR #28, 2026-04-19) was preventive against the `@modelcontextprotocol/sdk → express` transitive surface tracked in [modelcontextprotocol/typescript-sdk#1924](https://github.com/modelcontextprotocol/typescript-sdk/issues/1924), but in practice `express` is actively maintained with stable ownership, so the rules generate near-zero noise. They will now fire on transitive owner changes / abandonware / manifest mismatch — exactly the supply-chain attack surface that hit `event-stream`, `ua-parser-js`, `nx`. Per-package `@SocketSecurity ignore <pkg>@<version>` comments on the relevant PR remain available if a transitive dep generates a real false positive.
- **Repository structure cleanup** — community-health files (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`) moved to `.github/`, and general documentation (`ROADMAP.md`, `ASSURANCE_CASE.md`, `CONTINUITY.md`) moved to `docs/`. Internal links updated across `README.md`, `CHANGELOG.md`, `llms-install.md`, `docs/ASSURANCE_CASE.md`, `docs/CONTINUITY.md`, `src/sanitize.ts`, and `.github/workflows/verify-release.yml`. The repository root now keeps only `README.md`, `LICENSE`, `CHANGELOG.md`, `llms-install.md`, and project-config files. No behaviour change; GitHub still resolves the community files at their new canonical locations.

## [0.3.9] - 2026-04-23

### Changed

- **Node.js floor bumped to `>=22.22.2`** (was `>=22.11`). Pinned to the exact patch — not just `22.22.x` — because the seven CVEs landed in `22.22.2` specifically; `22.22.0` and `22.22.1` predate those fixes. The CVEs addressed: [CVE-2026-21637](https://nvd.nist.gov/vuln/detail/CVE-2026-21637) (High — SNICallback invocation error handling in TLS), [CVE-2026-21710](https://nvd.nist.gov/vuln/detail/CVE-2026-21710) (High — prototype pollution in HTTP header processing), [CVE-2026-21713](https://nvd.nist.gov/vuln/detail/CVE-2026-21713) (Medium — non-timing-safe comparison in WebCrypto HMAC), [CVE-2026-21714](https://nvd.nist.gov/vuln/detail/CVE-2026-21714) (Medium — NGHTTP2 flow-control error handling), [CVE-2026-21717](https://nvd.nist.gov/vuln/detail/CVE-2026-21717) (Medium — V8 array index hash collision), [CVE-2026-21715](https://nvd.nist.gov/vuln/detail/CVE-2026-21715) (Low — missing permission check in `realpath.native`), [CVE-2026-21716](https://nvd.nist.gov/vuln/detail/CVE-2026-21716) (Low — missing permission check in `fs/promises`). Aligned with the sibling repos `klodr/gmail-mcp`, `klodr/mercury-invoicing-mcp`, and a private MCP server. `.github/dependabot.yml` `@types/node` major-clamp comment updated to reflect the new floor.

### Fixed

- **Audit throws no longer mask handler errors** (Qodo finding backported from `klodr/gmail-mcp#48`). A `logAudit(...)` call in the `finally` or `catch` would override the handler's own exception per JS/TS semantics — `appendFileSync` failures (full disk / EACCES) are already swallowed inside `logAudit`, but the pre-write paths are not: `redactForAudit` walking an unexpected shape, `JSON.stringify` on a circular `args`/`response`, or a `new Date().toISOString()` throw can all bubble up and erase the handler's root cause from the caller. Introduces a local `safeLogAudit` wrapper that swallows any audit-side exception to stderr and applies it to all three terminal audit paths (`dry-run` early-return, `ok` success path, `error` in catch before the `FaxDropError` mapping).
- **Business errors returned via `isError: true` are now audited as "error"** (Qodo finding backported from `klodr/gmail-mcp#48`). Previously, handlers that surfaced a failure through the MCP `isError` channel (vs a thrown exception) were audited as `"ok"`, conflating successful calls with handler-side failures in the audit log. `wrapToolHandler` now inspects `result.isError` on the success path and picks the audit state accordingly.

## [0.3.8] - 2026-04-23

### Fixed

- **CI `Upload test results to Codecov` guard** — the step now reads `if: ${{ always() && matrix.node == '22' && !cancelled() }}`. The prior `if: matrix.node == '22' && !cancelled()` was ambiguous: `!cancelled()` alone does replace the implicit `success()` check in GitHub Actions expression semantics, but the ambiguity is enough that failed test runs were at risk of being filtered out of Test Analytics — defeating the entire point of the upload (seeing flaky-test patterns on red builds). Explicit `always()` makes the "upload on failure" behaviour load-bearing in the YAML itself. Mirrors the sibling-repo fix landing on `klodr/mercury-invoicing-mcp#78`.
- **README CodeRabbit badge URL** — dropped the `utm_source=oss&utm_medium=github&utm_campaign=klodr%2Ffaxdrop-mcp&` prefix from the `img.shields.io/coderabbit/prs/...` badge URL. Those params are what CodeRabbit's "embed this badge" snippet proposes by default, but shields.io doesn't interpret them — they only serve to give the URL a unique signature from the other sibling-repo badges, which means GitHub's camo image proxy caches each variant independently. When the upstream CodeRabbit endpoint returned a transient `provider or repo not found` at camo's initial fetch, that error SVG got cached and kept rendering while the sibling-repo badge (with a different URL) rendered fine. Dropping the utm params aligns the badge URL with the form used on `klodr/gmail-mcp` and invalidates the stale camo cache on the next README render.

## [0.3.7] - 2026-04-23

### Added

- **Codecov Test Analytics wiring** — vitest emits a `test-results.junit.xml` alongside its default human reporter, and CI uploads it via `codecov/codecov-action@v6.0.0` (pinned by full SHA) invoked with `report_type: test_results` — the standalone `codecov/test-results-action@v1.2.1` is deprecated in favour of the unified action. Gives us the "Tests" dashboard on codecov.io: per-suite flaky-test detection, slowest tests, per-test failure history. Upload runs only on the Node 22 matrix leg with `!cancelled()` so a test failure still surfaces the report. XML file is gitignored and absent from `package.json#files` — it never ships to npm.

### Changed (BREAKING)

- **Node.js floor: `>=22.11`** (was `>=20.11`). Node 20 reaches end of Active LTS on 2026-04-30; keeping the floor there would ship the package on an unmaintained runtime the day after. `22.11.0` is the LTS-tagged entry point for the Node 22 "Jod" line (released October 2024), which runs maintenance until 2027-04-30 — one year of headroom. Pinning to the LTS-tag floor rather than `>=22.0.0` skips the pre-LTS v22.0–v22.10 releases. Aligned with the sibling repos `klodr/gmail-mcp` and `klodr/mercury-invoicing-mcp`, all moving to the same floor.
- **Compile target: `ES2024`** (was `ES2023`). Node 22 implements the full ES2024 surface — `target` and `lib` now match.
- **Bundle target: `tsup target: node22`** (was `node20`) so the shipped `dist/index.js` actually takes advantage of the higher floor.

### Changed

- `@types/node` bumped from `^20.19.39` to `^22.19.17`.
- CI matrix dropped Node 20 — builds now run on Node 22 + 24. The coverage upload step (Codecov) moved from Node 20 to Node 22.
- Release and verify-release workflows set up Node 22. All CI/release workflow step names updated from "Setup Node 20" to "Setup Node 22".
- Dockerfile base image pinned to `node:22-alpine@sha256:8ea2348b068a9544dae7317b4f3aafcdc032df1647bb7d768a05a5cad1a7683f`.
- `llms-install.md` prerequisite updated to **Node.js ≥ 22**.
- `.github/dependabot.yml` `@types/node` major-version-clamp comment aligned to the new `>=22.11` floor.
- `.github/ISSUE_TEMPLATE/bug_report.yml` Node version placeholder updated from `20.10.0` to `22.12.0`.
- `ROADMAP.md` — the completed "Node.js 22 migration — deadline 2026-04-30" roadmap item is removed now that the migration has landed.

## [0.3.6] - 2026-04-22

### Fixed (supply-chain)

- **Signed SBOM bundles are now actually uploaded to each Release.** The two `actions/attest` steps that sign the SPDX and CycloneDX SBOMs lacked `id:` fields in 0.3.5, so their `bundle-path` outputs could not be referenced — only the unsigned `sbom.*.json` files ended up on the 0.3.5 Release. With 0.3.6: `id: attest_spdx` + `id: attest_cdx` are declared, their bundles are copied to `dist/sbom.spdx.sigstore` + `dist/sbom.cdx.sigstore`, and both are uploaded alongside the JSON SBOMs. The verification path documented in `SECURITY.md` (`gh attestation verify index.js --predicate-type https://spdx.dev/Document/v2.3 --repo klodr/faxdrop-mcp`) now works. **`dist/index.js` is byte-identical to 0.3.5**; this release exists only to correct the Release assets.

## [0.3.5] - 2026-04-22

### Added

- **Dockerfile + `.github/icon.png`** — container distribution path for the Docker MCP Registry submission. Multi-stage, `node:20-alpine` pinned by digest, non-root `mcp` user, OCI labels (`version` from build-arg), no EXPOSE, explicit `HEALTHCHECK NONE` to silence Checkov `CKV_DOCKER_2` on stdio images. Pre-creates `/app/outbox` (mode `0o700`) so the runtime jail policy is satisfied before the first fax is written.
- **`.github/workflows/docker.yml`** — buildx + GHA cache, asserts required OCI labels + non-root `USER=mcp`, strict smoke-test that accepts `exit 1` (fail-fast with explicit "required" marker in stderr) or `exit 124` (stdin wait).
- **Release workflow now ships SPDX 2.3 + CycloneDX 1.6 SBOMs** (`anchore/sbom-action`) alongside `dist/index.js`, each signed via `actions/attest@v4` (not the deprecated `actions/attest-sbom`). SBOM subject is `dist/index.js`; verification via `gh attestation verify index.js --predicate-type https://spdx.dev/Document/v2.3` (or `https://cyclonedx.org/bom`).
- **`npm prune --omit=dev`** before SBOM generation so SBOMs reflect the runtime dependency tree, not the build toolchain (`tsup`, `typescript`, `vitest`). `npm publish` runs with `--ignore-scripts` since the build is already done earlier in the job.
- **`CONTRIBUTING.md`** — one-line Developer Certificate of Origin reference (`Signed-off-by:` auto-added via global `prepare-commit-msg` hook certifies DCO 1.1).

### Changed

- **Roadmap extracted to `ROADMAP.md`** (no longer inlined in the README) and Silver-tier wording consolidated. Purely a docs reshuffle; the repo content covered by OpenSSF Best Practices is unchanged.
- **Dockerfile smoke-test `exit=1` branch** tightened — the grep now requires both `FAXDROP_API_KEY` and the word `required` on the same line, so a crash that incidentally mentions the env-var name doesn't pass as a healthy startup.
- `.github/dependabot.yml` — `@types/node` major-version-clamp comment aligned with `engines.node` floor.
- **`ROADMAP.md`** — Node.js 22 migration tracked with a hard deadline of 2026-04-30 (Node 20 security-support EOL).

### Security (author hygiene)

- **Full history rewrite on `main`** — every commit authored by the maintainer now carries `klodr@users.noreply.github.com` both as `Author` and in its `Signed-off-by:` trailer. Earlier commits (and `Co-authored-by:` lines inherited from merged dependabot PRs) had exposed the maintainer's primary and secondary personal emails. No functional change; purely a metadata privacy pass triggered by GitHub's "Keep my email addresses private" setting. SHAs on `main` have changed; the previously-tagged `v0.3.4` (never shipped under its own number after this cleanup) has been retired in favour of `v0.3.5` to keep the tag/npm histories coherent.

### Not released

- `v0.3.4` was cut, tagged, and published to npm earlier today. It is now **unpublished** from npm (within the 72h window) and its tag has been removed. Its content is superseded by this release.

## [0.3.3] - 2026-04-21

### Added

- Funding links in `.github/FUNDING.yml` (GitHub Sponsors, Patreon,
  Ko-fi) and matching badges at the top of the README. Monthly
  recurring funding helps cover the tooling (Claude Code, Socket
  Security, CI) behind steady security patches and issue triage.

### Changed

- `.coderabbit.yaml` now carries an explicit policy NOTE forbidding
  CodeRabbit-authored commits: on a solo-maintainer repo the branch
  protection rule "approval from someone other than the last pusher"
  deadlocks if the bot is both the last pusher and the approver. No
  functional change — `pre_merge_checks.override_requested_reviewers_only`
  already kept bot approval from substituting an explicitly-requested
  human reviewer; this commit documents the complementary human
  discipline (never click GitHub's "Commit suggestion" on a CodeRabbit
  inline suggestion, never run `@coderabbitai apply suggestions`).
- `dependabot.yml`: drop `include: "scope"` (was producing duplicated
  titles like `deps(deps): bump X` / `deps-dev(deps-dev): bump X`
  because the prefix already encodes prod vs dev). Reduce
  `open-pull-requests-limit` from 10 to 5 to keep the review queue
  manageable.

## [0.3.2] - 2026-04-19

### Security

- **Phone-gate hints no longer leak the policy** to the LLM-facing
  `content[0].text`. Previously a rejected number returned a `hint`
  like `"Allowed countries: US. Override via FAXDROP_MCP_ALLOWED_COUNTRIES."`,
  which exposed both the whitelist contents and the env-var name —
  useful for an operator debugging interactively, but a usable
  reconnaissance signal under prompt injection (an attacker LLM
  learns the gate shape and the exact knob to ask the user to
  loosen). The `reason` is now generic — `"Country not allowed"`,
  `"Phone number type not allowed"` — and the `hint` field is
  dropped entirely for layers TYPE and COUNTRY. Operators still see
  the policy via env vars; callers see only the gate decision.

## [0.3.1] - 2026-04-19

### Tests

- 5 new tests close coverage gaps left by the v0.3.0 hardening surface
  (PR #30, merged into main):
  - `isValidE164` — direct coverage of the public helper used by the
    `senderPhone` Zod refine.
  - `validateTypeAndCountry` parse paths — the `catch` branch (empty
    input throws inside libphonenumber) and the `!phone.isValid()`
    branch (`+10000000000` parses but `isValid()` returns false).
  - `acquireLock` stale recovery — manually plant a lock file with
    `mtime > 30s` and assert `pairNumber` reclaims it on the first
    retry, finishing well under the 3s timeout.
  - `acquireLock` timeout — hold a fresh lock from another fd;
    `pairNumber` must throw `pair-number lock timeout` after the
    full ~3s wait.
- Coverage delta:
  - statements 95.44 → **98.57**
  - branches 91.87 → **94.92**
  - functions 98.24 → **100**
  - lines 95.61 → **99.05**

## [0.3.0] - 2026-04-19

### Added

- **File-path jail (`FAXDROP_MCP_WORK_DIR`)**: every uploaded document
  must live inside an outbox directory (default `~/FaxOutbox/`,
  auto-created mode `0o700`). After realpath canonicalization, paths
  outside the outbox are rejected with `error_type: "bad_request"`.
  Replaces the would-be dotdir block + Keychains carve-out + ad-hoc
  blocklists with a single positive constraint. Override with an
  absolute path via `FAXDROP_MCP_WORK_DIR=/abs/path`.
- **Symlink hardening on `filePath`**: leaf symlinks are rejected at
  `lstat` (the actual attack vector — `safe.pdf → /etc/passwd`), the
  canonical path is resolved via `realpath` (parent-component symlinks
  tolerated for setups like macOS `/var → /private/var` or
  `~/work → /Volumes/External`), and the open passes `O_NOFOLLOW` as a
  TOCTOU barrier in case a leaf symlink sneaks in between the lstat
  and the open.
- **Output sanitization** (`src/sanitize.ts`): every tool response
  text is stripped of ASCII/Unicode control characters and zero-width
  formatters (BiDi overrides, ZWSP, ZWJ, BOM, …) and wrapped in
  `<untrusted-tool-output>…</untrusted-tool-output>` fences before
  reaching the LLM. Defense in depth against prompt injection through
  FaxDrop response fields the caller (or upstream) may have crafted.
- **`structuredContent` on every response** (per MCP spec 2025-06-18+):
  alongside the fenced text in `content[0].text`, tool results now
  carry the raw JSON payload as `structuredContent`. Programmatic
  consumers parse the structured field; the fenced text is for safe
  LLM display only.
- **Discard non-JSON responses from FaxDrop** (`src/client.ts`):
  FaxDrop's API always returns JSON; a non-JSON body (HTML 5xx page,
  proxy interception, incident page) is now thrown as
  `error_type: "invalid_response"` with the body discarded — never
  forwarded to the LLM. Closes a prompt-injection vector where an
  upstream HTML payload could re-enter the agent context.
- **Anti-poll-storm cache** (`src/status-cache.ts`): terminal statuses
  (`delivered`, `failed`, `partial`) are cached process-wide (LRU,
  100 entries max). Subsequent `faxdrop_get_fax_status` calls for the
  same `faxId` short-circuit and return the cached payload with a
  `_cached: true` marker, sparing FaxDrop quota when LLMs re-poll a
  finished fax. Tool description updated with the recommended polling
  cadence (every 5s for the first 2 min, then every 30s for up to
  10 min, stop on terminal status).
- **3-layer phone-number gate on `recipientNumber`** (new module
  `src/phone-gate.ts`). Every call to `faxdrop_send_fax` now passes
  three successive blocking layers before the fax is dispatched:
  1. **TYPE** — number must be one of `FIXED_LINE`,
     `FIXED_LINE_OR_MOBILE`, `VOIP`, `TOLL_FREE` (env override
     `FAXDROP_MCP_ALLOWED_TYPES`).
  2. **COUNTRY** — number's country must be in `US`, `CA`, `PR`, `GU`,
     `VI`, `AS`, `MP` (env override `FAXDROP_MCP_ALLOWED_COUNTRIES`).
  3. **GATE** — per-number policy via `FAXDROP_MCP_NUMBER_GATE`
     (default **`pairing`** — secure-with-HITL by default):
       - `open` — any number that passed 1+2 is allowed.
       - `pairing` — only numbers in `~/.faxdrop-mcp/paired.json` are
         allowed; new numbers can be added via the new
         `faxdrop_pair_number` tool (still subject to layers 1+2).
       - `closed` — only numbers in `paired.json`; runtime pairing is
         disabled (file edited out-of-band only).
  Layers 1 and 2 are immutable at runtime — no per-call approval can
  bypass them. Powered by `libphonenumber-js/max` for accurate type
  detection. State file: `~/.faxdrop-mcp/paired.json` (mode `0o600`,
  atomic write via rename), overridable via `FAXDROP_MCP_STATE_DIR`.
- **New tool** `faxdrop_pair_number` — adds a number to the paired
  whitelist when `FAXDROP_MCP_NUMBER_GATE=pairing`. Errors out with
  `pair_disabled` in `closed` and `open` modes.

### Changed

- `package.json`: add `libphonenumber-js@^1.12.41` as a runtime
  dependency.
- `codecov.yml`: revert `project.threshold` from `1.5%` to `0.5%` now that
  v0.2.0 has shipped and codecov has a clean v8-instrumented baseline.
  The 1.5% was a one-shot accommodation for the istanbul → v8
  instrumentation switch; PRs from here on compare like-for-like.
  Patch threshold (`95%` / `1.5%`) is unchanged.

## [0.2.0] - 2026-04-19

### BREAKING

- **Drop Node 18.** Minimum runtime is now **Node 20.11+** (Node 18 is past
  EOL; the 20.11 floor is required by `import.meta.dirname` in
  `eslint.config.js`). `engines.node` is `>=20.11`, the CI matrix is
  `[20, 22, 24]`, and tsup target is `node20`. Symmetric to
  klodr/mercury-invoicing-mcp v0.8.0.

### Changed

- **Major dep bumps**:
  - `zod` 3.25 → **4.3.6** (`z.string().uuid()` is now strict v1-v8;
    no fake UUIDs in fax tests to migrate). MCP SDK 1.29 already supports
    `^3.25 || ^4.0`.
  - `typescript` 5.7 → **6.0.3**.
  - `eslint` 9.39 → **10.2.1** + `@eslint/js` 9.39 → **10.0.1**. The new
    `no-useless-assignment` rule flagged a redundant `let json: unknown =
    undefined` in `src/client.ts:182` (now `let json: unknown;`).
  - `@types/node` 22 → **20.19.0** (matches `engines.node >=20.11`).
- **Minor dep bumps**: `@modelcontextprotocol/sdk` 1.25 → **1.29.0**,
  `tsup` 8.3 → **8.5.1**.
- TypeScript target ES2022 → **ES2023** (Node 20 supports it natively).
- **Test runner: jest → vitest** (`vitest@4.1.4` + `@vitest/coverage-v8`).
  Drops `jest`, `@types/jest`, `ts-jest` and their deprecated `glob@10`
  / `inflight` / `babel-plugin-istanbul` transitives
  ([jestjs/jest#15173](https://github.com/jestjs/jest/issues/15173)).
  Native ESM/TS, no preset. v8 coverage instead of istanbul. API is
  drop-in: `jest.fn`/`jest.spyOn` → `vi.fn`/`vi.spyOn`.

## [0.1.9] - 2026-04-19

### Fixed

- `.github/workflows/verify-release.yml` — drop `--signer-workflow` from
  `gh attestation verify` (Path 2). The current `gh` CLI rejects the
  combination with `--cert-identity` (mutually exclusive flag group);
  `--cert-identity` is strictly more specific (encodes both the workflow
  path and the tag ref in the Fulcio SAN), so we keep it and drop
  `--signer-workflow`. Symmetric to klodr/mercury-invoicing-mcp PR #36.

### Changed

- `verify-release.yml` cleanup symmetric to klodr/mercury-invoicing-mcp PR #34:
  - **Drop `npm install` + `npm audit signatures` from Path 1** entirely.
    The 3 manual crypto checks already in Path 1 (SHA-1, SHA-512 SRI, ECDSA
    P-256 registry signature) are strictly stronger than what `npm audit
    signatures` does, and Scorecard's `Pinned-Dependencies` no longer flags
    a non-existent `npm install`.
  - **Wait loop also checks `.dist.signatures` length ≥ 1** before
    proceeding, mirroring the later `SIG_COUNT` guard.
  - **`echo -n` → `printf '%s'`** in the openssl dgst pipe (POSIX
    portability).

## [0.1.8] - 2026-04-18

### Changed

- `verify-release.yml` — `npm audit signatures` no-op pattern now
  also accepts the trailing `" in <duration>"` that npm 10+ emits
  on `audited 0 packages in 200ms`. Without it the anchored full-line
  match would never trigger and any non-zero exit would fail the job.

## [0.1.7] - 2026-04-18

### Changed

- `verify-release.yml` polish post-merge of #18:
  - Pass `KEYID` to `jq` via `--arg` instead of string interpolation
    (avoids breakage on quotes/backslashes in keyids).
  - Tighten the `npm audit signatures` no-op pattern to the exact
    phrases npm emits ("audited 0 packages", "verified registry
    signatures of 0 packages", "no packages with provenance to
    verify"); previously broad fragments (e.g. "no signatures",
    "0 packages") could mask real failures.

## [0.1.6] - 2026-04-18

### Changed

- `.github/workflows/verify-release.yml` — Path 1 `npm install` now downloads
  the tarball explicitly, verifies its SHA-1 against the registry-published
  `dist.shasum`, and installs the local file (instead of `npm install
  <pkg>@<version>`). Fixes Scorecard `Pinned-Dependencies` finding (alert #8).
  Functionally equivalent install (still `--ignore-scripts`), but every byte
  that hits `node_modules` is hash-verified against registry metadata.

## [0.1.5] - 2026-04-18

### Changed

- `.github/workflows/verify-release.yml` — `gh attestation verify` now also
  passes `--cert-identity` (in addition to `--signer-workflow` and
  `--source-ref`) to lock the exact Fulcio SAN encoded in the attestation
  certificate, matching what cosign verifies in Path 3. Symmetric to
  klodr/mercury-invoicing-mcp v0.7.6.

## [0.1.4] - 2026-04-18

### Added

- **Post-release verification workflow** (`.github/workflows/verify-release.yml`):
  re-exercises the three SECURITY.md verification paths (`npm audit signatures`,
  `gh attestation verify`, `cosign verify-blob-attestation`) on every published
  release. Runs on `workflow_run: completed` of `Release & npm publish` and
  fails fast if provenance, the Sigstore bundle, or the attached release assets
  drift. cosign installed via `sigstore/cosign-installer@v4.1.1` (SHA-pinned).

## [0.1.3] - 2026-04-18

### Documentation

- `SECURITY.md`: new entry under "What this MCP does NOT protect against"
  describing prompt injection through fax response data — cover-page fields
  (`coverNote`, `recipientName`, `subject`, `senderCompany`, `senderPhone`)
  can round-trip through `faxdrop_get_fax_status` and re-enter the LLM
  context as "trusted" tool output. Reminder that read-then-write chains
  require explicit user confirmation. No code changes.

## [0.1.2] - 2026-04-18

### Fixed

- `codeql.yml` + `scorecard.yml`: pinned `github/codeql-action` to the **commit SHA** of v4.35.2 (`95e58e9a…`) instead of the SHA of the annotated tag object (`7fc6561…`). OpenSSF Scorecard's "imposter commit" verification rejected the tag-object SHA with HTTP 400. Same fix on `klodr/mercury-invoicing-mcp`.
- `README.md`: CodeQL badge now points at our explicit Advanced workflow (`actions/workflows/codeql.yml/badge.svg`) instead of the unused GitHub Default Setup URL — badge now shows passing/failing instead of just the wordmark.

## [0.1.1] - 2026-04-18

Republish of 0.1.0. The original v0.1.0 release workflow created the
GitHub Release and pushed the npm provenance attestation, but the
`npm publish` step itself failed with HTTP 403 because the
`NPM_TOKEN` lacked the "Create new packages" permission required to
register a new package name. The token has been re-provisioned;
0.1.1 is the same code republished with the corrected token.

## [0.1.0] - 2026-04-18

First release. Two MCP tools wrapping the FaxDrop API
(`faxdrop_send_fax`, `faxdrop_get_fax_status`), with security and
release infrastructure. See [README](./README.md), [SECURITY.md](.github/SECURITY.md),
[ASSURANCE_CASE.md](docs/ASSURANCE_CASE.md), and [CONTINUITY.md](docs/CONTINUITY.md)
for the full story.

### Added

- **Tools**:
  - `faxdrop_send_fax` — upload a local PDF/DOCX/JPEG/PNG (≤10 MB) and send to a fax number in E.164 format. Supports cover-page fields (`coverNote`, `recipientName`, `subject`, `senderCompany`, `senderPhone`, `includeCover`).
  - `faxdrop_get_fax_status` — poll delivery status (`queued | sending | delivered | failed | partial`).
- **Input validation**: auto-detection of FaxDrop API key (`fd_live_…`); E.164 regex on recipient number, extension allow-list (PDF/DOCX/JPEG/PNG), 10 MB ceiling, absolute-path requirement on the upload — all before the file is opened. 60 s `AbortSignal.timeout` on every fetch.
- **TOCTOU-safe upload**: file descriptor pinned with `fs.open()`, chunked read enforces the 10 MB cap continuously (allocates at most cap + one chunk even if the file grows during read).
- **Middleware**:
  - Dry-run mode (`FAXDROP_MCP_DRY_RUN=true`) — write tools return the would-be call payload (sensitive fields redacted) without calling FaxDrop. Reads pass through.
  - Opt-in audit log (`FAXDROP_MCP_AUDIT_LOG=/abs/path/audit.log`, file mode `0o600`, sensitive args redacted).
  - `FaxDropError` mapped to clean `isError:true` responses with `error_type`, `hint`, and `retry_after` surfaced to the caller.
  - Rate limiting deliberately delegated to FaxDrop (10/min, 100/h, 500/day per key server-side, with `retry_after` on 429).
- **Property-based fuzz tests** (`test/fuzz.test.ts`, `fast-check`): `redactSensitive` cannot leak through any sensitive key at any depth (mixed-case variants exercise the case-folding path); `FaxDropError` serialisation never exposes the response body.
- **CI / quality**: matrix on Node 18/20/22; ~96% coverage to Codecov; ESLint v9 flat config with `typescript-eslint` type-aware rules + Prettier (gated by a `Lint & Format` job); TypeScript strict + `noUnusedLocals/noUnusedParameters/noImplicitReturns/noFallthroughCasesInSwitch`.
- **Security tooling**: CodeQL Advanced (security-extended + security-and-quality, both `javascript-typescript` and `actions` languages); OpenSSF Scorecard; Socket Security; Snyk; Dependabot security + version updates; secret scanning + push protection; all GitHub Actions pinned by SHA.
- **Release pipeline**: tag push → extract CHANGELOG section → create (or update) GitHub Release → Sigstore attestation via `actions/attest-build-provenance@v4.1.0` → upload `dist/index.js`, `dist/index.js.sigstore` and the SLSA in-toto attestation `dist/index.js.intoto.jsonl` → `npm publish --access public --provenance`. Sanity check that the pushed tag matches `package.json`'s `version`.
- **Verification paths** documented in [SECURITY.md → Verifying releases](.github/SECURITY.md#verifying-releases): npm CLI provenance, `gh attestation verify`, `cosign verify-blob-attestation`.
- **Best Practices** [project 12578](https://www.bestpractices.dev/projects/12578) — passing tier; Silver-tier criteria documented in CONTINUITY.md / ASSURANCE_CASE.md / SECURITY.md.

[Unreleased]: https://github.com/klodr/faxdrop-mcp/compare/v0.7.0...HEAD
[0.7.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.9...v0.4.0
[0.3.9]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.8...v0.3.9
[0.3.8]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.7...v0.3.8
[0.3.7]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.6...v0.3.7
[0.3.6]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.5...v0.3.6
[0.3.5]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.3...v0.3.5
[0.3.3]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.2...v0.3.3
[0.3.2]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/klodr/faxdrop-mcp/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.9...v0.2.0
[0.1.9]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.8...v0.1.9
[0.1.8]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/klodr/faxdrop-mcp/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/klodr/faxdrop-mcp/releases/tag/v0.1.0
