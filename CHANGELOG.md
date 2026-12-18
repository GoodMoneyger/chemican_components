# Changelog

## [1.24.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.23.0...v1.24.0) (2026-12-18)

### Features

* **mobilenavigation:** Show a dot on the menu button with openMenuIndicator ([da93281](https://github.com/GoodMoneyger/chemican_components/commit/da93281b1630e75cfce336b5c215903a8eae82a1))

### Chores

* **label:** Copy the spec types after the label cleanup ([4610b49](https://github.com/GoodMoneyger/chemican_components/commit/4610b49e7483f23d51d167f1ef5b463daed0634d))
* **label:** Copy the spec types without the company source ([001e3e6](https://github.com/GoodMoneyger/chemican_components/commit/001e3e6fbbd498fe07b10dfc5a7a0b7332ec72b7))

### Tests

* **mobilenavigation:** Check the menu button is found when it has no dot ([04f046b](https://github.com/GoodMoneyger/chemican_components/commit/04f046b43c3531c74cc4ac8266e5f73f1b00a4e5))

## [1.23.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.22.0...v1.23.0) (2026-12-15)

### Features

* **label:** Show one box for a text whose max box is its box ([db17ab1](https://github.com/GoodMoneyger/chemican_components/commit/db17ab113f96e8cc51f0edb4705c339c0ec3a287))

## [1.22.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.21.1...v1.22.0) (2026-12-14)

### Features

* **label:** Keep single-line texts on one line ([8105230](https://github.com/GoodMoneyger/chemican_components/commit/8105230d719c323f1195afef5cf873d6befac234))
* **label:** Run lists on when that fits better than one per line ([83c26b5](https://github.com/GoodMoneyger/chemican_components/commit/83c26b50f35e92ba0f97b4fbed89ddc14941224d))

### Bug Fixes

* **label:** Drop empty items before running a list on, test the cases one per line wins ([d694db3](https://github.com/GoodMoneyger/chemican_components/commit/d694db3d465108ed684cfaf4514deb73ee53cca0))
* **label:** Let a run-on list break across columns, export canRunOn ([c463901](https://github.com/GoodMoneyger/chemican_components/commit/c463901f85f96d059bbe36731d3093af92a6dc1d))

### Chores

* **label:** Copy the spec types with singleLine left unset by default ([df02689](https://github.com/GoodMoneyger/chemican_components/commit/df0268950301ccda2a24afedb75fdec8b7a69d21))

## [1.21.1](github.com/GoodMoneyger/chemican_components/compare/v1.21.0...v1.21.1) (2026-12-14)

### Bug Fixes

* **textfield:** Keep the first tags of TagInput reachable when it scrolls ([eab9ed5](github.com/GoodMoneyger/chemican_components/commits/eab9ed5fe9872c2757027309ba2513bbdc48379f)), references [GoodMoneyger/sds_scan_general#4745](GoodMoneyger/sds_scan_general/issues/4745)

### Build

* **deps:** bump the npm-minor-patch group with 7 updates ([5141abb](github.com/GoodMoneyger/chemican_components/commits/5141abbaf2e86ddfc9b5ef5d3d2c8a34daf012d1))

## [1.21.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.20.0...v1.21.0) (2026-12-11)

### Features

* **label:** Indent field lines and drop empty statement parts with their heading ([3491ea2](https://github.com/GoodMoneyger/chemican_components/commit/3491ea2c3a891ceb55f1ee0ae70b23dc4082515f))

### Bug Fixes

* **label:** Keep a heading while any list below it has statements ([0071cd2](https://github.com/GoodMoneyger/chemican_components/commit/0071cd2b5df16cdd6da4be7066b1f91b8f549c0b))
* **label:** Keep fixed text, alignment and empty values safe when fitting ([3a9202a](https://github.com/GoodMoneyger/chemican_components/commit/3a9202ab21db46a192a23cb364f59493cf6c4a66))
* **label:** Keep the page still when a box is selected in the layout editor ([c25cf6e](https://github.com/GoodMoneyger/chemican_components/commit/c25cf6e0eda91957e023521bbd9af65b6e47f25f))
* **label:** Widen text within its max box before it grows down ([bceaa61](https://github.com/GoodMoneyger/chemican_components/commit/bceaa61808a4c6c82ae6082ffd5b1bfc1224c99d))

### Chores

* **label:** Copy the spec types after stand-in previews ([e9269ad](https://github.com/GoodMoneyger/chemican_components/commit/e9269ad9b25fdcfc935dfe6f366d7dc6bd196b2e))

## [1.20.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.19.1...v1.20.0) (2026-12-08)

### Features

* **label:** Add a layout editor to move and resize label boxes ([4bce0dc](https://github.com/GoodMoneyger/chemican_components/commit/4bce0dc041bc95349a8ab3167349de5d36fc25ac))
* **label:** Show editor states over the label: markers, selection, to check ([b0ea2ec](https://github.com/GoodMoneyger/chemican_components/commit/b0ea2ec6cbf9f066426ddb58e8b6618e526820e0))

### Bug Fixes

* **label:** Hover over status outlines, barcode fields, pulse per status ([825433f](https://github.com/GoodMoneyger/chemican_components/commit/825433ffd8d0ba8780586b7ff3712d29e2dbc89c))
* **label:** Let the layout editor draw a template without values ([682fafa](https://github.com/GoodMoneyger/chemican_components/commit/682fafad32c8dd119584a83b1870eb7750f11e06))
* **label:** Match max box grips to rotation and grow, skip edits that change nothing ([093653b](https://github.com/GoodMoneyger/chemican_components/commit/093653bc9e598bffef3563bfc4fe00fbbd95f11c))
* **label:** One box per element, markers side by side for shared text ([57808c7](https://github.com/GoodMoneyger/chemican_components/commit/57808c7dccf0badb7ee9b8f64426d03204d4d46a))
* **label:** Use the Tag accent tokens for the editor overlay colours ([f680d60](https://github.com/GoodMoneyger/chemican_components/commit/f680d601b5c64db9894ee4080bea5cca95b60565))

### Performance

* **label:** Keep text measurements once the fonts are loaded ([274386b](https://github.com/GoodMoneyger/chemican_components/commit/274386ba874c23a46966be679f375da3e41c8137))

### Chores

* **label:** Copy the spec types after the PDF request ([be89b1a](https://github.com/GoodMoneyger/chemican_components/commit/be89b1a0a48ef5fb18dd09b2dddded12071cf9e7))
* **label:** Copy the spec types after the PDF request ([bbd389f](https://github.com/GoodMoneyger/chemican_components/commit/bbd389f701c675986186efcff8eddd23a5813666))

### CI

* **label:** Check the copied spec types only on label PRs and each weekday ([4d14785](https://github.com/GoodMoneyger/chemican_components/commit/4d1478533a85e6f04d9f478ae998f8733e4acfcf))
* **label:** Drop the weekday run of the spec types check ([cee66d1](https://github.com/GoodMoneyger/chemican_components/commit/cee66d1895f8d6f9874a83153543e697e121e47a))

## [1.19.1](https://github.com/GoodMoneyger/chemican_components/compare/v1.19.0...v1.19.1) (2026-12-08)

### Bug Fixes

* **calendar:** Show disabled days as disabled and add a footer for the reason ([#236](https://github.com/GoodMoneyger/chemican_components/issues/236)) ([a1f0c89](https://github.com/GoodMoneyger/chemican_components/commit/a1f0c89b953a6504012456aefd6cc1521bebdb12))

### Build

* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([e3d2b30](https://github.com/GoodMoneyger/chemican_components/commit/e3d2b306d0d70d4a00ada52dba61af125a133faa))
* **deps:** bump the github-actions group across 1 directory with 2 updates ([42591c3](https://github.com/GoodMoneyger/chemican_components/commit/42591c36a8c45bdfc7febb574b35b65d476ed166))
* **deps:** bump the npm-minor-patch group across 1 directory with 25 updates ([7db9da2](https://github.com/GoodMoneyger/chemican_components/commit/7db9da254e868e4a7dd40dd6a8e9902939cdeba5))

### Chores

* **label:** Copy the spec types after the PDF output ([5c991eb](https://github.com/GoodMoneyger/chemican_components/commit/5c991eb9f40b94a6a3360a3de07e68645e6cb5d5))
* **label:** Copy the spec types after the templates API and fill ([2484a4c](https://github.com/GoodMoneyger/chemican_components/commit/2484a4cbabd0b088a642bc4b8136a5af8a1542d8))

## [1.19.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.18.0...v1.19.0) (2026-12-02)

### Features

* **label:** Add label renderer for templates from the label spec ([4fe07bf](https://github.com/GoodMoneyger/chemican_components/commit/4fe07bfce67028a504dd0e494773615ada01a766)), references [#223](https://github.com/GoodMoneyger/chemican_components/issues/223)
* **searchbar:** Split pasted text into keywords ([0606f5b](https://github.com/GoodMoneyger/chemican_components/commit/0606f5bc1988d2157d87f23a22cc9c52a14a9dd2))
* **textfield:** Split pasted text into tags ([a72ee50](https://github.com/GoodMoneyger/chemican_components/commit/a72ee5083e9025db9901d9071356fc5c5273138b))

### Bug Fixes

* **deps:** Keep @figma/code-connect at ^1.4.9 ([8155c7f](https://github.com/GoodMoneyger/chemican_components/commit/8155c7f3263495f190204b14568df64baba0e296))
* **deps:** move @figma/code-connect to devDependencies ([980126d](https://github.com/GoodMoneyger/chemican_components/commit/980126d3c6a51b051f3df927574c370399edd8f5))
* **deps:** Remove @figma/code-connect, which is no longer used ([df55b5c](https://github.com/GoodMoneyger/chemican_components/commit/df55b5ce8c56e931009ff942b8d868b0ddd78685))
* **label:** Drop statement pattern placeholders other than code and text ([c331735](https://github.com/GoodMoneyger/chemican_components/commit/c3317356ba04384ec6e93cd43964a2a505103352))
* **label:** Fill every code and text placeholder in a statement pattern ([7efc01b](https://github.com/GoodMoneyger/chemican_components/commit/7efc01b28a4c1d1e93530bf3ab49d2a8dab4d97e))
* **label:** Key pictograms by position, so a repeated code does not collide ([5f7e0a6](https://github.com/GoodMoneyger/chemican_components/commit/5f7e0a6149ce07b666ad89af6b5f070c15fe94ef))
* **label:** Lay text out again only when its content changes ([2a1d67f](https://github.com/GoodMoneyger/chemican_components/commit/2a1d67f7fa5717a1d55357d0c260998177e1bf7e))
* **label:** Match line breaks with the original label ([cdb8bae](https://github.com/GoodMoneyger/chemican_components/commit/cdb8bae586c73f1e0e5ab10ab2491a585c0fc3fb)), references [#223](https://github.com/GoodMoneyger/chemican_components/issues/223)
* **label:** Ship the label's own font face with the renderer ([1224c7f](https://github.com/GoodMoneyger/chemican_components/commit/1224c7f7725430f124df4db043e987f1aeaa0f28))
* Refine Dependabot update groups and compatibility constraints ([bcfe4b5](https://github.com/GoodMoneyger/chemican_components/commit/bcfe4b53c33a097090e88a2e99d1f39c46efb7f6))
* Refine Dependabot update strategy and grouping ([38f9fe9](https://github.com/GoodMoneyger/chemican_components/commit/38f9fe96a52e756f246c43c9ada6ae085f500dc7))
* **textfield:** Add every part when typed text holds separators ([0eaa816](https://github.com/GoodMoneyger/chemican_components/commit/0eaa816ed4174864b4da0a6b9c74bedef1311f56))

### Build

* **deps:** bump basic-ftp and release-it ([697e51a](https://github.com/GoodMoneyger/chemican_components/commit/697e51a20c801a8f39e68aec37026459c23403d6))

### Chores

* Add Dependabot configuration ([8023e67](https://github.com/GoodMoneyger/chemican_components/commit/8023e67b8d0c271a91f992f88dac4af0933c0378))
* **label:** Copy the spec types after the SdsInput review ([6e39a80](https://github.com/GoodMoneyger/chemican_components/commit/6e39a80e25b1e5c583ec1059d931786fae0e8ca7)), references [#223](https://github.com/GoodMoneyger/chemican_components/issues/223)
* **label:** Copy the spec types from the label service main ([8ce648d](https://github.com/GoodMoneyger/chemican_components/commit/8ce648d8988beb1aad6990ad201389758e7d477a))

### CI

* **label:** Read the spec from sds_manager_label_service ([f05f2d3](https://github.com/GoodMoneyger/chemican_components/commit/f05f2d3bb483d069bf3ab7f050a76222d4b99fe9)), references [#223](https://github.com/GoodMoneyger/chemican_components/issues/223)
* **label:** Read the spec types from the label service repo ([f06ba64](https://github.com/GoodMoneyger/chemican_components/commit/f06ba64a55edb61954988e76676cb812abce8b97)), references [#223](https://github.com/GoodMoneyger/chemican_components/issues/223)

## [1.18.0](github.com/GoodMoneyger/chemican_components/compare/v1.17.0...v1.18.0) (2026-11-28)

### Features

* **TextField:** Add tagColorCode prop to TagInput to color tag chips ([b702be5](github.com/GoodMoneyger/chemican_components/commits/b702be5f49a35df109eebf3c6374fa95bc27dc45))
* **TextField:** Pass disabled to TagInput's tag chips ([6f51ca9](github.com/GoodMoneyger/chemican_components/commits/6f51ca979e60e5be6bab1418f6276df07f459a2a))

## [1.17.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.16.0...v1.17.0) (2026-11-10)

### Features

* **MultiSelect:** Add a side prop for the popover ([#219](https://github.com/GoodMoneyger/chemican_components/issues/219)) ([b58f4a5](https://github.com/GoodMoneyger/chemican_components/commit/b58f4a50fb86f9925f5dd629c9381947ace3f5b6)), references [GoodMoneyger/sds_scan_general#4417](https://github.com/GoodMoneyger/sds_scan_general/issues/4417)
* **SearchBar:** Add hideKeywords to list keywords outside the bar ([#221](https://github.com/GoodMoneyger/chemican_components/issues/221)) ([dae452f](https://github.com/GoodMoneyger/chemican_components/commit/dae452f0991db4b4ea29485f5a5e2abee6f5750c))

### Bug Fixes

* **Tree:** Show the TreeList row menu label as a tooltip ([#222](https://github.com/GoodMoneyger/chemican_components/issues/222)) ([a1bd7f9](https://github.com/GoodMoneyger/chemican_components/commit/a1bd7f984821dfcaa85ff1e21a57eb255cfb143f)), references [GoodMoneyger/sds_scan_general#4277](https://github.com/GoodMoneyger/sds_scan_general/issues/4277)

## [1.16.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.15.1...v1.16.0) (2026-11-09)

### Features

* **Tree:** Collapse TreeList row actions into a menu on narrow lists ([#217](https://github.com/GoodMoneyger/chemican_components/issues/217)) ([515c0dd](https://github.com/GoodMoneyger/chemican_components/commit/515c0dd3f6e6bb2633f5bb2ceec4b0954ffbfa26)), references [GoodMoneyger/sds_scan_general#4277](https://github.com/GoodMoneyger/sds_scan_general/issues/4277)

### Bug Fixes

* **TabBar:** Scroll the selected tab into view on touch screens ([#218](https://github.com/GoodMoneyger/chemican_components/issues/218)) ([492fe54](https://github.com/GoodMoneyger/chemican_components/commit/492fe54e06e2508df3894fd08d12278965ce02fd)), references [GoodMoneyger/sds_scan_general#4423](https://github.com/GoodMoneyger/sds_scan_general/issues/4423)

## [1.15.1](https://github.com/GoodMoneyger/chemican_components/compare/v1.15.0...v1.15.1) (2026-11-04)

### Bug Fixes

* **TabBar:** Fit the tab bar to phones: small size, edge shadows, no scrollbar ([#215](https://github.com/GoodMoneyger/chemican_components/issues/215)) ([f4936c4](https://github.com/GoodMoneyger/chemican_components/commit/f4936c4c9081277544384af38394dd67eb5034f6)), references [GoodMoneyger/sds_scan_general#4151](https://github.com/GoodMoneyger/sds_scan_general/issues/4151)
* **Table:** Center the cover message in Firefox ([#213](https://github.com/GoodMoneyger/chemican_components/issues/213)) ([#216](https://github.com/GoodMoneyger/chemican_components/issues/216)) ([8445cf4](https://github.com/GoodMoneyger/chemican_components/commit/8445cf4c43b994d8cf0da7242e27791a07563fa9))

### Build

* **deps-dev:** bump storybook from 9.1.19 to 9.1.21 ([9757ac5](https://github.com/GoodMoneyger/chemican_components/commit/9757ac581a5b0005ad8edddf3d4c479747ef4489))
* **deps-dev:** bump vite from 6.4.3 to 6.4.5 ([57db326](https://github.com/GoodMoneyger/chemican_components/commit/57db32643577a7d1c238ab749b27a9d3cd9f753d))
* **deps:** bump fast-uri from 3.1.7 to 3.1.9 ([d31e524](https://github.com/GoodMoneyger/chemican_components/commit/d31e5240cf47f89acf08a0fb2e4156f1cd85e96d))
* **deps:** bump undici and release-it ([d9f7993](https://github.com/GoodMoneyger/chemican_components/commit/d9f7993bedddb4f2017085a77b7e0358f85f6171))

### CI

* mask the Slack webhook read from Secret Manager in truffle_hog.yml ([3bea92c](https://github.com/GoodMoneyger/chemican_components/commit/3bea92c62c1441ae18f1203caa7b53ae52576c73))

## [1.15.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.14.0...v1.15.0) (2026-10-27)

### Features

* **Card:** [[#201](https://github.com/GoodMoneyger/chemican_components/issues/201)] Add Card.Item and Card.List for rows shown as cards ([#208](https://github.com/GoodMoneyger/chemican_components/issues/208)) ([f4083eb](https://github.com/GoodMoneyger/chemican_components/commit/f4083ebc83b092b68c211abf0498251db88ff1b6))
* **MobileNavigation:** Add a mobile header and menu, and a responsive SideNavigation ([#204](https://github.com/GoodMoneyger/chemican_components/issues/204)) ([58572a2](https://github.com/GoodMoneyger/chemican_components/commit/58572a234c97ccd119209821d3d2d22b48489094)), closes [#199](https://github.com/GoodMoneyger/chemican_components/issues/199)

### Bug Fixes

* **Dialog, DataSheet:** Fit dialogs and data sheets on phone screens ([#203](https://github.com/GoodMoneyger/chemican_components/issues/203)) ([85d8029](https://github.com/GoodMoneyger/chemican_components/commit/85d8029cefe16a3e3a9aee79906355575e505b2b)), closes [#200](https://github.com/GoodMoneyger/chemican_components/issues/200)

## [1.14.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.13.4...v1.14.0) (2026-10-23)

### Features

* **Pagination:** Add a small size and hide rows per page on phones ([#202](https://github.com/GoodMoneyger/chemican_components/issues/202)) ([89395f0](https://github.com/GoodMoneyger/chemican_components/commit/89395f0281e617ac5c8a1faff8f0196992d04eac)), references [GoodMoneyger/sds_scan_general#4175](https://github.com/GoodMoneyger/sds_scan_general/issues/4175)

## [1.13.4](https://github.com/GoodMoneyger/chemican_components/compare/v1.13.3...v1.13.4) (2026-10-22)

### Bug Fixes

* **SearchBar,Tag:** [[#205](https://github.com/GoodMoneyger/chemican_components/issues/205)] Keep long keywords inside the bar ([#206](https://github.com/GoodMoneyger/chemican_components/issues/206)) ([4135baa](https://github.com/GoodMoneyger/chemican_components/commit/4135baab280c5f24ebaead9c96551b217fb08aa0))

## [1.13.3](https://github.com/GoodMoneyger/chemican_components/compare/v1.13.2...v1.13.3) (2026-10-14)

### Bug Fixes

* **DatePicker:** Let the calendar flip above an input low on screen ([#197](https://github.com/GoodMoneyger/chemican_components/issues/197)) ([719edcd](https://github.com/GoodMoneyger/chemican_components/commit/719edcdc808ffb95093f292b3fd79292fb2fc5e7))
* **Table:** Correct the renderOverlay for Table keyboards ([#196](https://github.com/GoodMoneyger/chemican_components/issues/196)) ([067fd77](https://github.com/GoodMoneyger/chemican_components/commit/067fd77fcddf139c7d5faec4980f4d9f58f8ccf6))

## [1.13.2](https://github.com/GoodMoneyger/chemican_components/compare/v1.13.1...v1.13.2) (2026-10-09)

### Bug Fixes

* **general:** Give the shared Popover a z-index token ([#195](https://github.com/GoodMoneyger/chemican_components/issues/195)) ([d6b9f4c](https://github.com/GoodMoneyger/chemican_components/commit/d6b9f4c2b9c1bcbeabd0726efbf9772f4aba015a))

## [1.13.1](https://github.com/GoodMoneyger/chemican_components/compare/v1.13.0...v1.13.1) (2026-10-09)

### Bug Fixes

* **Toast:** Have mre granular z-indexes ([#194](https://github.com/GoodMoneyger/chemican_components/issues/194)) ([910167a](https://github.com/GoodMoneyger/chemican_components/commit/910167a194a8b5b1ebbf12fdbad68d14741d52f5))

### Build

* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([54da420](https://github.com/GoodMoneyger/chemican_components/commit/54da420a7647e622900fc5c6d40636ef7fc35d50))
* **deps:** bump undici and release-it ([7a41cc7](https://github.com/GoodMoneyger/chemican_components/commit/7a41cc714d20a2cd84594ae59f8af1367d96511d))

## [1.13.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.12.0...v1.13.0) (2026-10-09)

### Features

* **Tree:** Create new Tree and TreeList components ([#191](https://github.com/GoodMoneyger/chemican_components/issues/191)) ([5e356f1](https://github.com/GoodMoneyger/chemican_components/commit/5e356f1b61a8484c29bf889e52893ec8d8531702))

## [1.12.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.11.3...v1.12.0) (2026-10-06)

### Bug Fixes

* **Tooltip:** Let TooltipProvider control the delay ([6e9495b](https://github.com/GoodMoneyger/chemican_components/commit/6e9495b5b395fb3722599b062a25f3ece200fc80))

### Build

* **deps-dev:** bump brace-expansion from 1.1.18 to 1.1.21 ([70084cc](https://github.com/GoodMoneyger/chemican_components/commit/70084cc5fd104dbac50cf15278cfb6acfc3de043))
* **deps:** bump ip-address from 10.4.0 to 10.7.2 ([463d34f](https://github.com/GoodMoneyger/chemican_components/commit/463d34f22bd173d9975bf76ffa5ddff2bd87c13c))

## [1.11.3](https://github.com/GoodMoneyger/chemican_components/compare/v1.11.2...v1.11.3) (2026-09-30)

### Bug Fixes

* **tag:** Reduce top padding of tag content to 1px ([3ab065a](https://github.com/GoodMoneyger/chemican_components/commit/3ab065a2dd7719ce6ee4ae23ef78259729bc3638))

## [1.11.2](https://github.com/GoodMoneyger/chemican_components/compare/v1.11.0...v1.11.2) (2026-09-30)

### Bug Fixes

* **checkbox,radiobutton:** Restore 18px checkbox and 20px radio size ([0a6e160](https://github.com/GoodMoneyger/chemican_components/commit/0a6e160f38f347708581146cdc5cb151312042e1))
* **dialog:** Select the value when auto focusing a field that has one ([#181](https://github.com/GoodMoneyger/chemican_components/issues/181)) ([2b99e88](https://github.com/GoodMoneyger/chemican_components/commit/2b99e8891c780477f0b4a59dc82f21f287cc5a92))

### Refactoring

* **Sortable:** Add tooltips for move up/down buttons based on aria-labels ([#184](https://github.com/GoodMoneyger/chemican_components/issues/184)) ([57ff474](https://github.com/GoodMoneyger/chemican_components/commit/57ff4740a60980e0cc137741f3098b1b550ae728))

### Build

* **deps-dev:** bump js-yaml from 4.3.1 to 4.3.2 ([90073ec](https://github.com/GoodMoneyger/chemican_components/commit/90073ec4b222f2cbfd3e22d663d4b3597a9bb37e))

### Chores

* Require main branch for releases ([5f19ec6](https://github.com/GoodMoneyger/chemican_components/commit/5f19ec663d1eff6973cc4d5681a92bd4338c6cde))

## [1.11.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.10.1...v1.11.0) (2026-09-07)

### Features

* **Sortable:** Create sortable component ([#176](https://github.com/GoodMoneyger/chemican_components/issues/176)) ([591f6fb](https://github.com/GoodMoneyger/chemican_components/commit/591f6fb7539df6e5f4395df18056ee312a0a6898))

## [1.10.1](https://github.com/GoodMoneyger/chemican_components/compare/v1.10.0...v1.10.1) (2026-09-06)

### Bug Fixes

* **dialog:** Ignore disabled fields when picking the field to auto focus ([#179](https://github.com/GoodMoneyger/chemican_components/issues/179)) ([3dbe090](https://github.com/GoodMoneyger/chemican_components/commit/3dbe090a931cbb74a17eea811232d203562f12e8))

## [1.10.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.9.1...v1.10.0) (2026-09-04)

### Features

* **Dialog:** Auto focus the first field only when it is an empty plain text field ([#178](https://github.com/GoodMoneyger/chemican_components/issues/178)) ([1384b18](https://github.com/GoodMoneyger/chemican_components/commit/1384b18b3f6f14ba342385f1e298aaa1efc5ef1a))
* **select,pagination:** Separate page select trigger label and drop page search ([6de2c84](https://github.com/GoodMoneyger/chemican_components/commit/6de2c841240d63f0773dd32cf972b65410ceda1b))

### Bug Fixes

* **multiple:** Convert px stylings to rem so components scale with root font size ([d416415](https://github.com/GoodMoneyger/chemican_components/commit/d416415766881f9c15999265249dccffe7703540))
* **tag:** Enlarge close icon and add hover state ([520a72f](https://github.com/GoodMoneyger/chemican_components/commit/520a72fac682db94174c40e6a7cb660e3cd140ee))

### Refactoring

* **Dialog:** Add a new props for dialog size ([#177](https://github.com/GoodMoneyger/chemican_components/issues/177)) ([2434ce6](https://github.com/GoodMoneyger/chemican_components/commit/2434ce6bd949bc12b9de7d7aa8514d2d6dc81b55))

### Build

* **deps-dev:** bump @humanfs/node from 0.16.7 to 0.16.8 ([b7adeeb](https://github.com/GoodMoneyger/chemican_components/commit/b7adeeb846b86aef3a4e1fae484f21fd66eb8410))
* **deps:** bump fast-uri from 3.1.5 to 3.1.7 ([a5abebb](https://github.com/GoodMoneyger/chemican_components/commit/a5abebb3f614741c185e64fc0d46079721865f6c))
* **deps:** Sync package-lock with package.json ([7bdcb46](https://github.com/GoodMoneyger/chemican_components/commit/7bdcb468a204940fcbb57d39903ab08a098a6438))

## [1.9.1](https://github.com/GoodMoneyger/chemican_components/compare/v1.9.0...v1.9.1) (2026-08-19)

### Refactoring

* **MultiSelect:** enhance component to be more flexible ([#170](https://github.com/GoodMoneyger/chemican_components/issues/170)) ([bc42ddf](https://github.com/GoodMoneyger/chemican_components/commit/bc42ddf943f8d0881e6a4edc6e17681204efeca6))

## [1.9.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.8.0...v1.9.0) (2026-08-18)

### Features

* **Badge:** Add autofill intent ([57675ad](https://github.com/GoodMoneyger/chemican_components/commit/57675ad6aecaf1d876e506af304817293e77ee31))
* **textlink:** Add disabled state and inverse intent ([635368a](https://github.com/GoodMoneyger/chemican_components/commit/635368a7e57d180eade53174ba1b536e419c7e0d))

### CI

* Fix vulnerability and use node 24 throughout ([26b62d2](https://github.com/GoodMoneyger/chemican_components/commit/26b62d247be21d4e9da3a8da41afbd8607e3312c))

## [1.8.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.7.0...v1.8.0) (2026-08-06)

### Features

* **general:** Re-export Radix Slot for consuming apps ([e3159b8](https://github.com/GoodMoneyger/chemican_components/commit/e3159b81cf36b30874fdbbb691aa7f07327229c8))

### Bug Fixes

* **util:** Register custom z-index tokens with tailwind-merge ([d43cc58](https://github.com/GoodMoneyger/chemican_components/commit/d43cc583654f09cdbf30da9ec11ffa9c80736cd0))

### Build

* **deps:** Bump conventionalcommits preset to v10 for release-it ([e311146](https://github.com/GoodMoneyger/chemican_components/commit/e3111461c02c74e0641ff73045f6405dda8a079e))
* **deps:** Fix vulnerabilities ([46d9be0](https://github.com/GoodMoneyger/chemican_components/commit/46d9be0a919b53a5a657c20e66385375783a3c81))
* **deps:** Fix vulnerabilities via npm audit fix ([8bb87d3](https://github.com/GoodMoneyger/chemican_components/commit/8bb87d3a839810a46b30260d0f91d900172aae22))

## [1.7.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.6.0...v1.7.0) (2026-08-04)

### Features

* **sidenavigation:** Make side navigation width themable via CSS variables ([4328105](https://github.com/GoodMoneyger/chemican_components/commit/43281050a82c57aeb8f243bfaf1175211b3b0bb3))
* **sidenavigation:** Provide CSS fallback for --cc-side-navigation-width ([e8e67de](https://github.com/GoodMoneyger/chemican_components/commit/e8e67de6e1e9fd1aefb659af6a5ca1951c7e3b7f))

### Bug Fixes

* **sidenavigation:** Scope width selectors and sync data-collapsed ([16dce04](https://github.com/GoodMoneyger/chemican_components/commit/16dce04138d0ddd1e8e523e61330a51e0fdfce11))

### Refactoring

* **sidenavigation:** Drop JS effect for --cc-side-navigation-width ([edd3df9](https://github.com/GoodMoneyger/chemican_components/commit/edd3df9608005b27411a6177e69b4f01b1fe44af))

### Build

* **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([bc3336b](https://github.com/GoodMoneyger/chemican_components/commit/bc3336b48a24558e9cc1b48cc44f507e71c53b63))
* **deps:** bump ip-address from 10.2.0 to 10.4.0 ([9ac25df](https://github.com/GoodMoneyger/chemican_components/commit/9ac25df4114e0425b0767974bed6978b9f3c1109))
* **deps:** bump postcss from 8.5.14 to 8.5.25 ([59571bb](https://github.com/GoodMoneyger/chemican_components/commit/59571bb1f9ca6d58bbf724a9e14a576f0d457e1c))
* **deps:** bump tar from 7.5.20 to 7.5.22 ([c354f4d](https://github.com/GoodMoneyger/chemican_components/commit/c354f4d05bf8eafc0d272364664cd458e8f18cb7))
* **deps:** bump undici, @release-it/conventional-changelog and release-it ([ea16f72](https://github.com/GoodMoneyger/chemican_components/commit/ea16f72edf5a730858fa083d070239b7b375167a))

## [1.6.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.5.0...v1.6.0) (2026-07-27)

### Features

* **Breadcrumbs:** Add linkComponent prop for custom link rendering ([51b24da](https://github.com/GoodMoneyger/chemican_components/commit/51b24daf1ef7f04bc910031916980233c6fc9c72))
* **Tag:** Add asChild prop to render tags as links ([209fc96](https://github.com/GoodMoneyger/chemican_components/commit/209fc968fd22533289b4624228f226e273664a99))

### Bug Fixes

* **FileUploader:** [V2QA-283] Correct layout and dropzone ([#155](https://github.com/GoodMoneyger/chemican_components/issues/155)) ([4ff93a5](https://github.com/GoodMoneyger/chemican_components/commit/4ff93a5e1f2ef376836a0b666819cf0106241b7f))
* **MultiSelect:** Show no-options message instead of select-all when empty ([45eb68d](https://github.com/GoodMoneyger/chemican_components/commit/45eb68d0f570b495e08440f7f022f7b75680caac))

### Refactoring

* **Breadcrumbs:** Replace linkComponent with per-item asChild ([2cf786c](https://github.com/GoodMoneyger/chemican_components/commit/2cf786c4dc7981701dfe3914d6b3652d442548e3))
* **Dialog:** [V2QA-258] Make it it fit the viewport height ([#158](https://github.com/GoodMoneyger/chemican_components/issues/158)) ([9a71836](https://github.com/GoodMoneyger/chemican_components/commit/9a71836fccc6a1ccfe22e0451daf2729bb6c435a))

### Build

* **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([6514f12](https://github.com/GoodMoneyger/chemican_components/commit/6514f12452da586668458863565bb79cce493fdb))
* **deps:** bump lodash, @figma/code-connect and @microsoft/api-extractor ([d844d66](https://github.com/GoodMoneyger/chemican_components/commit/d844d6630bb73bf8622a93915bce7b5c0c803d9e))
* **deps:** bump tar from 7.5.16 to 7.5.20 ([0590b9a](https://github.com/GoodMoneyger/chemican_components/commit/0590b9ae3320db494a9d8a1193984bb167ae30d8))
* **deps:** bump undici and release-it ([7210e46](https://github.com/GoodMoneyger/chemican_components/commit/7210e467857a0dc90538ba6dd09253b7269db45e))

## [1.5.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.3.0...v1.5.0) (2026-07-21)

### Features

* **dev:** Add global theme switcher to Storybook toolbar ([023a6dd](https://github.com/GoodMoneyger/chemican_components/commit/023a6dd280c214c9fca2fbdea929d634cc7ad384))
* **multiselect:** Add maxDisplayedOptions to truncate long lists ([#141](https://github.com/GoodMoneyger/chemican_components/issues/141)) ([a7aed78](https://github.com/GoodMoneyger/chemican_components/commit/a7aed78e1ea39d4bd1b90eb482b1b999a0b6438e))
* **Select:** Add fullWidthOptions props ([#142](https://github.com/GoodMoneyger/chemican_components/issues/142)) ([62389ce](https://github.com/GoodMoneyger/chemican_components/commit/62389ce32942c5b04d6fa57d9ae7296434c102b8))

### Bug Fixes

* **Datepicker:** Correct package version ([008547f](https://github.com/GoodMoneyger/chemican_components/commit/008547fa1ad3c8feea800487bac8ff65ade29433))
* **Datepicker:** Have the minDate and maxDate define the year boundaries ([#150](https://github.com/GoodMoneyger/chemican_components/issues/150)) ([9cb5548](https://github.com/GoodMoneyger/chemican_components/commit/9cb5548071640f09cf29685f73f3f1870051dd6d))
* **multiple:** Replace hardcoded green tokens with semantic theme-aware tokens ([6b383f0](https://github.com/GoodMoneyger/chemican_components/commit/6b383f091e9739721a26cab67b1d0545f8347c0e))
* **Switch:** Make thumb visible in disabled unchecked state ([7c79b5f](https://github.com/GoodMoneyger/chemican_components/commit/7c79b5fbac6777175b0d478eff2aa8c19ffbc705))
* **Table:** Add proper z-index for table header stickiness ([#148](https://github.com/GoodMoneyger/chemican_components/issues/148)) ([eab021a](https://github.com/GoodMoneyger/chemican_components/commit/eab021a3aef681d0c762576299ee64e83d019648))

### Build

* **deps-dev:** bump js-yaml from 4.1.1 to 4.2.0 ([0d1ddc9](https://github.com/GoodMoneyger/chemican_components/commit/0d1ddc963206a40835871f9eff14d9a7e044c021))
* **deps:** bump form-data from 4.0.4 to 4.0.6 ([76f01a7](https://github.com/GoodMoneyger/chemican_components/commit/76f01a7ff14b808960a1f7423f2744702f50e6b9))
* **deps:** bump tar from 7.5.11 to 7.5.16 ([d47bb46](https://github.com/GoodMoneyger/chemican_components/commit/d47bb46fe5fb548e3cbc06d3d714602dd2f26b15))
* **deps:** bump ws from 8.20.1 to 8.21.0 ([f3c3c41](https://github.com/GoodMoneyger/chemican_components/commit/f3c3c41005ef7b79d965aaf666a09d84657c314e))

## [1.3.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.2.0...v1.3.0) (2026-05-27)

### Features

* **Icon:** Add custom resize-icon ([#138](https://github.com/GoodMoneyger/chemican_components/issues/138)) ([69b6c4c](https://github.com/GoodMoneyger/chemican_components/commit/69b6c4c1c9821ac635c1d01aa715f605be15b159))

## [1.2.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.1.0...v1.2.0) (2026-05-25)

### Features

* **select:** Add search bar for selects with many options ([8f6bb91](https://github.com/GoodMoneyger/chemican_components/commit/8f6bb91ca890d11c561e918abad8cecdbe2b99f5))

### Bug Fixes

* **multiple:** Improve content overflow handling in dropdown components ([6b6adb6](https://github.com/GoodMoneyger/chemican_components/commit/6b6adb63602a5456c11f126b4fee975718a5755f))
* **select:** Hide filtered options via className and add searchThreshold prop ([49a29f1](https://github.com/GoodMoneyger/chemican_components/commit/49a29f1c2f129522b5dcb8ce10a459214906abee))

## [1.1.0](https://github.com/GoodMoneyger/chemican_components/compare/v1.0.0...v1.1.0) (2026-05-20)

### Features

* **SegmentedControl:** Create a new component ([#135](https://github.com/GoodMoneyger/chemican_components/issues/135)) ([05bdc51](https://github.com/GoodMoneyger/chemican_components/commit/05bdc5124bdfb19b2e8ea6d4250d402c9b57b7c1))

### Build

* **deps:** bump brace-expansion from 5.0.5 to 5.0.6 ([99972a2](https://github.com/GoodMoneyger/chemican_components/commit/99972a2670211185999d5cc22902fcc48586f75c))
* **deps:** bump ws from 8.18.3 to 8.20.1 ([6e427db](https://github.com/GoodMoneyger/chemican_components/commit/6e427db5bd3f19235e1dd5badacc369fc684af43))
