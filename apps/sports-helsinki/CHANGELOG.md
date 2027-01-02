# Changelog

## [2.6.3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.6.2...sports-helsinki-v2.6.3) (2027-01-02)


### Dependencies

* Bump sanitize-html from 2.18.1 to 2.18.2 ([028d0ba](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/028d0ba095003689cede494c1bc5b1d34d726a41))
* Bump vite from 8.3.4 to 8.3.7 ([5d64873](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5d648734169bee20cbbd45e54ac9d08f7b6dd38a))

## [2.6.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.6.1...sports-helsinki-v2.6.2) (2026-12-03)


### Bug Fixes

* **components:** Keep filesystem service out of client exports ([60cc6e1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/60cc6e1ab1afcb3dbb12830d90e3029d0200a602))
* Export PostCSS configs as default objects ([6a28a62](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6a28a62c5c502384b148f133746971ea026642f2))
* Keep build working when the CMS is unavailable ([2c68161](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2c68161094f7e81ec54771716fece4ebeac087c6))
* Propagate CMS menu errors and omit missing menus in all apps ([3b030a1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3b030a15475197835a987f38352d8b542def269b))
* Resolve dev server crash after Next.js 16 upgrade ([e2131f5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e2131f5a88d56d7b32872d7e232c1caeddaadbc4))
* Show pages without CMS content when the CMS is unavailable ([3857b41](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3857b41ffc85f0b0c49aab3d763ba8faa08a4b96))
* **styles:** Resolve HDS Sass imports and card CSS ([dbdb2c1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dbdb2c1499b2a07c0d86f42af350f79a48858f1b))


### Dependencies

* Bump next from 16.4.1 to 16.4.6 ([b2431a5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b2431a509f09b34c34756f68f11cf2bba69623d4))
* Update testcafe to version 3.7.8 across multiple packages ([d00fc68](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d00fc68b2c163b0b6400e055a54f89887b4aea82))

## [2.6.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.6.0...sports-helsinki-v2.6.1) (2026-11-26)


### Bug Fixes

* **sports-helsinki:** Avoid 404s on venue query failures ([af57519](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/af575199c1b65b2c9c6823d4ca2a2a5541d00a6a))


### Dependencies

* Bump i18next from 25.3.2 to 26.3.4 ([7aa5a04](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7aa5a04046a87ce0f78f061752a120e7605aa2e4))

## [2.6.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.5.1...sports-helsinki-v2.6.0) (2026-11-04)


### Features

* Dockerfile inject sentry debug ids Refs: RATY-432 ([14ae52b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/14ae52b7848664694845e0de1c294d9beb855b8d))

## [2.5.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.5.0...sports-helsinki-v2.5.1) (2026-11-02)


### Bug Fixes

* Ensure CMS collections are serializable across all apps ([7688bb4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7688bb46a662cd71906692bbf04327c296e81321))
* Resolve Sonar issues without changing behavior ([3731078](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/37310780f733be6d9a9e7b48d28ecdddb9f9dac6))
* Scope listener limit to Sentry tunnel responses ([b8441f6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b8441f6eeaac0606747bba2e970335a1841eeb2e))

## [2.5.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.4.2...sports-helsinki-v2.5.0) (2026-10-28)


### Features

* Nvmrc set to lts, broaden node engine Refs: TH-1485 ([2704285](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/27042856c9d32227d86dca74a8fde1b4250c1c87))


### Dependencies

* Bump deps ([7ac1b30](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7ac1b30bcbc9785b4dc376af5f27c20fe7f6f055))

## [2.4.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.4.1...sports-helsinki-v2.4.2) (2026-10-15)


### Dependencies

* Next 16.4.1 critical patch Refs: RATY-401 ([4a48796](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4a487968a0363f3db18e7fe04195b366937f8203))

## [2.4.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.4.0...sports-helsinki-v2.4.1) (2026-10-14)


### Bug Fixes

* Readiness data use version Refs: RATY-355 ([38a5e43](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/38a5e43fb45ee6ddccbefd8da64a7432bd1601ee))

## [2.4.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.3.1...sports-helsinki-v2.4.0) (2026-09-16)


### Features

* Sports-helsinki components Refs: LIIKUNTA-793 ([c7327a8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c7327a8abd5e71f15c60a865ff3a60e33c61ef8e))
* Sports-helsinki hooks tests Refs: LIIKUNTA-793 ([67c0ac4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/67c0ac4afa8a33d720ab9c5bb3a20ebb612383f4))


### Bug Fixes

* FilterSummary sportsCategories contain skiing Refs: LIIKUNTA-793 ([54b3121](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/54b3121b076553368f0268e46491e49573bb1183))
* UseScrollToSearchResultItem renderHook Refs: LIIKUNTA-793 ([e6502ba](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e6502ba8ff6b73ab889e78f2add482e7f2c82dfa))
* UseSearchTabsWithParams renderHook Refs: LIIKUNTA-793 ([b550155](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b550155348ac21785ee7cb3e951151417d2fbfd2))
* UseSportsRHHCConfig test teardown Refs: LIIKUNTA-793 ([fe35cbb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fe35cbba8333ec9e0f23e13bc6ce8bf180444201))


### Dependencies

* Bump next from 16.2.12 to 16.3.3 ([49c2880](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/49c28806466b6b2ac18a8a4a9932d163a249c048))
* Bump vitest from 4.1.2 to 4.1.11 ([86c3c5c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/86c3c5cd4b882d8830ca3c3935388e66c798b554))
* Vitest/coverage bump Refs: RATY-357 ([727a11f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/727a11f39a9e29a32b9d65d2c1ddb22a786c27d7))

## [2.3.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.3.0...sports-helsinki-v2.3.1) (2026-09-03)


### Bug Fixes

* EventSearch utils prefer global Number Refs: LIIKUNTA-794 ([c06d81a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c06d81a174fb78cafb8d6c44bca9026d2a47d246))
* GetVenueDirections use replaceAll Refs: LIIKUNTA-794 ([9101d50](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9101d5038b3ac6fa2f0e0d246d83d23532784972))
* Prefer new Error() Refs: LIIKUNTA-794 ([1a6fb92](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1a6fb92c47e811e3542b4377e6d563941016f6ff))


### Dependencies

* Bump @faker-js/faker from 9.9.0 to 10.5.0 ([2f8f83a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2f8f83ae45feae0bfc8e653ee31a2ade702fe19e))
* Bump esbuild from 0.28.0 to 0.28.1 ([23d9046](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/23d90460a7bba37a7f5a7ec5945d7a391556eb5b))
* Bump next from 15.5.18 to 15.5.21 ([b593cee](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b593ceef752a5bfd5f5ffc34cbaa6cfe82ec199b))
* Bump sanitize-html from 2.17.0 to 2.17.5 ([bd06414](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bd06414dd761be32ddf680d26f4dccd186043497))
* Bump sanitize-html from 2.17.6 to 2.17.7 ([f1afa10](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f1afa101a870bf2cf9d2596e0dad9dac2bab6a04))

## [2.3.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.2.4...sports-helsinki-v2.3.0) (2026-06-10)


### Features

* **sentry:** Migrate apps to Next instrumentation and v10 config ([baa1bb9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/baa1bb992ab73c179f81bf37651316c8db24c6f1))

## [2.2.4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.2.3...sports-helsinki-v2.2.4) (2026-05-12)


### Dependencies

* Bump next from 15.5.15 to 15.5.18 ([5621f55](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5621f552b672c5ca4fe6216a85ce2da968662bd1))
* Bump postcss from 8.5.8 to 8.5.10 ([33caca3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/33caca3f911711ef75ae3894f245b625d1db5d9b))

## [2.2.3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.2.2...sports-helsinki-v2.2.3) (2026-04-14)


### Dependencies

* Bump next from 15.5.14 to 15.5.15 ([9c7e93b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9c7e93b97a432defc3dc34b637f601b56991caf6))
* **deps:** Update vite to version 8.0.6 across multiple packages ([5948f7c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5948f7c7fa0024db91cd682bfff36a12e5e03242))
* **deps:** Update vitest and related packages to version 4.1.2 ([07c4d96](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/07c4d96b9e6755b556ead72b411be206bf24ea95))
* Replace microbundle with tsup ([541e59f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/541e59f6e66c45cd16f44912e200ea74d87ccf58))

## [2.2.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.2.1...sports-helsinki-v2.2.2) (2026-04-02)


### Dependencies

* Bump @apollo/subgraph from 2.11.2 to 2.13.3 ([6c81133](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6c811335c3465e4023787ffec984364d85315484))
* Bump testcafe to 3.7.4 ([7164f99](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7164f992c703eb06b1b23ffe6731cf2cf864453d))
* **deps:** Bump lodash in /proxies/events-graphql-proxy ([ae00445](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ae00445c886e58158608e0f5a78ee147c3c74fad))
* Remove unused @types/react-helmet ([8d34fcf](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8d34fcfecaf2e5a7544067b949f2c686ea0c74e0))
* Upgrade sass to 1.98.0 ([58f721a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/58f721aef07013dd4931abe5dc91307b133d379d))

## [2.2.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.2.0...sports-helsinki-v2.2.1) (2026-03-26)


