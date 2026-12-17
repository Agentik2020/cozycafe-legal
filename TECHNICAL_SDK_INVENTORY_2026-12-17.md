# Technical data inventory for legal/Data Safety review — 2026-12-17

Status: engineering handoff, not a legal conclusion. This inventory describes integrations present in the current `test` branch. Confirm against the exact release AAB's resolved dependency tree and current vendor disclosures before publishing the Privacy Policy/Data Safety form.

## Ad mediation and adapter SDKs present in the project

The LevelPlay export plugin requests the following Maven adapters in Android builds where `application/config/ads_mode` is `live` or `levelplay`. These are compiled into the release candidate even when a particular network is not selected in a LevelPlay group. Dashboard group membership is separate from SDK presence.

| Integrated partner | LevelPlay adapter | Primary SDK/version currently recorded from adapter POM |
|---|---:|---:|
| Unity Ads | 5.15.0 | Unity Ads 4.21.0 |
| ironSource Ads | LevelPlay internal | Included in LevelPlay 9.7.0 |
| Liftoff Monetize (Vungle) | 5.17.0 | Vungle 7.7.9 |
| Chartboost | 5.12.0 | Chartboost 9.14.1 |
| Meta Audience Network | 5.8.0 | Meta Audience Network 6.22.1 |
| Yandex Ads | 5.18.0 | Yandex Mobile Ads 8.6.0; AppMetrica range `[8.5.1,9.0.0)` must be resolved from the final AAB |
| Mintegral | 5.25.0 | Mintegral 17.2.21 |
| DT Exchange (Fyber) | 5.13.0 | Fyber 8.5.1 |
| Moloco | 5.23.0 | Moloco 4.15.0 |
| Pangle | 5.31.0 | Pangle 8.5.0.3 |
| Unity LevelPlay mediation | — | 9.7.0 |

The six networks the owner currently intends to keep enabled in LevelPlay Bidding are Unity Ads, ironSource, Liftoff, Chartboost, Meta, and Yandex. The project still packages the Mintegral, DT Exchange, Moloco, and Pangle adapters; do not omit them from the SDK disclosure solely because they are not currently selected in those six bidding rows. A screenshot of dashboard groups is not proof those SDKs are absent from the app binary.

Other Android dependencies explicitly requested by export plugins:
- Google Play Billing `billing-ktx` 9.1.0 (purchases; not an advertising SDK).
- Google Play Services App Set 16.1.0, Advertising ID 18.3.0, Basement 18.12.0.
- AndroidX AppCompat 1.8.0, Material 1.14.0.
- Local `cozy_notify.aar` for on-device reminders and local LevelPlay segment bridge AAR.
- Godot 4.7.2 custom encrypted Android engine.

The export-context Gradle-resolved tree and all transitive SDK versions have not yet been verified. An offline Gradle dependency report run against the checked-in export project omitted dynamically injected Godot mediation dependencies and is not authoritative. Resolve AppMetrica and any LevelPlay AdQuality/reporting components before final disclosures. Do not treat the listed adapter POM version as the only SDK version.

## Previously released package evidence

Local verification of the latest saved production artifact `CozyCafe-1.0.3.9-LIVE.aab` found the Google Mobile Ads App ID metadata (`com.google.android.gms.ads.APPLICATION_ID`) in the merged Android manifest and Google Mobile Ads classes in `base/dex/classes.dex`. The signed AAB is dated 2026-12-08. The 1.0.4.1 live candidate has no Google Mobile Ads App ID metadata. DEX inspection found references to `AdView`, `MobileAds`, and `AdRequest`, but no definitions of those classes. This does not establish that the Google Mobile Ads SDK is packaged as active code; confirm via the export-context resolved dependency tree and final merged manifest. Until older versions are no longer served/installed under the applicable policy, legal/Data Safety review should account for 1.0.3.9 and its actual runtime behavior.

## Data flows visible in application source

- **IP geolocation:** HTTPS GET `https://www.cloudflare.com/cdn-cgi/trace`; the app parses `loc` (country code). Cloudflare receives the request source IP and normal HTTP connection metadata. No GPS or SIM permission is used for this lookup. Country detection is approximate and does not identify US states.
- **Remote ad switch/config:** HTTPS GET `https://agentik2020.github.io/cozycafe-legal/ads_config.json`; app reads remote ad enablement/configuration. GitHub Pages/CDN receives source IP and standard HTTP metadata. Verify hosting logs/retention with the site operator.
- **Privacy/terms links:** opens `https://agentik2020.github.io/cozycafe-legal/privacy/` and `/terms/`; browser/web host sees normal connection data when opened.
- **Advertising SDKs:** the integrated partners may process IP address, advertising/device identifiers, device/app data, ad request/impression/click events, and fraud/diagnostic signals. Exact collected fields, purposes, recipients, retention, sharing, and user controls must be checked individually in current partner privacy disclosures and the final app/network setup. This project has not verified the exact payload by network capture.
- **Purchases:** Google Play Billing handles purchase products and transactions. The game receives Billing callbacks and persists entitlements locally; confirm actual Play Billing disclosure against Google Play requirements.
- **Notifications:** local Android notification receiver schedules game reminders; no notification backend is present in source.

## Consent and age evidence still required

- Current UI has separate regional choices for advertising-data/SDK access and ad personalization. LevelPlay 9.7.0 receives a shared GDPR boolean (where a stored choice applies) and a separate US opt-out signal; Unity documents forwarding only to supported adapters. Project evidence does not establish that each packaged partner receives and honors both choices.
- Unity Ads 4.21.0 documents contextual ads when personalization consent is absent. Equivalent contextual behavior/consent forwarding for every partner is not proven.
- After withdrawal, the game blocks new requests, resets loaded fullscreen state, and destroys the banner view; LevelPlay has no confirmed full shutdown/deinit path in the current bridge. Background SDK telemetry/collection after withdrawal has not been captured and remains unverified.
- **Owner's final audience decision:** Google Play target audience is 13+; Cozy Cafe is not specifically directed to children under 13. Do not add an age gate or date-of-birth collection, and do not signal that every player is 18+ or not a child. The game does not collect per-user age. Follow concrete partner requirements for the declared app audience and unknown individual age without reopening the age-window decision.
- The legal review should reconcile the precise SDK list above with all disclosures, Data Safety categories/purposes, advertising ID permissions, consent UI text, test/build variants, and still-distributed app versions.

## Build and dashboard context

- Project branch: `test`; current integration uses LevelPlay 9.7.0.
- The owner has configured `FULL`, `CONTEXTUAL`, and locked `All Countries` groups in the LevelPlay dashboard. Current owner instruction: retain all six selected networks in Bidding and do not alter groups absent proven necessity. Server-side group selection is not established by this source inventory.
- Release `-LIVE` AAB is not equivalent to a test build. Never click live ads during verification. Only official LevelPlay Test Suite Test mode is authorized for ad display tests.
- This handoff is for the legal-site maintainer's review on the legal repository's `test` branch only; do not publish the website from this document.
