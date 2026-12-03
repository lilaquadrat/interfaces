# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.5.0](https://github.com/lilaquadrat/interfaces/compare/v2.4.1...v2.5.0) (2026-12-03)


### Features

* **CustomerPerson:** add the chat access flag ([3e3c66e](https://github.com/lilaquadrat/interfaces/commit/3e3c66e3f337e1db2b9fc8cc953621b461b1832a))
* **Project:** add the offline flag ([b810e54](https://github.com/lilaquadrat/interfaces/commit/b810e54704b61f1f38d44f8eafea0e69368e6406))

### [2.4.1](https://github.com/lilaquadrat/interfaces/compare/v2.4.0...v2.4.1) (2026-11-30)


### Bug Fixes

* **package:** ship lib in the published tarball ([3b21700](https://github.com/lilaquadrat/interfaces/commit/3b217008ee60f6393314ac46084225b9e44ad5e0))

## [2.4.0](https://github.com/lilaquadrat/interfaces/compare/v2.3.0...v2.4.0) (2026-11-30)


### Features

* add list participant state settings ([4e9734c](https://github.com/lilaquadrat/interfaces/commit/4e9734ce32b3075ab472f15748f0738a08a7a362))

## [2.3.0](https://github.com/lilaquadrat/interfaces/compare/v2.2.1...v2.3.0) (2026-11-23)


### Features

* add list links, entry list views and chat endpoints ([583d046](https://github.com/lilaquadrat/interfaces/commit/583d046b0e79f61df8b6654dca62e2d19ba1db88))

### [2.2.1](https://github.com/lilaquadrat/interfaces/compare/v2.2.0...v2.2.1) (2026-11-16)

## [2.2.0](https://github.com/lilaquadrat/interfaces/compare/v2.1.0...v2.2.0) (2026-11-16)


### Features

* **keycloak:** add admin client, client urls and realm types ([d393285](https://github.com/lilaquadrat/interfaces/commit/d393285b5e2913c4560e39160c1c23594999d00f))

## [2.1.0](https://github.com/lilaquadrat/interfaces/compare/v2.0.0...v2.1.0) (2026-11-11)


### Features

* **design:** address designs by id and name ([80c900d](https://github.com/lilaquadrat/interfaces/commit/80c900d7efec0fb24b3efc658c70545588e76423))

## [2.0.0](https://github.com/lilaquadrat/interfaces/compare/v1.57.0...v2.0.0) (2026-11-09)


### ⚠ BREAKING CHANGES

* **interfaces:** Project.license is now string[] and Project.id is required;
RenderContext now extends WorkingContext, so its endpoint, project and the
per-render fields moved to the shared base.

### Features

* **interfaces:** add shared studio types and environment, project and render contracts ([6a3aaa5](https://github.com/lilaquadrat/interfaces/commit/6a3aaa5e073de00ca14dee8e10f0f6eeb7b2ddfb))

## [1.57.0](https://github.com/lilaquadrat/interfaces/compare/v1.56.0...v1.57.0) (2026-10-29)


### Features

* **Shift:** add plan state and list plan name interfaces ([98e9446](https://github.com/lilaquadrat/interfaces/commit/98e9446858a1e9f8febdd0b371bb528f1ebf4122))
* **Tracker:** add time tracking project and shift booking interfaces ([dd93c2d](https://github.com/lilaquadrat/interfaces/commit/dd93c2d24aa671745bea7b74362d8bb3d8eefe24))
* **Tracker:** add tracker route params and query interfaces ([f48826a](https://github.com/lilaquadrat/interfaces/commit/f48826a761c7995258eb3aa2c70fdd921ee6af52))

## [1.56.0](https://github.com/lilaquadrat/interfaces/compare/v1.55.0...v1.56.0) (2026-10-21)


### Features

* **Shift:** add shift plan summary interface ([f3f8d91](https://github.com/lilaquadrat/interfaces/commit/f3f8d91f7527239a0cb55cd463757ebfb5c4d9ec))

## [1.55.0](https://github.com/lilaquadrat/interfaces/compare/v1.54.0...v1.55.0) (2026-10-19)


### Features

* **Shift:** add planning scope and plan coverage interfaces ([c85f505](https://github.com/lilaquadrat/interfaces/commit/c85f5054eb3c002142f06aae0f780a4162a6ed6f))

## [1.54.0](https://github.com/lilaquadrat/interfaces/compare/v1.53.1...v1.54.0) (2026-10-13)


### Features

* **Customers:** allow the changeStructures action ([177207a](https://github.com/lilaquadrat/interfaces/commit/177207ae117723909003f58e60defedd4f5f192f))
* **History:** add history seen marker and change types ([6b1d09c](https://github.com/lilaquadrat/interfaces/commit/6b1d09c7732c87fcbc61980d2442790d401078cd))
* **PaymentProvider:** add provider product and category external product flag ([1fae4e7](https://github.com/lilaquadrat/interfaces/commit/1fae4e74fb6a19fb3e1c5bdb03360cec193c7ae9))
* **Shift:** add shift planning and employee absence interfaces ([cfb61fd](https://github.com/lilaquadrat/interfaces/commit/cfb61fd8ed304da93b7109a225f8e31ab8f2248e))
* **Shift:** rework planning around work areas, plan days and structure conditions ([90668de](https://github.com/lilaquadrat/interfaces/commit/90668deef55b64a0ee81c9d0129b939248b7fc23))

### [1.53.1](https://github.com/lilaquadrat/interfaces/compare/v1.53.0...v1.53.1) (2026-10-04)

## [1.53.0](https://github.com/lilaquadrat/interfaces/compare/v1.52.0...v1.53.0) (2026-10-02)


### Features

* **List:** add opt-in participants.selfService flag ([84cfc4b](https://github.com/lilaquadrat/interfaces/commit/84cfc4b764c80f27712649d80b53eb5c223b205d))

## [1.52.0](https://github.com/lilaquadrat/interfaces/compare/v1.51.1...v1.52.0) (2026-10-02)


### Features

* **customers:** add member profile update type and history origin ([7b4cae2](https://github.com/lilaquadrat/interfaces/commit/7b4cae203862369a8a1a7a53ba105bc6ab74af42))
* **ListParticipants:** add canceled state for member withdrawals ([a684c8f](https://github.com/lilaquadrat/interfaces/commit/a684c8fde6d30b02242de50be74221d577f24e2a))

### [1.51.1](https://github.com/lilaquadrat/interfaces/compare/v1.51.0...v1.51.1) (2026-10-01)


### Bug Fixes

* **License:** mark fields optional to match persisted contract ([27f6a55](https://github.com/lilaquadrat/interfaces/commit/27f6a55e4b77278826f8e8c4a2f38cf75491a7d4))
* **license:** renamed active to available ([23dd7b0](https://github.com/lilaquadrat/interfaces/commit/23dd7b02cda7c8b43d8ba47833d2444ecca69863))

## [1.51.0](https://github.com/lilaquadrat/interfaces/compare/v1.50.1...v1.51.0) (2026-09-30)


### Features

* **conversations:** add original support customer identity ([48caec1](https://github.com/lilaquadrat/interfaces/commit/48caec1a86469dbbd8227551fec585acb765e39e))

### [1.50.1](https://github.com/lilaquadrat/interfaces/compare/v1.50.0...v1.50.1) (2026-09-25)


### Bug Fixes

* **SupportAvailability:** added missing file ([4e5864e](https://github.com/lilaquadrat/interfaces/commit/4e5864ee38e0312a834a7d48cbae18af56670f35))

## [1.50.0](https://github.com/lilaquadrat/interfaces/compare/v1.49.0...v1.50.0) (2026-09-25)


### Features

* **conversations:** added supportAvailability ([340f1e3](https://github.com/lilaquadrat/interfaces/commit/340f1e3e0b6fbc9f3526845a8492e86fef103ce1))

## [1.49.0](https://github.com/lilaquadrat/interfaces/compare/v1.48.0...v1.49.0) (2026-09-14)


### Features

* **chat:** add conversation message and attachment contracts ([3554030](https://github.com/lilaquadrat/interfaces/commit/35540305e7c99a654af23d0147ce2096e81c0a0d))

## [1.48.0](https://github.com/lilaquadrat/interfaces/compare/v1.47.0...v1.48.0) (2026-08-28)


### Features

* **me:** added lastSeen & connected status ([9256d37](https://github.com/lilaquadrat/interfaces/commit/9256d3765699044a43cf36d7f271966f626d6cea))

## [1.47.0](https://github.com/lilaquadrat/interfaces/compare/v1.46.0...v1.47.0) (2026-08-28)


### Features

* **sla:** add configuration and conversation contracts ([2973218](https://github.com/lilaquadrat/interfaces/commit/2973218714e3fe36c404f6ac09f1679d608cafd4))

## [1.46.0](https://github.com/lilaquadrat/interfaces/compare/v1.45.0...v1.46.0) (2026-07-27)


### Features

* **list:** added location and change date type ([048a889](https://github.com/lilaquadrat/interfaces/commit/048a8890ab260ebb10f3da23420692d407a7ffc5))

## [1.45.0](https://github.com/lilaquadrat/interfaces/compare/v1.44.0...v1.45.0) (2026-07-13)


### Features

* **conversation:** added conversation interface ([8e1e8bc](https://github.com/lilaquadrat/interfaces/commit/8e1e8bc17ed0d95ac8c362df29d0448ff1382e38))

## [1.44.0](https://github.com/lilaquadrat/interfaces/compare/v1.43.0...v1.44.0) (2026-06-05)


### Features

* **limiterplugin:** added whitelist ([c8bda16](https://github.com/lilaquadrat/interfaces/commit/c8bda166841b0fbece56c6c724ca6578ba925de8))

## [1.43.0](https://github.com/lilaquadrat/interfaces/compare/v1.42.0...v1.43.0) (2026-05-28)


### Features

* **files module:** added files module ([348cc88](https://github.com/lilaquadrat/interfaces/commit/348cc886b6d490d8c146d59d3070be231590b1c6))

## [1.42.0](https://github.com/lilaquadrat/interfaces/compare/v1.41.0...v1.42.0) (2026-05-21)


### Features

* **Limiter:** add LimiterTier, LimiterBreach and LimiterPluginOptions interfaces ([8dd392b](https://github.com/lilaquadrat/interfaces/commit/8dd392b10571d8d6c93c523dc3db7c961ddb5e6d))
* **Structure,Storage,Upload:** add file asset binding and member upload metadata ([485a044](https://github.com/lilaquadrat/interfaces/commit/485a044009f281696a6098493dc327cc3d490e23))

## [1.41.0](https://github.com/lilaquadrat/interfaces/compare/v1.40.2...v1.41.0) (2026-04-16)


### Features

* **Publish:** add relatedData property to interface ([530b0a0](https://github.com/lilaquadrat/interfaces/commit/530b0a0fdfc62cbb4c1c683fe6cef21fb808ec1d))

### [1.40.2](https://github.com/lilaquadrat/interfaces/compare/v1.40.1...v1.40.2) (2026-04-14)


### Bug Fixes

* **MailFrom:** correct property name from 'text' to 'txt' in dns object ([38be243](https://github.com/lilaquadrat/interfaces/commit/38be243352808a371a543df32c9375cd77b2900f))

### [1.40.1](https://github.com/lilaquadrat/interfaces/compare/v1.40.0...v1.40.1) (2026-04-14)

## [1.40.0](https://github.com/lilaquadrat/interfaces/compare/v1.39.0...v1.40.0) (2026-04-04)


### Features

* **PublishMethod:** add excludeTags and excludeCategories properties to interface ([8f63ef7](https://github.com/lilaquadrat/interfaces/commit/8f63ef7204c6a53816a84a45e39fda775dfd3ecb))

## [1.39.0](https://github.com/lilaquadrat/interfaces/compare/v1.38.0...v1.39.0) (2026-03-31)


### Features

* **Hosting:** update HostingSettings and HostingWithSettings interfaces to use ipv4 and ipv6 ([79524ec](https://github.com/lilaquadrat/interfaces/commit/79524ec88b97166128fb42bfa805e93407d049e7))

## [1.38.0](https://github.com/lilaquadrat/interfaces/compare/v1.37.0...v1.38.0) (2026-03-24)


### Features

* **Design:** add Design and DesignFile interfaces ([2062d7a](https://github.com/lilaquadrat/interfaces/commit/2062d7a74424a6542af6ca4f0b169ae799a37953))

## [1.37.0](https://github.com/lilaquadrat/interfaces/compare/v1.36.0...v1.37.0) (2026-02-21)


### Features

* **MailFrom:** redefine MailFrom interface with additional properties ([a99e160](https://github.com/lilaquadrat/interfaces/commit/a99e160bd5fca3c3f52866111ef201ad35acf7a2))

## [1.36.0](https://github.com/lilaquadrat/interfaces/compare/v1.35.0...v1.36.0) (2026-02-09)


### Features

* **emaillimit:** added new EmailLimit interface ([3a79467](https://github.com/lilaquadrat/interfaces/commit/3a794679d030aac85bad997ad8027db446be5cd5))

## [1.35.0](https://github.com/lilaquadrat/interfaces/compare/v1.34.1...v1.35.0) (2026-01-16)


### Features

* **Invoice:** add invoice-related interfaces and types for structured invoice management ([ac928be](https://github.com/lilaquadrat/interfaces/commit/ac928be59e4009c2d23402a0f4e3e38ba3b8678a))


### Bug Fixes

* **CustomerPerson:** make prename optional in CustomerPerson interface ([0826980](https://github.com/lilaquadrat/interfaces/commit/0826980f7eb341058e5fbae5c8d48cac7c3af7ae))

### [1.34.1](https://github.com/lilaquadrat/interfaces/compare/v1.34.0...v1.34.1) (2026-01-03)


### Bug Fixes

* **ProjectDomain:** rename interface to ProjectDomainWithSecret for clarity ([617e7ae](https://github.com/lilaquadrat/interfaces/commit/617e7aecc2efafd10227902754f5b32c18b8a5a7))

## [1.34.0](https://github.com/lilaquadrat/interfaces/compare/v1.33.2...v1.34.0) (2026-01-03)


### Features

* **ProjectDomain:** add ProjectDomain interface with company, project, and secret properties ([33af056](https://github.com/lilaquadrat/interfaces/commit/33af056a8f39d25af8e1202455cc789f65f9738f))

### [1.33.2](https://github.com/lilaquadrat/interfaces/compare/v1.33.1...v1.33.2) (2025-12-31)


### Bug Fixes

* **upload:** make 'filename', 'app', and 'mimetype' properties required in Upload interface ([c361c03](https://github.com/lilaquadrat/interfaces/commit/c361c03ec6bf3060db73daaf3549c58181912d26))

### [1.33.1](https://github.com/lilaquadrat/interfaces/compare/v1.33.0...v1.33.1) (2025-12-31)


### Bug Fixes

* **storage:** make 'app' property required in Storage interface and add StorageCopyAction interface ([d843000](https://github.com/lilaquadrat/interfaces/commit/d84300036ee85f97843155a5e9eb9bdbfe6e29d8))

## [1.33.0](https://github.com/lilaquadrat/interfaces/compare/v1.32.0...v1.33.0) (2025-12-23)


### Features

* **databasequeryoptions:** added search ([99d6a62](https://github.com/lilaquadrat/interfaces/commit/99d6a62b0be4b291d7cd69f85665bd2fb273907a))
* **mongodb:** installed version 7 ([92d072e](https://github.com/lilaquadrat/interfaces/commit/92d072e83cfec43970029e19b52f3ad51c312db8))


### Bug Fixes

* **storage:** company and filename are required ([c2da646](https://github.com/lilaquadrat/interfaces/commit/c2da6460ef5a2e82b034056647b7cd3b78b6ec42))

## [1.32.0](https://github.com/lilaquadrat/interfaces/compare/v1.31.0...v1.32.0) (2025-12-12)


### Features

* **Storage, Upload:** enhance interfaces with customer and list properties; add StorageFilePaths interface ([b466639](https://github.com/lilaquadrat/interfaces/commit/b466639dcbad3ae03e9a33a540c80958c6f4491f))

## [1.31.0](https://github.com/lilaquadrat/interfaces/compare/v1.30.0...v1.31.0) (2025-11-01)


### Features

* **DesignCustomModule, PlaceholderModule:** add inputData to PlaceholderModule and define value types in DesignCustomModule ([d79463f](https://github.com/lilaquadrat/interfaces/commit/d79463f666d1026c7ea67b2321e24b72a5c0ecd7))

## [1.30.0](https://github.com/lilaquadrat/interfaces/compare/v1.29.0...v1.30.0) (2025-07-21)


### Features

* **ShareClient:** add getDownloadUrl method and update ShareClientOptions for optional connectionString ([a4bc9de](https://github.com/lilaquadrat/interfaces/commit/a4bc9de5e7ea2dcce0ca10c8260a4d8a7406f73b))

## [1.29.0](https://github.com/lilaquadrat/interfaces/compare/v1.28.1...v1.29.0) (2025-06-19)


### Features

* **loggingentry, project:** updated project for features and ai. added loggingentry ([155c2eb](https://github.com/lilaquadrat/interfaces/commit/155c2eb5f61577cc40450b869bd98813b3fcd8c9))

### [1.28.1](https://github.com/lilaquadrat/interfaces/compare/v1.28.0...v1.28.1) (2025-04-30)


### Bug Fixes

* **CompareElement:** update elements type to support nested string arrays ([75d480a](https://github.com/lilaquadrat/interfaces/commit/75d480a9675ab021a115533ece3b9d46abfe0033))

## [1.28.0](https://github.com/lilaquadrat/interfaces/compare/v1.27.0...v1.28.0) (2025-04-26)


### Features

* **modules:** enhance module type definitions to support dynamic string types ([036175a](https://github.com/lilaquadrat/interfaces/commit/036175a170e44dee2b862476dafa82d4c7dc284a))

## [1.27.0](https://github.com/lilaquadrat/interfaces/compare/v1.26.1...v1.27.0) (2025-04-26)


### Features

* **modules:** added interfaces for all compatible modules ([2e1d6a3](https://github.com/lilaquadrat/interfaces/commit/2e1d6a3e80c163d4c39d4e873507430f264f487c))

### [1.26.1](https://github.com/lilaquadrat/interfaces/compare/v1.26.0...v1.26.1) (2025-04-16)


### Bug Fixes

* **ListCategory:** readded id ([6983857](https://github.com/lilaquadrat/interfaces/commit/6983857877110347c394734af601e82b9a1f3607))

## [1.26.0](https://github.com/lilaquadrat/interfaces/compare/v1.25.0...v1.26.0) (2025-04-02)


### Features

* **cart:** add 'finished' state to Cart interface ([56702b9](https://github.com/lilaquadrat/interfaces/commit/56702b9e8ebf9ec98cc4860b6fe8b24c47a8d3b0))

## [1.25.0](https://github.com/lilaquadrat/interfaces/compare/v1.24.0...v1.25.0) (2025-04-01)


### Features

* **cart:** update payment property type in Cart interface to ObjectId ([d26fc89](https://github.com/lilaquadrat/interfaces/commit/d26fc891e53d20388149a9309d9d8d6502964640))

## [1.24.0](https://github.com/lilaquadrat/interfaces/compare/v1.23.0...v1.24.0) (2025-04-01)


### Features

* **cart:** add payment property to Cart ([6ef3251](https://github.com/lilaquadrat/interfaces/commit/6ef325144d08515d65abdc1a1c993d80d462283b))

## [1.23.0](https://github.com/lilaquadrat/interfaces/compare/v1.22.0...v1.23.0) (2025-04-01)


### Features

* **cart:** add Cart and CartItem interfaces; update ListCategory and ListItem structures ([bb17d2e](https://github.com/lilaquadrat/interfaces/commit/bb17d2e9ffc841ea12faddc87f86b8646cafe07b))

## [1.22.0](https://github.com/lilaquadrat/interfaces/compare/v1.21.1...v1.22.0) (2025-03-27)


### Features

* **listsparticipants & customers:** extended for structures ([c222a3f](https://github.com/lilaquadrat/interfaces/commit/c222a3f5ece6e49b054b0c8063821a486dbb55d2))

### [1.21.1](https://github.com/lilaquadrat/interfaces/compare/v1.21.0...v1.21.1) (2025-03-25)


### Bug Fixes

* **genericdatadistributed:** added structure ([73d8b37](https://github.com/lilaquadrat/interfaces/commit/73d8b3770f11a5892ff32e34d5b877d4e360f4ef))

## [1.21.0](https://github.com/lilaquadrat/interfaces/compare/v1.20.0...v1.21.0) (2025-03-21)


### Features

* **structures:** added structures types ([1523e11](https://github.com/lilaquadrat/interfaces/commit/1523e11894954e99096528a122b8550aa57ae80f))

## [1.20.0](https://github.com/lilaquadrat/interfaces/compare/v1.19.0...v1.20.0) (2025-03-10)


### Features

* **list & emailscontent:** refactored emailsContent ([6a96a3f](https://github.com/lilaquadrat/interfaces/commit/6a96a3f8d180c0d09731c208a1fffb72655dcb50))

## [1.19.0](https://github.com/lilaquadrat/interfaces/compare/v1.18.1...v1.19.0) (2025-02-07)


### Features

* **customerimportresult:** added customerimportresult ([f3bf329](https://github.com/lilaquadrat/interfaces/commit/f3bf3296038f4ea30cbb8894f1c62a21af981470))

### [1.18.1](https://github.com/lilaquadrat/interfaces/compare/v1.18.0...v1.18.1) (2025-02-02)


### Bug Fixes

* **hostingcommand:** fixed hosting command for current hosting implementation ([6e5fc95](https://github.com/lilaquadrat/interfaces/commit/6e5fc95d7259060645ccc7252cad57be0d8daef5))

## [1.18.0](https://github.com/lilaquadrat/interfaces/compare/v1.17.0...v1.18.0) (2025-02-02)


### Features

* **exportdata, importjob:** added import and export interfaces ([908a741](https://github.com/lilaquadrat/interfaces/commit/908a74116d244253ac19363435cf4aadf452aa13))


### Bug Fixes

* **exportdata:** made keys optional ([5abadb6](https://github.com/lilaquadrat/interfaces/commit/5abadb6c3fc369dad454a824aeba64d65cce5b3b))

## [1.17.0](https://github.com/lilaquadrat/interfaces/compare/v1.16.0...v1.17.0) (2025-01-14)


### Features

* **nginx command:** added support for nginx command, remove docker commands ([1eba7b5](https://github.com/lilaquadrat/interfaces/commit/1eba7b566b95f0b3f4cb2faf00ff971fc6d70a2f))

## [1.16.0](https://github.com/lilaquadrat/interfaces/compare/v1.15.0...v1.16.0) (2025-01-05)


### Features

* **paymentprovider:** added paymentProviders interfaced and updated mongodb ([0437ae9](https://github.com/lilaquadrat/interfaces/commit/0437ae97d4a0c737564219868d495e23fbfe5d1b))

## [1.15.0](https://github.com/lilaquadrat/interfaces/compare/v1.14.1...v1.15.0) (2025-01-03)


### Features

* **customerminimal & payment:** added customerMinimal and payment ([2d34012](https://github.com/lilaquadrat/interfaces/commit/2d340121c04579d593729239d4708e0e5e2cf717))

### [1.14.1](https://github.com/lilaquadrat/interfaces/compare/v1.14.0...v1.14.1) (2024-12-28)

## [1.14.0](https://github.com/lilaquadrat/interfaces/compare/v1.13.0...v1.14.0) (2024-12-17)


### Features

* **design customs & list:** design Custom Modules, Design Event, extended Lists ([1d079fe](https://github.com/lilaquadrat/interfaces/commit/1d079fec690f7c0fdede51c2b290968c1ecc77ae))

## [1.13.0](https://github.com/lilaquadrat/interfaces/compare/v1.12.0...v1.13.0) (2024-10-15)


### Features

* **shareclientoptions:** added support for accountName ([8ca9aa7](https://github.com/lilaquadrat/interfaces/commit/8ca9aa7212613e6cba2877af8c2952c98778a312))

## [1.12.0](https://github.com/lilaquadrat/interfaces/compare/v1.11.0...v1.12.0) (2024-05-17)


### Features

* **designmodule:** extended DesignModul with additionalData ([84db2dc](https://github.com/lilaquadrat/interfaces/commit/84db2dc97d3c497b4429ab8143183aafeba4ef40))


### Bug Fixes

* **responseerror:** fixed response error, change to correct array format ([66f2dac](https://github.com/lilaquadrat/interfaces/commit/66f2dac1e84f7721655ed58a699a3fc44cdbd3c6))

## [1.11.0](https://github.com/lilaquadrat/interfaces/compare/v1.10.0...v1.11.0) (2024-04-24)


### Features

* **customer model:** added setEmailConfirmationCode ([7c9b8e7](https://github.com/lilaquadrat/interfaces/commit/7c9b8e7f913d9854cfd0d2f4959572156c3c9f66))

## [1.10.0](https://github.com/lilaquadrat/interfaces/compare/v1.9.0...v1.10.0) (2024-04-19)


### Features

* **email confirmation, list email content:** added emails to list, email confirmation to customers ([bcc84b5](https://github.com/lilaquadrat/interfaces/commit/bcc84b5eca98a7d29f2aa4704c0b221569cdcada))

## [1.9.0](https://github.com/lilaquadrat/interfaces/compare/v1.8.0...v1.9.0) (2024-04-11)


### Features

* **list:** extended list with listContent ([042c31e](https://github.com/lilaquadrat/interfaces/commit/042c31e0070fafa5ff012ca98cb7e2026554fdca))

## [1.8.0](https://github.com/lilaquadrat/interfaces/compare/v1.7.0...v1.8.0) (2024-03-26)


### Features

* **editorbase:** added version to editorBase ([b0b7c56](https://github.com/lilaquadrat/interfaces/commit/b0b7c56bb8d1d75cfc88b725deaad9f64b273747))

## [1.7.0](https://github.com/lilaquadrat/interfaces/compare/v1.6.0...v1.7.0) (2024-03-18)


### Features

* **mailfrom:** added support for mailFrom ([c0eb5f8](https://github.com/lilaquadrat/interfaces/commit/c0eb5f87a85cbace9551d84f37f4afb11c357339))

## [1.6.0](https://github.com/lilaquadrat/interfaces/compare/v1.5.0...v1.6.0) (2024-03-11)


### Features

* **publish methods:** added support for publish methods ([2487872](https://github.com/lilaquadrat/interfaces/commit/248787278607722f9a7f0dbc35669c8707f5b029))

## [1.5.0](https://github.com/lilaquadrat/interfaces/compare/v1.4.0...v1.5.0) (2024-02-23)


### Features

* **hosting:** added new hosting settings interface ([321800a](https://github.com/lilaquadrat/interfaces/commit/321800abc7ecabad1000f69f4e588bce63c79a3b))

## [1.4.0](https://github.com/lilaquadrat/interfaces/compare/v1.3.1...v1.4.0) (2024-02-21)


### Features

* **mepermissions & content:** added target to content and added me permissions ([bb6141f](https://github.com/lilaquadrat/interfaces/commit/bb6141f3425f370a0de0baf669ce1ae97d90a721))

### [1.3.1](https://github.com/lilaquadrat/interfaces/compare/v1.3.0...v1.3.1) (2024-02-17)


### Bug Fixes

* **customeraccounts:** fixed customerAccounts export ([7e8ef83](https://github.com/lilaquadrat/interfaces/commit/7e8ef83c5750dc5d75f17b2bd68211c0316e08b9))

## [1.3.0](https://github.com/lilaquadrat/interfaces/compare/v1.2.0...v1.3.0) (2024-02-16)


### Features

* **genericdatawithcontent:** fixed typing ([0fb6e17](https://github.com/lilaquadrat/interfaces/commit/0fb6e175725007f7b4fa7fed583382767355475f))

## [1.2.0](https://github.com/lilaquadrat/interfaces/compare/v1.1.2...v1.2.0) (2024-02-16)


### Features

* **customers, genericdata:** fixed genericData, added accounts to customers ([db0b518](https://github.com/lilaquadrat/interfaces/commit/db0b518f143160bfcd1a391ca0eede24a967a6b1))

### [1.1.2](https://github.com/lilaquadrat/interfaces/compare/v1.1.1...v1.1.2) (2024-02-09)


### Bug Fixes

* **genericdata:** fixed genericData data ([4ca1362](https://github.com/lilaquadrat/interfaces/commit/4ca13628661e1c92594e65c18c48563cec52bb41))

### [1.1.1](https://github.com/lilaquadrat/interfaces/compare/v1.1.0...v1.1.1) (2024-02-09)

## [1.1.0](https://github.com/lilaquadrat/interfaces/compare/v1.0.2...v1.1.0) (2024-02-09)


### Features

* **contact:** added contact, contact agreements and responseError ([72168e2](https://github.com/lilaquadrat/interfaces/commit/72168e2fbe0f6a0f5a5d87c721f5d2ab9d57fff4))


### Bug Fixes

* **several typings fixed:** fixed address, appfilter and more ([17e9d30](https://github.com/lilaquadrat/interfaces/commit/17e9d30765f6809682d90ad2c7d7e3a66b9e6ba0))

### [1.0.2](https://github.com/lilaquadrat/interfaces/compare/v1.0.1...v1.0.2) (2024-01-29)

### 1.0.1 (2024-01-29)