### Dependencies

* Bump eslint and plugins Refs: RATY-299 ([dc05e4f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dc05e4fd8211185167ed7296f0979b48d5a5dde3))
* Bump next from 15.5.11 to 15.5.14 ([84bffeb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/84bffebf0808765eecdbfbbf8b825819d393b2b6))

## [2.2.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.1.0...sports-helsinki-v2.2.0) (2026-03-20)


### Features

* Use fullTextLanguage parameter to search events in all UI language ([aa77dda](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/aa77dda68db9890e8482f0638ec9feed44a25fb6))


### Bug Fixes

* Update include parameters in to include registration ([417dfb8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/417dfb8dd36cdd38ffff2312104b2992586ee511))


### Dependencies

* Bump lodash from 4.17.21 to 4.17.23 ([6751a97](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6751a97fc117473c215a8dd842b125218d842ca5))
* Bump webpack from 5.100.1 to 5.104.1 ([0cec9a6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0cec9a6db3d54e2c04a5421a0ba6da439d0505b8))
* Update nextjs deps minor version ([97e79af](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/97e79af52b0db5cb5b448e55531d2439057c53a7))

## [2.1.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.0.3...sports-helsinki-v2.1.0) (2026-01-15)


### Features

* Use organisation scoped HCRC-lib ([8c1affa](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8c1affa7dc99209993ebdf6acea39b1ecf520f1d))


### Bug Fixes

* Upgrade HCRC-lib to fix CMS page table figure styles ([f0a62a7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f0a62a7576e52eb892e2fefccd0f1bc5c140c64c))

## [2.0.3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.0.2...sports-helsinki-v2.0.3) (2025-12-10)


### Bug Fixes

* Remove experimental "x" and "x_" prefixes from fullText & ongoing ([d441832](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d4418322c1935d9c92e72e4e176a611ffaee6e46))

## [2.0.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.0.1...sports-helsinki-v2.0.2) (2025-12-08)


### Bug Fixes

* **security:** Update next.js to 15.5.7 to fix dependabot issues 291–296 ([3bd02ff](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3bd02ff3ec96c3d471d84f17e92dcff8b941cfd4))

## [2.0.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v2.0.0...sports-helsinki-v2.0.1) (2025-12-03)


### Bug Fixes

* **consent:** Cookie consent name should be a static global name ([fabd4d8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fabd4d83fdf7b0d08d96c743005b58840b3f547d))
* **consent:** Load all locales (as extra locales) ([1d6637f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1d6637ffaee2d1cef219aa44f359e4d9c2f8d033))
* **consent:** Provide all locales of app name to cookie consent ([85e0584](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/85e0584fc8a24caab94843d6495a0a62a35c0844))
* Event content description text font size should be larger ([edf18e1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/edf18e11b819190b23337c388109b6354de372cc))
* **testcafe:** Use --disable-features=LocalNetworkAccessChecks ([cb5efe9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cb5efe9ac1e4aec4d44ac6f75d30d8bf9c0d2c0a))
* Venue content description text font size should be larger ([06d4ace](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/06d4ace32e0a609d7988ac70cd7d6d0968796b67))

## [2.0.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.34.1...sports-helsinki-v2.0.0) (2025-12-01)


### ⚠ BREAKING CHANGES

* critical HDS/HCRC upgrade and cookie consent implementation

### Features

* Critical HDS/HCRC upgrade and cookie consent implementation ([560cc53](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/560cc5398e8e4d0a9bf7caac73fc9cb68281d756))
* **sports:** Replace multiselect filters with HDS selects ([62c2d4e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/62c2d4ed37e56be66788698ab838f1bf88bc2089))
* Upgrade nextjs to v15 ([dad7a98](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dad7a988fc590fd3d6ca73879bb8c41b6ffc9a44))


### Bug Fixes

* Add placeholder translations to appName cookie ([560cc53](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/560cc5398e8e4d0a9bf7caac73fc9cb68281d756))
* **consent:** Consent cookie name cannot contain ([9c3fd72](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9c3fd722aba324166bf820c59a9ed6e7a1361955))
* Remove search text input clear button ([48c0c22](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/48c0c222f339454ed253d807a134092233e3b133))
* **sports:** Search select menu should always open downwards ([bb8ae19](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bb8ae19c86c5b6a357856c86d504337b670903c4))

## [1.34.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.34.0...sports-helsinki-v1.34.1) (2025-11-26)


### Bug Fixes

* Export BaseApp Fallback component properly ([3ad40cc](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3ad40cc5f63edd170695b94f9530f993b60e3eff))
* Import global CSS only in App component ([054d3ac](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/054d3ac14586dbd74d5eb8ae1cb91be1e5a04420))
* **sports:** Move ontology words last in venue hero ([879b21a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/879b21ae2d3ef532482c56cdc92dda26dae3ddd1))
* **sports:** Show all events of place / location ([ea4e25b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ea4e25b19fb5f625c31a196a64c5f4959299b694))
* Venue content line breaks (by using pre-line for white-space) ([e1dd2a8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e1dd2a8e6167f1d133e01b054a8902558e3b006d))

## [1.34.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.33.1...sports-helsinki-v1.34.0) (2025-11-19)


### Features

* Show Culture and Leisure Division's venues first in relevance sort ([5978116](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5978116393bbcdc7bf66feb72b3411dfd7ae6c5d))

## [1.33.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.33.0...sports-helsinki-v1.33.1) (2025-11-19)


### Bug Fixes

* **deps:** Update next to latest minor → fix many dependabot issues ([8a0784a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8a0784ae49ffc0d1f8268d4c185e3418c033104a))
* **deps:** Upgrade *vite* to latest minor→fix depbot issues 273–280 ([2f990ec](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2f990ecf5609251c0189cde5e60e24b8c2385257))
* Dynamic imports should not be done inside components ([1c7e72b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1c7e72bd3eb1a38658548fb8a3232861e5aeddab))

## [1.33.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.32.1...sports-helsinki-v1.33.0) (2025-11-06)

### Features

- Add "relevance" to event and course search ordering options ([2bdf47a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2bdf47a03f40341b6ae20077489d9a1ed8c1b108))
- Show all -link in "upcoming" carousel of venue's upcoming events ([cfa24a1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cfa24a1cd3417b6d8fcd78580bfaa36d611acf58))
- Show in-app back arrow when referrer is not external origin ([b4e067b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b4e067b2c04c905febc18f2ab02ba99d4c9837f3))
- **sports:** Hide landing page shortcuts on small screen ([855c41a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/855c41a1ff2a7e3e25f11aaa20169bf35c4dd72b))
- **sports:** Landing page fetches title and description from CMS ([c6882a6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c6882a6df3ab1462734d5536f10abf3175504402))
- **sports:** Search page fetches page heading and descriptions from CMS ([2b40cb7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2b40cb7999973f0749b55aca25a319cfa33a736d))
- Switch page content order when using small screen ([dba08f8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dba08f8f5a51dce78df64ecf3a422214300890fa))
- Switch venue details content order when using small screen ([da9658b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/da9658bdce94f8aecd3b1aec410bc7eb25ba12de))

### Bug Fixes

- **apps,components:** Registration field changes ([1fe885c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1fe885c9f90c14975364e2fdc22582df2e022f66))
- Remove link arrow label / enrolment status from carousel cards ([6674b24](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6674b24768eb21d94a32e25b8cc2179201260291))
- Remove remainingAttendeeCapacity field from event details root ([fc63bb8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fc63bb8207632c4aba0c2da57172ec81c7656e9a))

## [1.32.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.32.0...sports-helsinki-v1.32.1) (2025-10-22)

### Bug Fixes

