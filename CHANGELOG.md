# Changelog

## [0.19.0](https://github.com/hesedcasa/bb/compare/v0.18.0...v0.19.0) (2026-12-10)


### 🎉 Features

* add commit diffstat command ([#210](https://github.com/hesedcasa/bb/issues/210)) ([461b3f0](https://github.com/hesedcasa/bb/commit/461b3f073a6bdae7c870cbb294fa882a2f6ddde4))


### 🛠️ Fixes

* use pull_request trigger for PR title validation ([ee4f952](https://github.com/hesedcasa/bb/commit/ee4f952d4baf20447383fa3dee6436f338e28dab))

## [0.18.0](https://github.com/hesedcasa/bb/compare/v0.17.0...v0.18.0) (2026-12-03)


### 🎉 Features

* **tag:** add bb tag get, list, create, and delete commands ([#204](https://github.com/hesedcasa/bb/issues/204)) ([160d78a](https://github.com/hesedcasa/bb/commit/160d78ad93252fe1c59d4193025ef8bd97a58dc9))

## [0.17.0](https://github.com/hesedcasa/bb/compare/v0.16.1...v0.17.0) (2026-11-18)


### 🎉 Features

* **auth:** make --host optional on auth add and update ([#193](https://github.com/hesedcasa/bb/issues/193)) ([c42c841](https://github.com/hesedcasa/bb/commit/c42c841a6bf94f26ed5a9b38d74d4f102f31bdcc))

## [0.16.1](https://github.com/hesedcasa/bb/compare/v0.16.0...v0.16.1) (2026-11-13)


### 🛠️ Fixes

* **pipeline:** accept octet-stream for step logs ([#191](https://github.com/hesedcasa/bb/issues/191)) ([71545fb](https://github.com/hesedcasa/bb/commit/71545fbfca22ce2bf4818ef1cc3075fe4e2c9096))

## [0.16.0](https://github.com/hesedcasa/bb/compare/v0.15.0...v0.16.0) (2026-11-13)


### 🎉 Features

* **pipeline:** add step list and plain-text step log commands ([#189](https://github.com/hesedcasa/bb/issues/189)) ([365a077](https://github.com/hesedcasa/bb/commit/365a0776b8f0f8adc50d007c952730cecefaa87f))

## [0.15.0](https://github.com/hesedcasa/bb/compare/v0.14.0...v0.15.0) (2026-11-07)


### 🎉 Features

* **repo:** add clone command with profile-based git auth ([#185](https://github.com/hesedcasa/bb/issues/185)) ([071785d](https://github.com/hesedcasa/bb/commit/071785dd674dce77e11cccc7c5fd127f8c0ddd17))

## [0.14.0](https://github.com/hesedcasa/bb/compare/v0.13.0...v0.14.0) (2026-10-30)


### 🎉 Features

* **branch:** add bb branch get, list, and create commands ([#179](https://github.com/hesedcasa/bb/issues/179)) ([c806751](https://github.com/hesedcasa/bb/commit/c8067515c4f2ac48267c6c948e7cabff75258427))

## [0.13.0](https://github.com/hesedcasa/bb/compare/v0.12.0...v0.13.0) (2026-10-17)


### 🎉 Features

* **pr:** read comment and description text from a file ([#169](https://github.com/hesedcasa/bb/issues/169)) ([2b6df73](https://github.com/hesedcasa/bb/commit/2b6df7321c4abde2436f6ecc75a4e94d2c948be9))

## [0.12.0](https://github.com/hesedcasa/bb/compare/v0.11.0...v0.12.0) (2026-10-14)


### 🎉 Features

* add --draft/--no-draft flag to bb bb pr update ([79875ab](https://github.com/hesedcasa/bb/commit/79875abfbd7701578d72906aaae91c89f958f854))


### 🛠️ Fixes

* bump @oclif/core to 5.1.8 and expect exit 2 on missing config ([#164](https://github.com/hesedcasa/bb/issues/164)) ([f877e06](https://github.com/hesedcasa/bb/commit/f877e0654328f5091eec3c12e39127b393c7404d))

## [0.11.0](https://github.com/hesedcasa/bb/compare/v0.10.4...v0.11.0) (2026-10-12)


### 🎉 Features

* Add `--draft` flag to `bb bb pr create` so created Bitbucket… ([#160](https://github.com/hesedcasa/bb/issues/160)) ([3cfb8e6](https://github.com/hesedcasa/bb/commit/3cfb8e67aef136f0127417b9195f2e50b5bb57c2))

## [0.10.4](https://github.com/hesedcasa/bb/compare/v0.10.3...v0.10.4) (2026-10-05)


### 🛠️ Fixes

* **ci:** add step timeouts to the e2e mocha legs ([#152](https://github.com/hesedcasa/bb/issues/152)) ([c9091fb](https://github.com/hesedcasa/bb/commit/c9091fbee72201b3ee08f595a811c2577af0318f))

## [0.10.3](https://github.com/hesedcasa/bb/compare/v0.10.2...v0.10.3) (2026-10-05)


### 🛠️ Fixes

* **ci:** harden the e2e workflow and keep secrets out of installs ([#150](https://github.com/hesedcasa/bb/issues/150)) ([6ef6f4f](https://github.com/hesedcasa/bb/commit/6ef6f4f4ff4eb7a48ced0b3b323a0184fa036897))
* **ci:** keep install-time edits and the client secret away from credentials ([#149](https://github.com/hesedcasa/bb/issues/149)) ([17ec7a2](https://github.com/hesedcasa/bb/commit/17ec7a22fd65075837058cf853e2e216f1a2a62a))

## [0.10.2](https://github.com/hesedcasa/bb/compare/v0.10.1...v0.10.2) (2026-09-16)


### 🛠️ Fixes

* pin e2e suite to observed Bitbucket semantics ([#131](https://github.com/hesedcasa/bb/issues/131)) ([8287e93](https://github.com/hesedcasa/bb/commit/8287e9351c9504fce76532320e0f624f070ccfa9))

## [0.10.1](https://github.com/hesedcasa/bb/compare/v0.10.0...v0.10.1) (2026-08-12)


### ♻️ Chores

* upgrade ESLint and fix TypeScript compilation errors ([#109](https://github.com/hesedcasa/bb/issues/109)) ([b806249](https://github.com/hesedcasa/bb/commit/b8062493bd480bf54ee79a3609824258dad8831c))

## [0.10.0](https://github.com/hesedcasa/bb/compare/v0.9.0...v0.10.0) (2026-07-31)


### 🎉 Features

* add query string filter to pr:list command ([#104](https://github.com/hesedcasa/bb/issues/104)) ([0278330](https://github.com/hesedcasa/bb/commit/02783306c34b4c2f2be395aafdc0d0aaaf604f48))

## [0.9.0](https://github.com/hesedcasa/bb/compare/v0.8.4...v0.9.0) (2026-07-31)


### 🎉 Features

* add commit and PR activity/commits commands ([#102](https://github.com/hesedcasa/bb/issues/102)) ([47bc112](https://github.com/hesedcasa/bb/commit/47bc112c50c4978e22706aa7604fbe2dfa08b5fa))

## [0.8.4](https://github.com/hesedcasa/bb/compare/v0.8.3...v0.8.4) (2026-06-26)


### ♻️ Chores

* rename command files to index.ts and add topic descriptions ([#87](https://github.com/hesedcasa/bb/issues/87)) ([f7aca00](https://github.com/hesedcasa/bb/commit/f7aca00273f74f642345c9295c36cf04435f613f))

## [0.8.3](https://github.com/hesedcasa/bb/compare/v0.8.2...v0.8.3) (2026-06-25)


### ♻️ Chores

* introduce BaseCommand to centralize run() return and JSON ([#85](https://github.com/hesedcasa/bb/issues/85)) ([0caeef0](https://github.com/hesedcasa/bb/commit/0caeef0e48be24e0b256c7de372266ce06ee9574))

## [0.8.2](https://github.com/hesedcasa/bb/compare/v0.8.1...v0.8.2) (2026-06-05)


### 🛠️ Fixes

* use /user/workspaces endpoint for listing workspaces ([6ded09d](https://github.com/hesedcasa/bb/commit/6ded09d4bb92c1c0c1b18e710dd257c979cc0b50))

## [0.8.1](https://github.com/hesedcasa/bb/compare/v0.8.0...v0.8.1) (2026-06-05)


### 🛠️ Fixes

* pass explicit configFile to createProfileManager in all commands ([ca79a73](https://github.com/hesedcasa/bb/commit/ca79a733b073ea4851e29ae07d4bd089ba487170))

## [0.8.0](https://github.com/hesedcasa/bb/compare/v0.7.0...v0.8.0) (2026-06-04)


### 🎉 Features

* upgrade @hesed/plugin-lib to 0.9.0 and add explicit configFile to auth commands ([bd7d7a7](https://github.com/hesedcasa/bb/commit/bd7d7a75b49f2811d3a39d4eb773ee0718ecbb50))

## [0.7.0](https://github.com/hesedcasa/bb/compare/v0.6.0...v0.7.0) (2026-06-01)


### 🎉 Features

* add pr comment command for line-level PR comments ([#68](https://github.com/hesedcasa/bb/issues/68)) ([7b48e42](https://github.com/hesedcasa/bb/commit/7b48e420c220947159844a01d91218ab3ca8a7e7))

## [0.6.0](https://github.com/hesedcasa/bb/compare/v0.5.1...v0.6.0) (2026-05-27)


### 🎉 Features

* add auth delete command and upgrade plugin-lib to 0.4.0 ([#64](https://github.com/hesedcasa/bb/issues/64)) ([725176b](https://github.com/hesedcasa/bb/commit/725176b8e112772990af90af9cef0cc342cbb833))


### ♻️ Chores

* migrate auth commands and format to @hesed/plugin-lib ([#62](https://github.com/hesedcasa/bb/issues/62)) ([113ae32](https://github.com/hesedcasa/bb/commit/113ae32db8deb4274999dbc288cf3d620c278417))

## [0.5.1](https://github.com/hesedcasa/bb/compare/v0.5.0...v0.5.1) (2026-05-14)


### 🛠️ Fixes

* use outputJSON instead of writeJSON for config file operations ([#55](https://github.com/hesedcasa/bb/issues/55)) ([26d6b19](https://github.com/hesedcasa/bb/commit/26d6b19f1c220ee4212c4c192bfcb876caa507ec))

## [0.5.0](https://github.com/hesedcasa/bb/compare/v0.4.0...v0.5.0) (2026-05-10)


### 🎉 Features

* add multi-profile auth support ([#50](https://github.com/hesedcasa/bb/issues/50)) ([3cda94e](https://github.com/hesedcasa/bb/commit/3cda94e23acd9ddd0e3d81ccfb085859dd753147))

## [0.4.0](https://github.com/hesedcasa/bb/compare/v0.3.1...v0.4.0) (2026-04-21)


### 🎉 Features

* support Bearer token auth by making email optional ([#36](https://github.com/hesedcasa/bb/issues/36)) ([982b27e](https://github.com/hesedcasa/bb/commit/982b27eea1f02e7becd5eeff4067df0af1d06624))

## [0.3.1](https://github.com/hesedcasa/bb/compare/v0.3.0...v0.3.1) (2026-04-15)


### 🛠️ Fixes

* **docs:** update CLAUDE.md to include HTML coverage report command and enhance project keywords in package.json ([68f4ac3](https://github.com/hesedcasa/bb/commit/68f4ac3e3f344b0a815efd0c4b6ecaa18cf6d5ee))

## [0.3.0](https://github.com/hesedcasa/bb/compare/v0.2.1...v0.3.0) (2026-03-31)


### 🎉 Features

* add pr diff command to retrieve pull request diffs ([#23](https://github.com/hesedcasa/bb/issues/23)) ([7a9b103](https://github.com/hesedcasa/bb/commit/7a9b103fcd2a7a122cd4896accb74d53ec02547d))

## [0.2.1](https://github.com/hesedcasa/bb/compare/v0.2.0...v0.2.1) (2026-03-04)


### 🛠️ Fixes

* remove unused oclif plugin ([a3a4edf](https://github.com/hesedcasa/bb/commit/a3a4edfb02a3e756e778c339e3579586f557bda8))

## [0.2.0](https://github.com/hesedcasa/bb/compare/v0.1.0...v0.2.0) (2026-02-26)


### 🎉 Features

* initial commit ([855f158](https://github.com/hesedcasa/bb/commit/855f158c4e9d836d3f1fa719b2d09fdbac343916))

## Changelog


All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
