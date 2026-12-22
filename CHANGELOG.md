## [2.1.1](https://github.com/todoist/cli-core/compare/v2.1.0...v2.1.1) (2026-12-22)

### Bug Fixes

* **deps:** update dependency @napi-rs/keyring to v2.1.3 ([#211](https://github.com/todoist/cli-core/issues/211)) ([2e0091b](https://github.com/todoist/cli-core/commit/2e0091b31fbded3802429bc030d609bc92421ad8))

## [2.1.0](https://github.com/todoist/cli-core/compare/v2.0.3...v2.1.0) (2026-12-03)

### Features

* add requireConfirmation, previewUnlessConfirmed and printDryRun ([#198](https://github.com/todoist/cli-core/issues/198)) ([368d0c2](https://github.com/todoist/cli-core/commit/368d0c28a2bf2c7fa0106af10cf4aba4fea98890))

## [2.0.3](https://github.com/todoist/cli-core/compare/v2.0.2...v2.0.3) (2026-11-26)

### Bug Fixes

* **auth:** store access and refresh tokens in one keychain item ([#190](https://github.com/todoist/cli-core/issues/190)) ([b30e6b6](https://github.com/todoist/cli-core/commit/b30e6b61af922e0d6e6d4a15c04342f437975246))

## [2.0.2](https://github.com/todoist/cli-core/compare/v2.0.1...v2.0.2) (2026-11-25)

### Bug Fixes

* **auth:** wait out a concurrent refresh until its lock goes stale ([#189](https://github.com/todoist/cli-core/issues/189)) ([675865e](https://github.com/todoist/cli-core/commit/675865eb967102e346360c76648535a0630a8320))

## [2.0.1](https://github.com/todoist/cli-core/compare/v2.0.0...v2.0.1) (2026-11-23)

### Bug Fixes

* **auth:** pass the granted scope to validateToken ([#187](https://github.com/todoist/cli-core/issues/187)) ([8ae3f77](https://github.com/todoist/cli-core/commit/8ae3f770ca9ef1d38939e19a4a0c6c3d4851a413))

## [2.0.0](https://github.com/todoist/cli-core/compare/v1.10.2...v2.0.0) (2026-11-11)

### ⚠ BREAKING CHANGES

* the package is now published as @todoist/cli-core; replace
@doist/cli-core with @todoist/cli-core in dependencies and imports.

### Features

* release @todoist/cli-core as a new major version ([#180](https://github.com/todoist/cli-core/issues/180)) ([5cf64e7](https://github.com/todoist/cli-core/commit/5cf64e7c191f32435f148a35800b053b4cc082d9))

## [1.10.2](https://github.com/todoist/cli-core/compare/v1.10.1...v1.10.2) (2026-11-11)

### Bug Fixes

* publish as @todoist/cli-core ([#179](https://github.com/todoist/cli-core/issues/179)) ([e876691](https://github.com/todoist/cli-core/commit/e876691cc5eea9ec569ee304dfdcb179f4c7e7a5))

## [1.10.1](https://github.com/todoist/cli-core/compare/v1.10.0...v1.10.1) (2026-11-11)

### Bug Fixes

* **ci:** use the todoist GitHub org after the rename ([#178](https://github.com/todoist/cli-core/issues/178)) ([d1126cf](https://github.com/todoist/cli-core/commit/d1126cffa3e26ecebf45e707d6f5201076fe3d6e))

## [1.10.0](https://github.com/Doist/cli-core/compare/v1.9.0...v1.10.0) (2026-11-10)

### Features

* send the AI coding agent running the CLI as cli-agent ([#177](https://github.com/Doist/cli-core/issues/177)) ([64c6168](https://github.com/Doist/cli-core/commit/64c6168998db7c8b59946ba9969cf72df0209440))

## [1.9.0](https://github.com/Doist/cli-core/compare/v1.8.0...v1.9.0) (2026-11-10)

### Features

* add createUsageTracking for shared CLI request headers ([#176](https://github.com/Doist/cli-core/issues/176)) ([87a474c](https://github.com/Doist/cli-core/commit/87a474c647cab2eb1014141097dde040ccf28820))

## [1.8.0](https://github.com/Doist/cli-core/compare/v1.7.2...v1.8.0) (2026-11-07)

### Features

* add readStdin and the mockStdin test helper ([#172](https://github.com/Doist/cli-core/issues/172)) ([b33174d](https://github.com/Doist/cli-core/commit/b33174d458f2a774e8277f2ae965d45c016a9ac6))

## [1.7.2](https://github.com/Doist/cli-core/compare/v1.7.1...v1.7.2) (2026-10-24)

### Bug Fixes

* **auth:** keep plaintext credentials in plaintext across silent refresh ([#157](https://github.com/Doist/cli-core/issues/157)) ([6001b63](https://github.com/Doist/cli-core/commit/6001b63edf4265e752ec36d078396c0555443f7f)), closes [#155](https://github.com/Doist/cli-core/issues/155)
* **auth:** require Secret Service on Linux instead of the session keyring ([#158](https://github.com/Doist/cli-core/issues/158)) ([f27add1](https://github.com/Doist/cli-core/commit/f27add16c0a6802331c17d031cc9b5d6917d9e7c)), closes [Doist/todoist-cli#577](https://github.com/Doist/todoist-cli/issues/577)

## [1.7.1](https://github.com/Doist/cli-core/compare/v1.7.0...v1.7.1) (2026-10-24)

### Bug Fixes

* **deps:** update dependency chalk to v6 ([#106](https://github.com/Doist/cli-core/issues/106)) ([a973bc8](https://github.com/Doist/cli-core/commit/a973bc8ece14ea316734545fdf63d0881cf3bb44))

## [1.7.0](https://github.com/Doist/cli-core/compare/v1.6.0...v1.7.0) (2026-09-24)

### Features

* **extensions:** add the extension framework subpath ([#141](https://github.com/Doist/cli-core/issues/141)) ([b471735](https://github.com/Doist/cli-core/commit/b4717350bccdf88930cca61546b977cee3001dcb))

## [1.6.0](https://github.com/Doist/cli-core/compare/v1.5.0...v1.6.0) (2026-09-16)

### Features

* **auth:** opt-in refresh before `token` / `status` print ([#135](https://github.com/Doist/cli-core/issues/135)) ([4d2e089](https://github.com/Doist/cli-core/commit/4d2e0892ba7d7cd76eabd8854043cfcc19cd46ab))

## [1.5.0](https://github.com/Doist/cli-core/compare/v1.4.0...v1.5.0) (2026-09-09)

### Features

* **update:** let a CLI pin the npm dist-tag it updates from ([#129](https://github.com/Doist/cli-core/issues/129)) ([0dbb394](https://github.com/Doist/cli-core/commit/0dbb3949983fbf0f1698753ab74feeb758d65f8d))

## [1.4.0](https://github.com/Doist/cli-core/compare/v1.3.0...v1.4.0) (2026-08-27)

### Features

* add ids-only output support ([#121](https://github.com/Doist/cli-core/issues/121)) ([43eaf80](https://github.com/Doist/cli-core/commit/43eaf8050939078aaa76f9ba9b76a49f1a2c1f41))

## [1.3.0](https://github.com/Doist/cli-core/compare/v1.2.0...v1.3.0) (2026-08-27)

### Features

* **auth:** support RFC 8707 resource indicators on the PKCE provider ([#120](https://github.com/Doist/cli-core/issues/120)) ([deea470](https://github.com/Doist/cli-core/commit/deea470671eb1f05688fc9ffae1bd4241358217e))

## [1.2.0](https://github.com/Doist/cli-core/compare/v1.1.0...v1.2.0) (2026-08-15)

### Features

* auth/pkce - allow extra token request params ([#114](https://github.com/Doist/cli-core/issues/114)) ([f6922f6](https://github.com/Doist/cli-core/commit/f6922f6eeaa4c0da4b6272233758cade026151fa))

## [1.1.0](https://github.com/Doist/cli-core/compare/v1.0.1...v1.1.0) (2026-07-29)

### Features

* **auth:** add credential storage policies ([#105](https://github.com/Doist/cli-core/issues/105)) ([68f0f7e](https://github.com/Doist/cli-core/commit/68f0f7e98120fc2ab237dc37ced7ea7b36266069))

## [1.0.1](https://github.com/Doist/cli-core/compare/v1.0.0...v1.0.1) (2026-07-22)

### Bug Fixes

* **deps:** update dependency yocto-spinner to v1.2.2 ([#98](https://github.com/Doist/cli-core/issues/98)) ([c865d9d](https://github.com/Doist/cli-core/commit/c865d9d7e8827d9f9b5979361c33c4a54084da64))

## [1.0.0](https://github.com/Doist/cli-core/compare/v0.26.2...v1.0.0) (2026-07-16)

### ⚠ BREAKING CHANGES

* require node >=24, test on 24 & 26, support npm >=11 (#92)

### Features

* require node >=24, test on 24 & 26, support npm >=11 ([#92](https://github.com/Doist/cli-core/issues/92)) ([c0dcb38](https://github.com/Doist/cli-core/commit/c0dcb38d2e33333cf46798c48b3373825f11b559))

## [0.26.2](https://github.com/Doist/cli-core/compare/v0.26.1...v0.26.2) (2026-07-16)

### Bug Fixes

* accept partial versions in parseVersion ([#93](https://github.com/Doist/cli-core/issues/93)) ([5db884e](https://github.com/Doist/cli-core/commit/5db884e8526ebb993e2e5de292c6acaee5ec5587))

## [0.26.1](https://github.com/Doist/cli-core/compare/v0.26.0...v0.26.1) (2026-07-14)

### Bug Fixes

* **deps:** update dependency yocto-spinner to v1.2.1 ([#85](https://github.com/Doist/cli-core/issues/85)) ([9c8e111](https://github.com/Doist/cli-core/commit/9c8e111c4a3cfa3fcb21b0ce18d3f1c43cd4d0d2))

## [0.26.0](https://github.com/Doist/cli-core/compare/v0.25.1...v0.26.0) (2026-06-18)

### Features

* **auth:** Add auth refresh-token view command ([#76](https://github.com/Doist/cli-core/issues/76)) ([48d7248](https://github.com/Doist/cli-core/commit/48d7248b51130ce348682a1967da819ba637667d))

## [0.25.1](https://github.com/Doist/cli-core/compare/v0.25.0...v0.25.1) (2026-06-05)

### Bug Fixes

* **auth:** caret-escape cmd metacharacters when opening the browser on WSL ([#61](https://github.com/Doist/cli-core/issues/61)) ([9abcfea](https://github.com/Doist/cli-core/commit/9abcfea502babb0fc78d564723f15939534d09d1))

## [0.25.0](https://github.com/Doist/cli-core/compare/v0.24.0...v0.25.0) (2026-06-05)

### Features

* **auth:** add resource indicator, refresh, and client caching to DCR provider ([#60](https://github.com/Doist/cli-core/issues/60)) ([0db0cf3](https://github.com/Doist/cli-core/commit/0db0cf3e9258d5c2c31e877619e90cbfb9fd407f))

## [0.24.0](https://github.com/Doist/cli-core/compare/v0.23.0...v0.24.0) (2026-05-24)

### Features

* **testing:** publish shared test helpers + fixtures via ./testing ([#49](https://github.com/Doist/cli-core/issues/49)) ([44b38e9](https://github.com/Doist/cli-core/commit/44b38e9ed9ce47af26942fe9bd435c75a9ef463e))

## [0.23.0](https://github.com/Doist/cli-core/compare/v0.22.0...v0.23.0) (2026-05-23)

### Features

* **auth:** add account current/remove Commander attachers ([#46](https://github.com/Doist/cli-core/issues/46)) ([294f1fe](https://github.com/Doist/cli-core/commit/294f1fe64c5b165e0c9acf09665b8ef58bcec940))

## [0.22.0](https://github.com/Doist/cli-core/compare/v0.21.0...v0.22.0) (2026-05-23)

### Features

* **auth:** add account list/use Commander attachers ([#45](https://github.com/Doist/cli-core/issues/45)) ([190770c](https://github.com/Doist/cli-core/commit/190770c31418375df3b2a094cd56b68bf5ec3138))

## [0.21.0](https://github.com/Doist/cli-core/compare/v0.20.1...v0.21.0) (2026-05-22)

### Features

* **update:** detect Homebrew installs and upgrade via brew ([#44](https://github.com/Doist/cli-core/issues/44)) ([a532a41](https://github.com/Doist/cli-core/commit/a532a41af79bfb2e7cf1f2d2b9c387d8592dea79))

## [0.20.1](https://github.com/Doist/cli-core/compare/v0.20.0...v0.20.1) (2026-05-21)

### Bug Fixes

* **auth:** send DCR HTTP Basic credentials raw, not form-url-encoded ([#43](https://github.com/Doist/cli-core/issues/43)) ([97a626a](https://github.com/Doist/cli-core/commit/97a626a69a52761117e70fccc7049d24ad001937))

## [0.20.0](https://github.com/Doist/cli-core/compare/v0.19.0...v0.20.0) (2026-05-21)

### Features

* **auth:** add createDcrProvider for RFC 7591 dynamic client registration ([#31](https://github.com/Doist/cli-core/issues/31)) ([dd34551](https://github.com/Doist/cli-core/commit/dd34551d7f27df83ecd4a0aa888ec079af2007a0))

## [0.19.0](https://github.com/Doist/cli-core/compare/v0.18.0...v0.19.0) (2026-05-21)

### Features

* **auth:** silent refresh helper + PKCE refreshToken via oauth4webapi ([#39](https://github.com/Doist/cli-core/issues/39)) ([45e4f22](https://github.com/Doist/cli-core/commit/45e4f22a27705e45b9eec2d091be2f11160665ee)), closes [refresh.test.ts#propagates](https://github.com/Doist/refresh.test.ts/issues/propagates)

## [0.18.0](https://github.com/Doist/cli-core/compare/v0.17.0...v0.18.0) (2026-05-19)

### Features

* **auth:** two-phase migrate write for the bundle-shape contract ([#38](https://github.com/Doist/cli-core/issues/38)) ([9cf5e9c](https://github.com/Doist/cli-core/commit/9cf5e9caaed30ec0a989a026bf5b00f6815a2512))

## [0.17.0](https://github.com/Doist/cli-core/compare/v0.16.1...v0.17.0) (2026-05-19)

### Features

* **auth:** add TokenBundle storage contract to TokenStore ([#37](https://github.com/Doist/cli-core/issues/37)) ([6513aaa](https://github.com/Doist/cli-core/commit/6513aaa8b6222eb421239f6e41ec63b12cf946e9))

## [0.16.1](https://github.com/Doist/cli-core/compare/v0.16.0...v0.16.1) (2026-05-16)

### Bug Fixes

* **auth:** open browser on WSL via cmd.exe; always surface URL ([#29](https://github.com/Doist/cli-core/issues/29)) ([4ac2824](https://github.com/Doist/cli-core/commit/4ac282474ca8a5f5cde1fe690b1a2bca7fcd5be1))

## [0.16.0](https://github.com/Doist/cli-core/compare/v0.15.0...v0.16.0) (2026-05-16)

### Features

* **auth:** add migrateLegacyAuth helper ([#28](https://github.com/Doist/cli-core/issues/28)) ([cd7baee](https://github.com/Doist/cli-core/commit/cd7baeebdb9b3dfc5909862a0af7ae5bfee17723))

## [0.15.0](https://github.com/Doist/cli-core/compare/v0.14.0...v0.15.0) (2026-05-16)

### Features

* **auth:** add createKeyringTokenStore (multi-account) ([#27](https://github.com/Doist/cli-core/issues/27)) ([adc07d1](https://github.com/Doist/cli-core/commit/adc07d1830657471bc945a5b2a5599f81a066ee3))

## [0.14.0](https://github.com/Doist/cli-core/compare/v0.13.0...v0.14.0) (2026-05-16)

### Features

* **auth:** tolerate AUTH_STORE_READ_FAILED in logout --user ([#26](https://github.com/Doist/cli-core/issues/26)) ([23652bc](https://github.com/Doist/cli-core/commit/23652bcb436fda917bc10aba99918ce1503786b6))

## [0.13.0](https://github.com/Doist/cli-core/compare/v0.12.0...v0.13.0) (2026-05-16)

### Features

* **auth:** add createSecureStore keyring primitive (1/4) ([#25](https://github.com/Doist/cli-core/issues/25)) ([30bcbd7](https://github.com/Doist/cli-core/commit/30bcbd7e49aede98d0777424169324af03f56eaf))

## [0.12.0](https://github.com/Doist/cli-core/compare/v0.11.0...v0.12.0) (2026-05-14)

### Features

* **auth:** multi-user TokenStore contract ([#23](https://github.com/Doist/cli-core/issues/23)) ([f83310a](https://github.com/Doist/cli-core/commit/f83310a3dec62636884dab6bea2aed3c89aab502))

## [0.11.0](https://github.com/Doist/cli-core/compare/v0.10.0...v0.11.0) (2026-05-12)

### Features

* **auth:** add revokeToken hook to attachLogoutCommand ([#21](https://github.com/Doist/cli-core/issues/21)) ([c7febdd](https://github.com/Doist/cli-core/commit/c7febdd85bbd766496df36d7c9b94eba0265d40e))

### Bug Fixes

* **deps:** update dependency yocto-spinner to v1.2.0 ([#20](https://github.com/Doist/cli-core/issues/20)) ([a15c2ed](https://github.com/Doist/cli-core/commit/a15c2edc8dc84e929ddb8fd19d836083528b10d7))

## [0.10.0](https://github.com/Doist/cli-core/compare/v0.9.0...v0.10.0) (2026-05-12)

### Features

* **auth:** add logout/status/token-view Commander attachers ([#16](https://github.com/Doist/cli-core/issues/16)) ([b7e5385](https://github.com/Doist/cli-core/commit/b7e538543e11c667da6c13938a83eca00836fd88))

## [0.9.0](https://github.com/Doist/cli-core/compare/v0.8.0...v0.9.0) (2026-05-09)

### Features

* **auth:** add attachLoginCommand Commander helper ([#13](https://github.com/Doist/cli-core/issues/13)) ([bb921b8](https://github.com/Doist/cli-core/commit/bb921b83cee128c627bf7c318a016ef4a3b85582))

## [0.8.0](https://github.com/Doist/cli-core/compare/v0.7.1...v0.8.0) (2026-05-09)

### Features

* **auth:** extract OAuth login runtime into ./auth subpath ([#12](https://github.com/Doist/cli-core/issues/12)) ([d402f02](https://github.com/Doist/cli-core/commit/d402f02d45237245259df753dbc8a97e0c7791e8))

## [0.7.1](https://github.com/Doist/cli-core/compare/v0.7.0...v0.7.1) (2026-05-09)

### Bug Fixes

* **update:** drop install-v1 Accept header on dist-tag fetch ([#10](https://github.com/Doist/cli-core/issues/10)) ([4a7b36f](https://github.com/Doist/cli-core/commit/4a7b36f0996479af5c080638dba65a6cd6dd7e56))

## [0.7.0](https://github.com/Doist/cli-core/compare/v0.6.0...v0.7.0) (2026-05-09)

### Features

* add registerUpdateCommand to ./commands subpath ([#9](https://github.com/Doist/cli-core/issues/9)) ([17c6dc7](https://github.com/Doist/cli-core/commit/17c6dc74cd180ddcdb3e30bf2395ad3db05fe5c9))

## [0.6.0](https://github.com/Doist/cli-core/compare/v0.5.0...v0.6.0) (2026-05-09)

### Features

* add ./markdown and ./commands subpaths (optional peer-dep extractions) ([#8](https://github.com/Doist/cli-core/issues/8)) ([6b2ad9d](https://github.com/Doist/cli-core/commit/6b2ad9d5a23b5d1d9ae83a2272e959e927a82d40))

## [0.5.0](https://github.com/Doist/cli-core/compare/v0.4.0...v0.5.0) (2026-05-08)

### Features

* add global args parser + factories ([#7](https://github.com/Doist/cli-core/issues/7)) ([419243e](https://github.com/Doist/cli-core/commit/419243e8543f180e15a2f6efe91d99a4c93bee40))

## [0.4.0](https://github.com/Doist/cli-core/compare/v0.3.0...v0.4.0) (2026-05-08)

### Features

* add printEmpty + describeEmptyMachineOutput helpers ([#6](https://github.com/Doist/cli-core/issues/6)) ([2c0a74e](https://github.com/Doist/cli-core/commit/2c0a74e7874ef47184a071f9fc15f22f254ca20a))

## [0.3.0](https://github.com/Doist/cli-core/compare/v0.2.0...v0.3.0) (2026-05-06)

### Features

* add createSpinner factory ([#5](https://github.com/Doist/cli-core/issues/5)) ([7092427](https://github.com/Doist/cli-core/commit/70924271385bb9ad2009a0d56df5a8768c9943f7))

## [0.2.0](https://github.com/Doist/cli-core/compare/v0.1.0...v0.2.0) (2026-05-06)

### Features

* bake cli-core codes into CliError, add CliErrorCode aggregator ([#4](https://github.com/Doist/cli-core/issues/4)) ([8c0d959](https://github.com/Doist/cli-core/commit/8c0d95987db3b35b1715cd72eb603cbb99420211))

## [0.1.0](https://github.com/Doist/cli-core/compare/v0.0.1...v0.1.0) (2026-05-06)

### Features

- add CliError + config file I/O helpers ([#1](https://github.com/Doist/cli-core/issues/1)) ([8daf2d1](https://github.com/Doist/cli-core/commit/8daf2d1f67f44f91713ffc2192b681704fa86d88))
- add terminal detection + JSON/NDJSON formatters ([#2](https://github.com/Doist/cli-core/issues/2)) ([f2bfde8](https://github.com/Doist/cli-core/commit/f2bfde8ff3a2a41eb402acc49223980c5d4be393))