- **csp:** askem uses multiple src-endpoints ([5cb365a74](https://github.com/City-of-Helsinki/events-helsinki-monorepo/pull/883/commits/5cb365a74cc87077aefb0525f37cac30904cb644))

## [1.32.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.31.0...sports-helsinki-v1.32.0) (2025-10-22)

### Features

- **apps:** Respond with not found when event is closed or cancelled ([db5df39](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/db5df39aaec70e3496401e0ea908da343a93575d))
- **tests:** Enable readable apollo client errors in sports-helsinki ([cd64cca](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cd64cca6142408bb536c3fae4e69b7cbb72377c4))
- Upgrade HCRC-lib for latest accessibility fixes and features ([01899a7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/01899a7aeb99ef59e9fd6290d478f973af768888))
- Upgrade to node v22 ([2727d73](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2727d730e49d50ea33abfe15bb21dadbf21683f9))

### Bug Fixes

- Fix VenueHighlights keys → reduce warnings from VenueContent tests ([ded0575](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ded0575a2036bc23089660eb01403e3b89faafb0))
- Remove remainingAttendeeCapacity field from event details root ([fc63bb8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fc63bb8207632c4aba0c2da57172ec81c7656e9a))
- **search:** Improve polite message for screen readers on search ([c5a1c31](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c5a1c3174553f8857f6cce61525877051d90529d))
- **tests:** Cleanup sports AppConfig tests & their output ([c690955](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c6909554e75632abf48e71a29384f6fe1cb24a99))
- **tests:** Fix last of the mocks matching in sports, hide HDS 3 warning ([966960a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/966960a7f3656127a254c4223579d4d9ef7a3e44))
- **tests:** Fix mocks in SimilarVenuesSection.test.tsx ([8d15d2e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8d15d2e3c2a6f94095339aab2042ee7d3057ec75))
- **tests:** Hide sourcemap missing warnings in sports-helsinki tests ([5726135](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/57261353f52925c1e14c05d49a486366546cd7cd))
- **tests:** Remove long unnecessary process.env logging from sports ([4a76496](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4a76496119412a5d6d474deac11603b83fc5ba95))
- **tests:** Simplify & fix EventPageContainer test to work also alone ([15e9b9a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/15e9b9ad808d09a44fe566f17a2ae4e7555e1721))
- **tests:** Use unique IDs in EventPageContainer tests → less output ([2c1a02d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2c1a02d64fac4c6e4580e3573ee45e0051da9bf3))

## [1.31.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.30.0...sports-helsinki-v1.31.0) (2025-10-02)

### Features

- **apps,search:** Add accessibility proeprties to filter summary ([d987375](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d9873752e77452988a4ef80d37dc82e61d7ec9f2))
- **search:** Replace autosuggest field with simpler text search field ([b5cb2a8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b5cb2a8268b97adf0d5c96144a26b6d82389074a))

### Bug Fixes

- **search:** Add form element to landing page search ([4aa7279](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4aa727934a3ae377676c8361dcffb9dceba2b467))

## [1.30.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.29.1...sports-helsinki-v1.30.0) (2025-09-26)

### Features

- Change page size from 10→25 for all normal searches & CMS listings ([44a0816](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/44a08167a57ed8e55fb47b53bdf80db220206baa))
- Remove hobby type completely from codebase & clarify similar use ([9108175](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9108175e791380db4e2b2ee44c80a8df5a122a35))

## [1.29.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.29.0...sports-helsinki-v1.29.1) (2025-09-18)

### Bug Fixes

- **apps:** Use legacyBehavior for next-links used by RCHC-lib ([cbee0ae](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cbee0ae14eaf31218024f7618e9d92b0ee517933))
- **search:** Filter event search with division ([180e755](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/180e755dd9f03a5850733366bfc51998f506770b))
- **vitest:** Replace use of deprecated cache.dir with cacheDir ([46ca437](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/46ca43709feefdf16334c32952dc62123598e95c))

## [1.29.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.28.1...sports-helsinki-v1.29.0) (2025-08-14)

### Features

- **apps:** Serve front page hero image with img-tag and photographer ([9db49fd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9db49fd884bbee881ba5ae8848dc0d62b300e058))
- Async common revalidate view and api ([c30fc86](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c30fc86479e400e3ca35dd7ed179f0e312ec2c69))
- Revalidate API for courses, events and venues ([0594d34](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0594d343067f2f35af2c9d23cc2f0c001538a05f))
- **sports:** Use experimental xFullText search parameter ([c6c0044](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c6c0044b1c0ff92312c86e18504f30abb0c58d26))

### Bug Fixes

- **apps:** Webmanifest and favicons ([9112cf4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9112cf48428f405f1c9a28ca71d95c0d32bb3d38))
- **sports:** Errenous import statement to useCombinedSearchContext ([0cd49c0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0cd49c0e8fcb13f520dd23d664be18743a0df8bb))
- Type of apollo clients' error handler ([cfe4265](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cfe4265842d127248e81bef06261dcba23624479))

## [1.28.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.28.0...sports-helsinki-v1.28.1) (2025-06-12)

### Bug Fixes

- Hero image quality ([1f2bf45](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1f2bf450e15f8ac3648cbd206cd91f42057a7277))

## [1.28.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.27.1...sports-helsinki-v1.28.0) (2025-03-05)

### Features

- Add new campaign redirect routes to events & sports apps ([44d6f69](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/44d6f691cb8cf8713aed321a7a47cc33d9e72040))

### Bug Fixes

- Hcrc v1 major release ([4ae3659](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4ae3659c756c5bc4fc2ad2babdc64b4035ac5523))
- Hds 3.11 upgrade ([3f9c7a1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3f9c7a1385a2ec7a3acdb0fcfb38d037da2aedfa))
- Hero image size ([c6dde04](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c6dde0438a861b5052ee866102fdd03ce099cbd5))
- Landing page meta ([cf56952](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cf569525c57ecea4c3924971a0e203616fb9d17b))

## [1.27.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.27.0...sports-helsinki-v1.27.1) (2024-10-15)

### Bug Fixes

- Card height and load more button ([#744](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/744)) ([8e3d077](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8e3d077c01813989ba1fbc6cad3d8e3ee0c6e597))
- Cards fix ([#747](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/747)) ([71e08c0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/71e08c02d20384c1aa8fb3283cc4b326414abeec))
- Askem loading fix with consent on all pages

## [1.27.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.26.0...sports-helsinki-v1.27.0) (2024-09-20)

### Features

- Redirect /vertaisohjatut ([558b17e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/558b17e3c763562c5bc402d55acaabf16d3138ad))

### Bug Fixes

- Type issue in queryRedirects ([5e0c30c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5e0c30cbcf92404205fd87a77244ef5b62325523))

## [1.26.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.25.0...sports-helsinki-v1.26.0) (2024-09-16)

### Features

- **sports:** Add dynamic CMS configured redirect using middleware ([6170274](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/617027468b0ba9fa1fef08b0ae908867afbf8e8c))

### Bug Fixes

- Remove division related bad and dead code ([e99cf6b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e99cf6b4370bd16e9e0c38e0e066c44c7f217ca4))
- Ssr for head tags in articles ([#737](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/737)) ([7559f4c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7559f4c876f9abd2a484b769c0cc2b270d5ff018))

## [1.25.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.24.0...sports-helsinki-v1.25.0) (2024-09-05)

### Features

- Social media feed ([#727](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/727)) ([257ebe6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/257ebe657664e217de18abac30d313af0fc732ba))
- Use new CMS urls, also in RHHC, update subgraphs & supergraph ([078b147](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/078b147399d7139905c638d5feb50c253f5bb5a2))

### Bug Fixes

- Preview feature improvements ([#729](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/729)) ([4807af1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4807af1fadf0b24c2e6d647188b535a09d3ebf28))
- Sanitizing social feed script ([#728](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/728)) ([9a2930c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9a2930c14d0bd1d81d9992b8685bae397ce618e6))
- Similar events should not be shown if keywords list is empty ([#731](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/731)) ([1f02217](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1f02217cc32b9fe43970c0039a9fc4790ceb4696))

## [1.24.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.23.1...sports-helsinki-v1.24.0) (2024-07-10)

### Features

- Image and image gallery module ([#715](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/715)) ([754b427](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/754b4279b3b1c055682a9507895955cd84f88684))
- Update to HDS 3.9 ([#717](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/717)) ([c029841](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c0298414f4d33d38f55fc453ae0b3c3a69ae5e0d))

### Bug Fixes

- Card content height ([#718](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/718)) ([2514ef4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2514ef4d96dcb5c573dd46ab988a5eaf02f470ae))
- Card link hover and let right position switch ([#710](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/710)) ([7df5ab4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7df5ab43a2e758666066707d8540f6cb7acc6c8f))
- Delimited card prop ([#704](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/704)) ([5c4f823](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5c4f8235019a8c930bc061b453fa6955216fb73a))
- Link default bg color ([#712](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/712)) ([832df94](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/832df94df0cd1650695343c26e12d31fe8380176))

## [1.23.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.23.0...sports-helsinki-v1.23.1) (2024-06-11)

### Bug Fixes

- Add new redirect for ulkokuntosaliohjaukset ([5d22ff1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5d22ff1e9402ba388c88c57aa6f247835e2db0e1))
- Carousels heading h1 to h2 ([#699](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/699)) ([f756331](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f756331d0715869d00dcc11d9937b596f613d062))

## [1.23.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.22.1...sports-helsinki-v1.23.0) (2024-05-23)

### Features

- Show neighborhood, not district in Linked Events location info ([95add25](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/95add250ed5676950c993bca78d39c828d4302c4))

### Bug Fixes

- Archive page title improvements ([#692](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/692)) ([766b0c4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/766b0c4fe26abe0a26d279e5ab4dc185215e5d2e))
- Missing translations and load more logic ([#689](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/689)) ([4544096](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/454409609b13ca27bd32bd27303c92f2cb9b74e6))
- Upcoming event types ([#697](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/697)) ([9c36849](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9c3684984e4b3f0ac674d76d5d96e35ddd2331a1))

## [1.22.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.22.0...sports-helsinki-v1.22.1) (2024-05-13)

### Bug Fixes

- Image tag ([#687](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/687)) ([308b305](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/308b305f7a048265c702d1371470c44d86ff29ca))
- Ssr rendering and meta tags ([#683](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/683)) ([f427e1c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f427e1cca8f1fef07997e7bdca9f65195cf0625d))
- Temporary possible fix to ssr issues ([#686](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/686)) ([bbe5c6b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bbe5c6b072ab11062c64d3866f290ffd90990c4c))

## [1.22.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.21.2...sports-helsinki-v1.22.0) (2024-04-25)

### Features

- Pages preview mode support ([#673](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/673)) ([0829161](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0829161a2ec76742730266568b3d706cc6fab2a3))

### Bug Fixes

- Breadcrumbs locale ([#675](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/675)) ([9bf5b1d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9bf5b1d3c149dd2bb86b67a01f039605a09eebaf))

## [1.21.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.21.1...sports-helsinki-v1.21.2) (2024-04-12)

### Bug Fixes

- Upgrade to HDS v3.7 & RHHC v1.0.0-alpha272, remove menu workaround ([67b2bc1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/67b2bc1fea2fef884a7e5515dc1c461eccb0b26c))

## [1.21.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.21.0...sports-helsinki-v1.21.1) (2024-04-11)

### Bug Fixes

- Carousel image sizes ([#666](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/666)) ([e3bea21](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e3bea21c210ff1f6c6413b1151ae8a4b56ad973a))
- Header css fixes ([#662](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/662)) ([3644ce4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3644ce4e2681736e574b42e223bbe5917a398270))

## [1.21.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.20.0...sports-helsinki-v1.21.0) (2024-03-14)

### Features

- Cms pages (dynamic page and article) uses the breadcrumbs from cms ([c250564](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c250564a8e955ab292e26e69da3c323967f0deac))

### Bug Fixes

- Docker image diff command usage ([f064d95](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f064d95f5a9529a1454be0674cd3963da875419d))
- Remove page margin using !important in all globals.scss files ([76e978a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/76e978ad65fe744239224ce70bad16d21d7c6f28))
- Remove useless page margin ([5d9a291](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5d9a2911c1f5df29b7568b47d59801dfee200c1a))
- Strong fix html pages cms ([#654](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/654)) ([4d569d6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4d569d6caf4de14d77a3ff17c43a8c79410d118f))

## [1.20.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.19.0...sports-helsinki-v1.20.0) (2024-02-15)

### Features

- Add resilient translation, use it for appName, works on error page ([1c56ccc](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1c56ccc6010ca818a9042d7b764caa6a2bac9d73))
- Use critical-hds-styles from shared assets ([06de3ca](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/06de3ca081fa3eca4d4ff209fff549cf5f380d40))

### Bug Fixes

- Internal links handling when the link changes the locale ([4c5bc1e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4c5bc1e9870bc3e0a5a4f575af0e2fc34232eea7))
- Spacing in contact details ([#636](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/636)) ([2d2e876](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2d2e876fcc2572bc5facf566cdffefa62804cf3e))
- Upgrade the hds-react and RHHC-lib to fix issue in HDS ([61ef917](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/61ef917db99c7c2edd460933b71b7777b7a94ff8))

## [1.19.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.18.0...sports-helsinki-v1.19.0) (2024-01-18)

### Features

- Import all HDS styles as a link instead of styles block collecting ([b5ed7a3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b5ed7a370b7430b68b4f5f2d8080c1322b7142cd))
- Remove the closed events from the search list ([31d0775](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/31d0775ca0c0800e14748bd3d58c26ed92d7a5ad))
- **script:** Create critical-hds-styles for all apps and components package ([b30dfc1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b30dfc19dc1799c4b72b92d11add4a25e1139dae))

### Bug Fixes

- Add critical-hds-styles to a new file imported in global styles ([d941826](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d9418260ffa583cfa2a46d1bfb503eef86b0e547))
- Article page layout ui tweaks ([#622](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/622)) ([3606b74](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3606b743f67282410fec921a101c4d23762cc4d9))
- Remove needless nprogress plugin ([5b4a817](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5b4a817b2b3c3239e299ef8c2c71e30ea10ff414))
- **sports:** Map search page prop passing ([dc96a59](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dc96a592e50d9cb0c117a0710ced4163a01e1bec))
- Theme property for the search tabs ([ad15653](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ad15653db2d5a29d5745f820cc6a58fc535ed0ff))

## [1.18.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.17.0...sports-helsinki-v1.18.0) (2024-01-12)

### Features

- Add phone & email links with icons to event & venue detail page ([f6b2e0f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f6b2e0f6cdc3158ff43f0b9c37da80e0d48eeb79))
- Article search with query params ([#605](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/605)) ([a337aa7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a337aa704b52c7265236ec16d9742d7fa3b9e449))
- Use a new menuIdentifiersOnly only with menu query ([45ab5a9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/45ab5a9cc87ef27358f149b0c999199a04d7cccd))

### Bug Fixes

- Articles routing fix ([#608](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/608)) ([ffa772c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ffa772c1278bb5df626387545a685537913296c7))
- Hero ui tweaks ([#531](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/531)) ([af11c1b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/af11c1bf2dacf1c9d4e2444db26f410123de021e))
- Remove frontpage hero content box ([#553](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/553)) ([ffa0e25](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ffa0e2515cc9791d209d63bb232179f3f61f0a9d))
- Remove home-translations from the common list for optimization ([e30db3a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e30db3ae5a9a97eae0b6117eb61a010eaf74c1f9))
- **types:** Remove "as unknown as" type unsafe casts ([8ba50bc](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8ba50bcb212ae9e84d7fc603f0e201ff4f1f8d95))
- Update perhehulinat campaing redirect ([#612](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/612)) ([348c0db](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/348c0dbaa6163785a75805b37d63c7060d3b2b1f))

## [1.17.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.16.0...sports-helsinki-v1.17.0) (2024-01-04)

### Features

- **apps:** Configure sentry in use ([d909ae9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d909ae96344378039e657da324bc65f2adbece0b))
- **router:** Upgrade the Apollo router docker image ([7a0bb67](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7a0bb6708193ab27606c56f3e1d061a4fff1262e))
- **sports:** Clickable tags in event or course details page triggers search on click ([48753e0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/48753e0d1f774bafa3b4194880041a0e377391dd))
- **sports:** Clickable tags in venue details page triggers search on click ([ef2a682](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ef2a682de59ab0a3c7626cbfe799c06a504760a3))

### Bug Fixes

- Application name on cookie-consent page ([1b92820](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1b92820f68f0e40d1434bf5096394d8e8ebcee58))
- Archive search page search button styles ([#582](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/582)) ([ea41860](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ea418604ba029cb33d1a9a4541da1376bea4cc18))
- Hcrc apollo tests improvements ([#578](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/578)) ([ee3804a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ee3804aa9a6c1a8970392f48b4ec109723854899))
- Keep search type param when removing filter ([#583](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/583)) ([c7b7b1c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c7b7b1cdf97268b608f530626933a74f35dc5988))
- Order of the show on map on mobile ([#584](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/584)) ([b09a525](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b09a5251eb9a8252ad6fed8aa85792c81a7475e9))
- Upgrade the HCRC-lib to fix unique tag ids ([506537b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/506537b54019ba64fafdabca47b64a59c22231b3))

## [1.16.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.15.0...sports-helsinki-v1.16.0) (2023-12-13)

### Features

- **sports:** Add reservable filter to the search ([c147066](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c1470668b90cd0697ae348704a68fc006b6df4ba))
- **sports:** Add reservable-field to the combined search ([decfe22](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/decfe22b844e7ba6431f3d4690a2a9f0742b0718))

### Bug Fixes

- Artciles search hide load more ([#570](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/570)) ([ff7dc02](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ff7dc024d31f41d4490b1bb17d9074c0a9da6f0d))
- Blue icon colors to black ios ([#573](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/573)) ([497a95b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/497a95bdf104b4b424e8c05f097889639ec01b6f))
- Card height improvement and koros 1px ([#568](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/568)) ([00f0d57](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/00f0d575a683595988510c6ebfbb094480ff550c))
- Card module delimited alignment ([#566](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/566)) ([cecb260](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cecb2605c3746e360379d16d01600bc6a0d54ac3))
- Card module image size ([#562](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/562)) ([0ed29b8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0ed29b8e7c3eaf32c51d6ea289aa63cfdae031dc))

## [1.15.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.14.0...sports-helsinki-v1.15.0) (2023-11-24)

### Features

- Add support for hierarchical menus & universal bar menu in header ([318d409](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/318d409aacf0bbe41f516eae034f31c336202e49))

## [1.14.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.13.1...sports-helsinki-v1.14.0) (2023-11-14)

### Features

- Helsinki owned icon to carousel cards ([#540](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/540)) ([fd35ed1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fd35ed10690f8ad12a35c2deb00abf38b7182a56))
- Upgrade to HDS v3.1.0 and HCRC that uses HDS v3.1.0 & update tests ([062939a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/062939aff18b66f85e5a5933d31221e973ec8d00))

### Bug Fixes

- Article hero duplicate koros fix ([#549](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/549)) ([3077a1f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3077a1fcb723412b97a6921598a5ac4b19edb696))
- Default search tab should not push-navigate but replace the route ([d351642](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d351642c41c1ad856531fca15f3ecc356233d3ce))
- Landing page hero refactoring ([#539](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/539)) ([5065889](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/50658899cd2d7c5aa792199c8a555d97763d827d))

## [1.13.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.13.0...sports-helsinki-v1.13.1) (2023-11-13)

### Bug Fixes

- Backward compatibility urls ([791a511](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/791a511d3ab5579b24a59bb9e7566cdad9006a6a))

## [1.13.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.12.0...sports-helsinki-v1.13.0) (2023-11-09)

### Features

- **search:** Add accessibility dropdown ([df34a5d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/df34a5dc8d1565b8d6e0c90db875029af938a853))
- **search:** Add accessibility profile as an option to venue search params ([ecab033](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ecab0332728347649dc67dde6dd4c1e89ce5e3ac))
- **search:** Add order venues by accessibility -option when filtering with accessibility ([1b9f1a6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1b9f1a6990fafc3d0d0a359e46f4206402285735))
- **search:** Sync the venue search ordering with the accessibility profile ([6cadcf5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6cadcf57c91a4a142dd8fbbd9c431269d4b1648f))
- **search:** VenueOrderBy can be changed after accessibilityProfile selection ([4299703](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4299703230363a7c3c739497d21918db1d5b5dc2))
- **sports:** Add target group filter feature flag, disable by default ([6de478a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6de478afdd2937fd6016e2ef5fc01d2f375abb32))
- **sports:** Filter venues by target groups' ontology tree IDs ([2efb1ac](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2efb1acebe081ac7a26acc66f079bc16cb3be82b))
- **sports:** Show accessibility profile's shortcoming count in results ([da8addd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/da8addd4a9a542369beecc18f25150ade69fdf4a))

### Bug Fixes

- Dropdown border mobile ([#533](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/533)) ([e36cbbc](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e36cbbc542bab2b65f5d00bc1720c64e2c028faa))
- **geolocation:** Fix geolocation error notification, refactor code ([f62b967](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f62b967b77c55c0f328c58a604290e7c6179f336))
- Hero ui tweaks ([#527](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/527)) ([2d3d78b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2d3d78b44543626560268fc8db5872287c0be3eb))
- Order target groups in dropdown similarly as in target groups' page ([299056a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/299056a1fbdb77057968cf72af2005765ecfbb2c))
- Rename "q" argument to "text" argument in unified & venue search ([caa4a8d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/caa4a8d3521a095d391195134e9547f77f69cfad))
- Rename orderedByAccessibilityShortcoming to accessibilityShortcomingFor ([c43298c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c43298c1bd19c71917b3b7a439e32bf34fec6cf5))
- Show image with title not defined ([#522](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/522)) ([1951ce5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1951ce508589daead728f5ee533a21f605300f83))
- **tests:** Fix SearchSelect test testing array value/defaultValue ([25e7cd4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/25e7cd44a2246691bd935f6c7342c4bc429ce3e2))
- Update unified search query arguments ([1db6474](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1db64744317d3c4536c485b6dc301882072b9d19))

## [1.12.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.11.0...sports-helsinki-v1.12.0) (2023-10-12)

### Features

- **cookies:** Set cookie domain to hostname i.e. &lt;application&gt;.hel.fi ([9b33cf7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9b33cf7015b82b440d1a053c7fbd1c60c5a44bc0))
- **sports:** Update events/hobby search related target group keywords ([8f96def](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8f96def49d21628e03db26b812ca3726e51123f7))

### Bug Fixes

- Articles and search page meta ([#502](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/502)) ([dc336ab](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dc336ab7ef0dfe295ed30e4b71f1d9c2342d13a4))
- Fix HDS table paddings by using HCRC v1.0.0-alpha218 ([3075d76](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3075d761f713a16a65fc18d9f34ee80f5447be9f))
- Fix table styles by using HCRC v1.0.0-alpha217 ([d70a885](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d70a8851f1b659082000ff315b0227ac72fad266))
- Keep Helsinki city owned icon on same row as the preceding text ([930b052](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/930b0528a998ed78262511d9f9d1d5867c63e040))
- Page meta articles and dates fix ([#512](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/512)) ([804681f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/804681ffacd9e675726ef1a76c8810fc6359d99c))

## [1.11.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.10.0...sports-helsinki-v1.11.0) (2023-09-27)

### Features

- **sports:** Hide empty service owner info section in venue detail page ([873f8c2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/873f8c2e99cc23ecc64009391e40742fbfb9c063))
- **sports:** Show highlights in venue detail page above the description ([ac2a3de](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ac2a3dea56a915e4277424f2dfb0c3da26a79087))

### Bug Fixes

- Card delimited url redirect ([#485](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/485)) ([337473f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/337473f0220f5070136a2e79d52cb625f070461a))
- Content modules fixes hcrc ([#481](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/481)) ([7f43ee7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7f43ee7a7f92debcf58c9a08c402750f83d44157))

## [1.10.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.9.0...sports-helsinki-v1.10.0) (2023-09-18)

### Features

- Add Helsinki city icon to search cards & detail page ([9b3608c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9b3608c78632b030de6910dafc559b5449317ebe))
- Cookie consent texts and button to map views when consent not given ([dad13c7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dad13c7e15d203ccfc132f0fa441b39718cd0112))
- Hcrc content modules and show all link for layout pages ([#463](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/463)) ([c11c0e2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c11c0e275c510598d6999a8aaa6ccce13d0e8568))
- **venue-proxy:** Add department data, enable Hauki support, refactor ([fe75b73](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fe75b739747ca2ff87307a6301c3089f62b9f895))

### Bug Fixes

- Focus outline on links of the CMS content ([64202ee](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/64202ee6a822a76c8a364cb152fedaa0dbb74719))
- Hcrc css issues ([#475](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/475)) ([6f54071](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6f54071e7cc9d6814a39a7bd7d0afb13ad9011a1))
- Id-param handling in SSG-generation-process ([5401738](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5401738542be86baffe6f88aea42814fd35042ab))
- Outline color of the collapse search form button in the venue map ([89059eb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/89059ebf3a210bbbb2a8469284a48c51b0d54235))
- **sports:** Fix clearing filter summary i.e. filters under search bar ([da55e35](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/da55e35cebca2d81cd989dae7fb7b7690c9b09ef))
- State handling of the errors reducer when no changes should occur ([12bfa6f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/12bfa6f12aa9dab2d86b4738236de1a2e2c4975a))

## [1.9.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.8.0...sports-helsinki-v1.9.0) (2023-09-08)

### Features

- Configure the apollo federation context headers in app config ([c254d01](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c254d01f29e23d92f3c639ec0688bf7e6fe2165f))

### Bug Fixes

- **sports:** Fix removing publisher filter from FilterSummary ([15f561c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/15f561c43d9951f621bc245698095bb0d11173b8))

## [1.8.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.7.1...sports-helsinki-v1.8.0) (2023-08-31)

### Features

- **askem:** Enable Askem in staging & production, fix typos in READMEs ([10fdb92](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/10fdb92599d0be485dcb8586ae26f761a8e3b125))

## [1.7.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.7.0...sports-helsinki-v1.7.1) (2023-08-30)

### Bug Fixes

- Similar venues for an empty result from the venues proxy ([d081188](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d0811884b985837d9f53c1db456ab15ac482d250))
- **sports:** Fix CombinedSearchFormAdapter's clean function ([d7853c1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d7853c105650fe832057b162c9f3e771e101766e))

## [1.7.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.6.0...sports-helsinki-v1.7.0) (2023-08-24)

### Features

- Add target group filter to venue, event and hobby searches ([c6d6242](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c6d6242d6668d65ae85818c95adc1ff7937ddfaa))
- **error:** Show the Apollo errors in a generic notification window ([9344c29](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9344c292c54d91422bcc5408dff4a6c4e72099de))
- Other hour object to venue info ([#380](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/380)) ([f310324](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f3103248a19615529072d046c1d0ab5cca4aef85))
- **search:** Combined search adapters ([261e31b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/261e31bb2caceff836544561ce379d83afe7cc81))
- **search:** Combined search providers ([e25ef92](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e25ef9226ebc9807fc7b7ab022682e6fb7bc4994))
- **search:** Search specific variables ([09aba42](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/09aba420e540a48a6df6fb56aefc1262fbea8058))
- **search:** Support all the (old) variables ([49ea33f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/49ea33f83c07e1ef24299404b838f0fbe3f159b4))
- **search:** Support place and organisation filters ([f489912](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f4899124fd9373a2a0bc2e67c92b389f81033725))
- **sports:** Add "Helsinki only" filter to venue/event/hobby search ([7b6e7f9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7b6e7f9cffeb02866cfc6707dc2f374f2450c125))

### Bug Fixes

- Article hero image info fix ([#399](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/399)) ([1a28fed](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1a28fed7da427aedab545ecd4de5371c908b213a))
- Back navigation from details page navigates to locale-home ([71b372c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/71b372cc9925a8b8f3772f4d40510ddfbff6a993))
- Error boundary usage after update ([61c2698](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/61c269895366cc0652bb9c8f97375b234fb93d42))
- **error:** 500 page translations and build issue in Hobbies app ([684d102](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/684d1024b7e3174e7c5b44709d121c804681bf19))
- Event keywords import ([c66e03c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c66e03c68cea262a369e31e84cf25cec12f01eae))
- External link icon size with multiple lines ([#388](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/388)) ([f8f8726](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f8f872638f2aa8952a29cb820a716252f91bc2c0))
- Hero and article tags ([#396](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/396)) ([ee6f641](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ee6f641a45336ed862c6c725396bf637d9724dd2))
- Large cards stylings ([#401](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/401)) ([3ec9a41](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3ec9a4153233f2dd849cfc32011012c176c7ca8c))
- **locale:** I18n routes rewrites ([b1eac17](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b1eac1753a9323850addb6ef9fa052002cde3400))
- Make venue search card tags visible in mobile ([#395](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/395)) ([ae95dec](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ae95decf1eb136bfa726669f1531a389ec550b1a))
- New hcrc typings ([#402](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/402)) ([82a7e4c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/82a7e4c5dc322e2e35c8e73dab468c46e2787d5a))
- Opening hours object data ([#424](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/424)) ([7499b11](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7499b11d3da2834a1e91de5f18696edaf1af2c9d))
- Release for readiness LIIKUNTA-475 ([#389](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/389)) ([4e8a5d2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4e8a5d24d891040b7a5933323e3e4780e6097bed))
- **search:** A missing type in the events search page ([b81a615](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b81a6152e45d1f9e7ea6f4e0bcbe70dc025f9fc5))
- **search:** Add code analysis improvments ([7236097](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7236097380708ca35acbf39fcca8667140139c8c))
- **search:** Combined search provider for map view ([ddaa954](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ddaa95479f0f2fb1cc022fa85b2dfe37e8fde7f6))
- **search:** Default sport category usage ([7f21d55](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7f21d55dd6be347a47382dfd1166e2728321b5b6))
- **search:** Event search variables ([0eb9288](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0eb92880d0919ee0a0bdf2bb4858e7b94e3ce186))
- **search:** Map query should use the context search variables ([12332cd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/12332cd5be5da2bd1aa95de85d4cd5f8230444c7))
- **search:** Remove undefined keys from getQueryVariables ([c369a4f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c369a4f1d8572078a4d99d674584266273e07841))
- **search:** Reset form values ([dbd65f2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dbd65f28d64362d3e621deef15fc21a1f0c483dc))
- **search:** Sort by location and event search sorting ([3adade3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3adade30f9c48837b1635cc5e7ca0a7358017f07))
- **search:** Sport locations filter ([024e8ee](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/024e8eecf0daed656bb573709ed8116fd35abea7))
- **search:** The organisation search param should be undefinable ([32ebab5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/32ebab5d13bfe3064c6e4c4b48382441ef34a774))
- **search:** The venue query ([7c30539](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7c30539086b74d396804c2b26a9861c316c2b198))
- **search:** UseLazyVenueSearchForTabCount still used the old variables ([0163dfa](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0163dfaeb03ba7ba051a6e6b21ab5475642c154e))
- **search:** Variables in UnifiedSearchListQuery should be overridable ([659fadf](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/659fadfea246958c826947b77ed379073bec2b49))
- Super event lazy loading when the super event was deleted ([fbd3769](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fbd37693ecf3697e1454f8d997c589e423e6eb1f))
- Venue hero right margin ([#393](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/393)) ([cbb92be](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cbb92bef9b03d38eab998e2800859b4771325677))
- Venue page metadata ([#374](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/374)) ([77c5c83](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/77c5c838ece7fc521218a406a054ea5f2562ccda))
- Venue page style fixes ([#400](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/400)) ([dafe5a0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/dafe5a048a0a52c3f9a03ceb0173ab13319bdf5d))
- Wrong hcrc version missing styles ([#408](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/408)) ([6d47003](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6d4700302f32d474576dc7d1d3a9bbf0c4f7c6ab))

## [1.6.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.5.1...sports-helsinki-v1.6.0) (2023-07-06)

### Features

- React and share (Askem) component ([#361](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/361)) ([ed076be](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ed076bedf908c4f9c59358f1ae1da2952ee70049))

### Bug Fixes

- Improve logic of buy button in hero ([#365](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/365)) ([788545a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/788545a0c1c6614aa3e489544b86ec1cc823e1b4))
- New implementation hero buttons ([#369](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/369)) ([c5d9ae3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c5d9ae343b76e7d7746cdeb45e21a302420705dc))
- Page styles and sidebar links ([#371](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/371)) ([4a64fa4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4a64fa4d1e30d76ce4553d9452d770522a8896a1))
- Pipeline build and runtime parameters ([#370](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/370)) ([df3db91](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/df3db919dcefd2a9a4f2e90b183d70205d2055e1))
- Unittests mock federation router url ([#375](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/375)) ([eef3be1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/eef3be1aa07f21db1159a420f4c9b212e5831122))

## [1.5.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.5.0...sports-helsinki-v1.5.1) (2023-06-12)

### Bug Fixes

- Added missing translation namespaces ([#356](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/356)) ([69d8939](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/69d8939881d1801011ca1833c7d76449d34d5047))
- Articles load more button cache issues ([#360](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/360)) ([bb7bbd0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bb7bbd03dd936c013d460266f304abf9c41c5e3d))

## [1.5.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.4.0...sports-helsinki-v1.5.0) (2023-06-02)

### Features

- Shared storage and on-demand site generation ([#320](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/320)) ([40ddbe5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/40ddbe50a18ff06d01f3664dae90266a5e6ec24d))
- Sorting of selected events ([#354](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/354)) ([bade145](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bade1456ddd6476121fb9c832615e58cc2b1ac65))
- Sports and hobbies revalidate api DEVOPS-537 ([#353](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/353)) ([f65500a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f65500a001b7693a9809c274a4b27d12ddeb9015))

### Bug Fixes

- Collection cards localization ([#351](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/351)) ([c74534e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c74534ec3b279c47628535e78079cd14ef350d2e))
- Event details failed to handle super event fetching ([c79fcee](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c79fcee7da586653eb6e8dd6a5feebf92062472f))
- Venue info connections reading ([48e5e7c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/48e5e7c6f37e22ee5026898310c75cb5806eeb45))

## [1.4.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.3.0...sports-helsinki-v1.4.0) (2023-05-22)

### Features

- **sports:** Add permanent redirects for campaign URLs ([70f19a5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/70f19a5e09ba4f17f2869c249efeecc796466096))

## [1.3.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.2.1...sports-helsinki-v1.3.0) (2023-05-22)

### Features

- Add events additional info to all apps ([#235](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/235)) ([00e4814](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/00e4814be779c4d8cce22b2ffb6014ea295f31d5))

### Bug Fixes

- Show all link in event search carousel ([#325](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/325)) ([b490a1f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b490a1fe03f882516f63a4bb0e85e8656f98adcc))

## [1.2.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.2.0...sports-helsinki-v1.2.1) (2023-05-09)

### Bug Fixes

- Accessibility h2 last fix ([#321](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/321)) ([b689c07](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b689c07af4ea4c66b0b797d44528f298bf0d82da))
- Accessibility headers h1 fixed ([#314](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/314)) ([7be0f35](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7be0f356324ad51ffca033548770777c33d7c73f))
- Categories columns resize fix ([#311](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/311)) ([61e437a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/61e437aeefc84ca4e41dbbac85c91cd836888389))
- Disable Apollo-cache for CMS queries of the frontpage ([95dd31f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/95dd31f499292d6d50c902fd8f0aae04e093b785))
- Event large card price icon added ([#307](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/307)) ([2c16317](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2c16317b512a875947ef336494aacf1f50ee8c56))
- Fix hcrc typings ts ([#319](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/319)) ([87120e0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/87120e0ebfe7bda3e20d4c6b89e2defb43c57ae4))
- Venue map skip to content main id ([#317](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/317)) ([4a472d2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4a472d2be34b34ec71bb07ee599197ebb8348e1d))

## [1.2.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.1.0...sports-helsinki-v1.2.0) (2023-05-02)

### Features

- **sports:** Add outdoor gyms sports category (summer only) ([ffab958](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ffab958cdb3d68857a62b8800824fadf9630579e))
- **sports:** Add playgrounds sports category (summer & winter) ([e7e84df](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e7e84dfdf264d15ddfca33af96e14833f1e7a1aa))
- **sports:** Add skateboarding sports category (summer only) ([7dddbdd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7dddbdde44caf95d9b5010716fd77e7fc3c6ef0b))
- **sports:** Add tennis sports category (summer only) ([c10078c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c10078cede118965f547a1d73ed02567d7b7597e))

### Bug Fixes

- Long text sidebar layout bug ([#306](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/306)) ([1f5fd5e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1f5fd5e6f53208a9df85c71055967610b49ff21d))
- **sports:** Remove unneeded neighbourhood sports sites sports category ([6b8aa04](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6b8aa04649f4dbe392dad979443b2a7d71994531))
- **sports:** Set guided exercise sports category's season to winter only ([ef09541](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ef09541db4026eada38529575dc0d2338dcebecc))

## [1.1.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v1.0.0...sports-helsinki-v1.1.0) (2023-04-26)

### Features

- Added OTHER_INFO from tprek to venue pages ([#299](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/299)) ([1dc2d49](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1dc2d49ebfbb862abfc94d40ad57f8bc5584b539))
- Support embedded videos in CMS pages and articles ([4f30207](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4f3020714fcce9441c8a6d09fda4189faf8c5b49))

### Bug Fixes

- Change colors of today and free keywords in event details ([#301](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/301)) ([7f26092](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7f26092c7ef0b44195e869afb025f8ac4ea39075))
- Delete button for show results in finnish ([#302](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/302)) ([46de805](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/46de805ee3c764c822e63b3822f77680e8de2322))

## [1.0.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.5.3...sports-helsinki-v1.0.0) (2023-04-13)

### ⚠ BREAKING CHANGES

- **rce-issue:** rename the packages with a @events-helsinki -scope

### Features

- Remove buttons from large event card in sports, hobbies and events ([461b58d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/461b58de6d01859f2d57c6d733bb1c8fea062a48))

### Bug Fixes

- Back button moves back twice when opening map ([#290](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/290)) ([aad8813](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/aad8813bdc1b60c6ce60984dff288544ef8dde6c))
- Removing unused breadcrumbs ([af03c1c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/af03c1c7de6e71f134a21a1a80f696f026506510))

### Build System

- **rce-issue:** Rename the packages with a [@events-helsinki](https://github.com/events-helsinki) -scope ([668c18c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/668c18ce7cbc28591172c0d0ddb74ffa04681e23))

## [0.5.3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.5.2...sports-helsinki-v0.5.3) (2023-03-28)

### Bug Fixes

- Change example search terms ([#277](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/277)) ([f5ea5bf](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f5ea5bf848c007c8e10f874364d1d46bf3cfa326))
- Dynamic pages to return null when document is not found ([4c0754b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4c0754b455fb77fb68fdeb474777a8c348d7fffb))
- **sports:** Fix venue search order by ([8decbf9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8decbf9f8c6fe55ee8768f01dcbbbbb5df2ca156))
- **sports:** Use q query parameter only, fix query parameter combining ([4b66e0d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4b66e0d396339caddfdb6b3b13f02ef745850cc9))
- Undefined image url testing ([9ff4ce5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9ff4ce5f7b18cd2082684e835b61faa237acf06e))

## [0.5.2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.5.1...sports-helsinki-v0.5.2) (2023-03-23)

### Bug Fixes

- The Nextjs ISR to update pages after revalidation time passes ([e3f0980](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e3f098023b0f848e3d84f74e3824041b34db8bad))

## [0.5.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.5.0...sports-helsinki-v0.5.1) (2023-03-22)

### Bug Fixes

- Apollo cache ([afd56fb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/afd56fb858c6ffd9610b647500e4a6ecf2215b80))
- Disable keyword onclick ([#264](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/264)) ([8f7f1e2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8f7f1e2ce3f90e9aad6fb04af1df9ca82e30bdae))
- Disable onClick on keywords at sports ([#272](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/272)) ([0912409](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0912409966032d1f101efbe2aadae8c9081488c0))
- Event selection module is event closed -filters ([824f63b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/824f63b8f98531d930549879fd8f98ef762d681b))
- The locales of the hard coded list of languages ([81f2be5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/81f2be510b23d9eae87af7008589764935f2e2a2))

## [0.5.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.4.1...sports-helsinki-v0.5.0) (2023-03-14)

### Features

- **sports:** Add combined search publisher filtering to hobbies/events ([d9064a8](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d9064a8c5ff664b48577800ff7b7edd9df5a0463))
- **sports:** Use right publisher link/label in event/hobby detail page ([e687102](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e6871029f6e704c97b65c4bf619c879585f6ec5e))

### Bug Fixes

- Back button scroll to fix ([#259](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/259)) ([9e3eb5e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9e3eb5ef5a2425782563198e111d58922e8a00da))
- Grid no limit and spacing ([#248](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/248)) ([e791dbd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e791dbdf9c334c24178d7931dc3d8f9a9805dce6))
- Header fixes for pages ([#244](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/244)) ([276468c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/276468c1c88b951147f94a5a1d56e661afead921))
- Logo hover effect ([#266](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/266)) ([e541aab](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e541aab570fe81549b424a22d2d313c17d91c565))
- Show venue info in mobile ([#255](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/255)) ([d92c247](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d92c24716de27ba3e6dee910d5e7a10a983eb7bc))
- Sports categories shortcuts ([#254](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/254)) ([ced0ef4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ced0ef4ce21305eb2f37e0e654961e1c92cd2ff1))

## [0.4.1](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.4.0...sports-helsinki-v0.4.1) (2023-03-01)

### Bug Fixes

- Add heading stylings to the page content ([#229](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/229)) ([4a36639](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4a3663992f306fcc3486a42a21238ca68a615070))
- Categories outline bug ([#238](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/238)) ([28ac411](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/28ac4116ca6812544f3f72dfc91c3c699ee871ed))
- Consent cms translations to all pages ([#234](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/234)) ([5ee6b7e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5ee6b7e90aae92a4186916a9a83c95f07308817d))
- Static page generation issues with language ([a4433c5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a4433c54cfed103b554fc651612f85bb38eed274))

## [0.4.0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/compare/sports-helsinki-v0.3.0...sports-helsinki-v0.4.0) (2023-02-17)

### Features

- Add a context and a provider for navigation component ([df9e968](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/df9e968cc3b0b5c307754e25102db6560b6ea9fe))
- Add end/last modified/start time sorting to events/hobbies search ([0375d27](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0375d2748367fae708592a64eae37decf4f00943))
- Add favicon to article archive ([#127](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/127)) ([04d95d5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/04d95d5fd0ac787c3ba283a8b367efc1b6b1b768))
- Add feature flag for for enrolment status usage ([10301e0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/10301e022d3e08f796c5168d1396ddd744436de8))
- Categories shortcuts for mobile ([#222](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/222)) ([1a4457a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1a4457ad914ba55400c777a1eb2ecba073050195))
- Enable HDS server side rendering support ([932e980](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/932e98087b56d55b6ad2a7d7de64d1ea2cd67826))
- **events:** Add end/last modified/start time sorting to events search ([046e792](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/046e792e7627ceb25755d41203bf9fe89b8a00c9))
- Extened veune other info section ([#170](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/170)) ([1e12a68](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1e12a68c2d7a94edf7bfd6f2688905b6ce953723))
- Fix the age filter logic ([#152](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/152)) ([ea875e3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ea875e32e2d4ed32ecb04777f73207e322047c16))
- Give a menu as a prop into the Navigation component ([b35793b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b35793b89caca3284e3bceb4e891dc53154a2efe))
- Grey placeholders in form components ([#128](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/128)) ([6b95e83](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6b95e83bcf85ef9768f96f8f936b1d16a593c24b))
- Include a header menu query in the global CMS data ([0427b6f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0427b6fb144729825770277f45333c700ec2c302))
- **liikunta-374:** Remove venue from sports and use it from liikunta federeation only ([1faf684](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1faf68491a82bd82e3c0d9fb94f2fec7cacbb63b))
- List styles ([#220](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/220)) ([3efcc77](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3efcc778903c326c16795a974c111f24eda3cb95))
- Mobile tabs for earch page ([#199](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/199)) ([d5e60cd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d5e60cde5a26ddffaaf8a9aa5a1d5a873b5fd499))
- Show the enrolment status in carousel cards ([71cea0a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/71cea0a0c6289793d6b5ac3300164d06768a798e))
- Show the enrolment status on large event card ([f175ae6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f175ae6e66364405b2b36d0b771c28c28de4689a))
- Sports locations support ([#141](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/141)) ([f1d0854](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f1d0854d035b0a7f264de177d3398ceb9766cdc6))
- **sports-helsinki:** Order unified search by name/relevance/distance ([836f23a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/836f23a7c9449fb1c611bd89c92519b187b2bfc4))
- **sports-search:** Combined search ([4de6a23](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4de6a236198ad9160c66a08f2c02fb5d3aa059d1))
- **sports-search:** Combined search page with compound tabs ([17966ed](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/17966ede4434913d2ef1398737d0ab77da1dcc8a))
- **sports-search:** Search results counts on search tabs on page load ([9180285](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/91802852233fb6df8e117b55b581c2d95a5fda9f))
- **sports-search:** Transform the parameters to fit the right query ([c05b949](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c05b949446f75d258464c0afbd5a5d980a7916ec))
- **sports-search:** Update the searchType URL-param when search type changes ([23d4c7f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/23d4c7fb195287929cc54f786c52185ffaaa7aa3))
- **sports:** Add sport type filter in venue/events/hobbies search ([690a86c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/690a86cf31c54551d64fc5c6112990f3ca44db3b))
- **sports:** Add the subgraph support ([1058afd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1058afd45c6b261614f08a9c76e002f88e69269f))
- **sports:** Add upcoming events carousel in the venue page ([35be1af](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/35be1aff76e149f6ef195f4b0a342143cbdd5ce3))
- **sports:** Added venue translations ([a998ce7](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a998ce7add55f001940c2112be74ff00cc8da255))
- **sports:** Configure Matomo settings in .env.local.example ([4621d30](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/4621d30a58d1951dccf532af6f9ab1a102222010))
- **sports:** Graphql next api apollo server ([c0c066d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c0c066d541d3b9d7d3e169a191b548aacac66e23))
- **sports:** Make search shortcuts change automatically based on season ([54de034](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/54de0343466df5b7e2f027c60ec67c881834e4c5))
- **sports:** Map search page and a map view component ([e815b74](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/e815b7477f13c7d0be8b78b67536288a0bbbe7d1))
- **sports:** Search utilities for search mode switching ([3742500](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3742500e81e4c72b3f0aa25db8cc59b4af204180))
- **sports:** Search utilities to change the event type of search ([b8b0c56](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b8b0c561536a7b7d7f4a1004c6bf017d53bf642a))
- **sports:** Service map component for events and venues ([94eef90](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/94eef90da5a4b11271d929c2590dd1a466d008fb))
- **sports:** Similar venues section in venue details page ([6af4caf](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/6af4cafb0293bef353ca98e2ed0a93e0d029d4ed))
- **sports:** Switch landing search shortcuts to Liikunta ones ([b157929](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b157929f266d50577a4498c64cbb3d8bfc49bb6b))
- Update gql schemas ([#149](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/149)) ([03decf2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/03decf2856ff46a0cd8f3a22b3ac92bca5953282))
- Use the prefetched menus and languages as navigation and footer props ([48e80f9](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/48e80f959c6a6dfe2173317a4ca718cc0f320405))

### Bug Fixes

- Absolute import changed to relative ([09f0340](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/09f0340df44e2c457fde24725f590eec080bfb18))
- Add comment about keywordOrSet1 in similar events query ([9428e38](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/9428e38f34ce6537c3dbeb917b9ced42af239ba3))
- Add event translations to the article page ([#105](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/105)) ([8a21149](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8a211491c2a899d3b7e3e888157046adf9b25ac0))
- Archive page button border ([#136](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/136)) ([3152959](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/3152959b9b89f4780bebc1773c831d4984796288))
- Archive page style fixes ([#124](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/124)) ([b96c067](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b96c0678d6e1b698ca41298df342256eb388f3ee))
- Articles heading styles ([#202](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/202)) ([fd7b6d2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/fd7b6d2cfa2fc30841a5f6fb57680b11c37b19df))
- Button style for sports and events ([#134](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/134)) ([912fb8c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/912fb8ccbd7a3e16fed33ba9411e2fef4add424e))
- Card mobile content adjusted ([#208](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/208)) ([299e611](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/299e611b55cca46bbbb6db3d9d7f8222757df601))
- Carousel spacing headings ([#190](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/190)) ([74cb813](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/74cb813fa339f0f02f23ded397deb1b4ed22ee0d))
- Check install issues ([7106b4b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7106b4b9c5606eae708364b5e88fab63808ccc21))
- Check install issues ([62ee14b](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/62ee14b43b9b48a0532403528c642b8072afbc24))
- **cms-pages:** The collection of the static page paths ([3345627](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/33456276864359b1d47e3cb31f92d2a90c8c53f5))
- Deactivate the show map -link in the large venue card ([44d7579](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/44d7579768475cb803a8352e0abd5381e377314b))
- Different graphql packages problem ([1b5fcbb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1b5fcbb992ee19f6dd6586f8a79ddf604b0621f7))
- Fallback image hero ([#186](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/186)) ([ae23166](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ae231667d9b7dad8eb013d2124c7df74b4e67861))
- Handle keyword sets properly with similar events ([c430ecd](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c430ecd32e0e4f03ec46bc8f63729bba180eef2e))
- Integrity and code quality issues ([8b489cb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8b489cb2beaf3955dcdfa1cd65339fa0157b3930))
- Large card mobile view new hcrc version ([#104](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/104)) ([33a0f09](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/33a0f098e0948611df3ed3519afa66685a48aad3))
- Layout heights imrpovements ([#213](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/213)) ([f26248c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/f26248c343c3cce9c82c4b424a8227475aabc1c6))
- Lint errors from apps ([bc667f4](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/bc667f484da622c3540d19ba8815a8f8a2ab5b75))
- Linter issues ([8b489cb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8b489cb2beaf3955dcdfa1cd65339fa0157b3930))
- Linter issues by removing unnecessary import ([578d8e0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/578d8e0bd2b9fa64e8bb43dc99f47d19df72cb3f))
- Page link URLs ([8b0ccd5](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8b0ccd53cbd20108c49f5649cdbbd415ae314d7b))
- Refactor useConfig out, replace with useTranslations ([be9d572](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/be9d57295eb70120d332350b964291fe6ce51f65))
- Refactor useRouterFromConfig to useRouter ([17e2e01](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/17e2e0104329db58f3b4124b76e91c3b644d5a37))
- Remove .kuva from events-graphql-federation-\*.test.kuva.hel.ninja ([7927024](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7927024a68f2de4172e213298431c8c027839a45))
- Remove configProvider from hobbies & sports ([0fc5571](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/0fc55711897921239e4fd12564e09ec08aa94b55))
- Remove link and categories from footer ([#130](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/130)) ([b482f31](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b482f318aa6d773c9e9733483f9f86307a65972c))
- Remove missed EventsConfigProviderWithMockedApolloClient and ConfigProvider ([7c53c99](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7c53c9902ebc9ea040a68242dde391c3c2af8c9e))
- Remove useEventsConfig hook from all apps ([68bd5a2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/68bd5a2dd8f3abadabea21862baab2927c9053f7))
- Rename typoed errorLoadMode to errorLoadMore ([a3c1346](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a3c13466cd41bae1e63005fca66285a49801560a))
- Replace instances of useTranslation with useCommon & useSearchTranslation ([a57f239](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a57f239a56b924f6d7da6ac400d0d746e7e380a1))
- Similar venues fetching id must be a TPREK-id ([7bcf3d0](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/7bcf3d0669d9f0d4c9644b0de327e08e30fe67c5))
- Similar venues results localization issues ([deab689](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/deab689354127d00c9174be9e3263c9d4626329f))
- Sort unified search results by default by relevance instead of name ([b7fa41d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b7fa41d1aa09c3ae816efc07d2bb8193c4e8320a))
- **sport-search:** Improved the setResultCount tabs context value setter ([1576e07](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/1576e07373b15b441bd542244d391a39ffde4d6c))
- **sports-search:** Allow the clearing of the search parameter ([67fe454](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/67fe4543275eb79188148e957831f9352f4a3d19))
- **sports-search:** Fix the type issues ([d169b9e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d169b9e32e73e1b7b8d9e61b4b79cf492a1ed962))
- **sports-search:** Remove course search route and fix related tests ([d6b0edb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/d6b0edb7fcd3058ec8a6c51ef937a95dc0b38928))
- **sports:** Go back button routing from the venue or event details page ([ad5b6ee](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/ad5b6eeb80406cf2d2780a2c8996c4bba79b98ee))
- **sports:** Linter issues ([46b35c6](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/46b35c618e9c221297274a926078d4dfc892b3f4))
- Styles for input components in mobile ([#181](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/181)) ([35c8959](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/35c8959b877fcee02ab87ccdbd939b5845843015))
- Styles for venue filters ([#225](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/225)) ([2103f2a](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/2103f2a9878eb6f1a21dae369e66bd778f7df090))
- Styles for venue page links ([#162](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/162)) ([60619db](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/60619db3a06fb522766933ad0e4265b2d8871a35))
- Stylings of input outlines ([#121](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/121)) ([cbdf04e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/cbdf04e3116c042dc68ab8350a20c052d2ade2fb))
- The navigation bar of the CMS pages and articles ([237c3ce](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/237c3ce2a7d2ff7a1319e0bdb6b5e5df2c63de31))
- The return paths of the the event cards ([558704e](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/558704ed85377ee7b3dd7dcc2a10a4c1e3d44ce6))
- Typecheck issues ([c69da8f](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/c69da8fef2da6ec0b2227adebcc0e7f82856763f))
- Typecheck issues ([8b489cb](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/8b489cb2beaf3955dcdfa1cd65339fa0157b3930))
- Ui bugs archive page ([#132](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/132)) ([5e20c09](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/5e20c09bbcca47d6bd93a9915b53dfd2cd77ab7d))
- Ui style fixes carousel and cards ([#116](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/116)) ([19e111c](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/19e111c4b2745d2db407277f57cee6eb957c0829))
- Use 2rem margin under order by selects & black "Show on map" button ([688d5c3](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/688d5c31f63b9b266ea9e66a2b9d1aede5e8a1f0))
- Use effect for similar events handler for loaded events ([b676570](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/b6765704a2f33a1a38dc082a591583d3b450154f))
- Use SPORT_COURSES_KEYWORDS to filter sports queries ([704d7c2](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/704d7c2efb6fdb065fac9197759ff5c63903dc80))
- Venues search variables ([#106](https://github.com/City-of-Helsinki/events-helsinki-monorepo/issues/106)) ([a31de0d](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/a31de0d7e87fe0f41c2bf9217da4a6e1ccc32037))

### Performance Improvements

- **liikunta-389:** Try swc/jest ([268dd93](https://github.com/City-of-Helsinki/events-helsinki-monorepo/commit/268dd93c6296d68be0fb8ccf866654a86b89758c))
