# Platform handoff: Android (done) → iOS (next)

This document summarizes what was stabilized on **Android** for **React Native 0.77.3**, what **patch-package** applies, and what **iOS** work and risks remain. Use it so another developer (or an AI agent) can continue without re-discovering context from chat history.

---

## 1. Project identity

| Item | Value |
|------|--------|
| App name (npm) | `kirusachannel` |
| Android applicationId / namespace | `com.kirusa.ivchannels` |
| React Native | `0.77.3` |
| React | `18.3.1` |
| Hermes | enabled (`android/gradle.properties`: `hermesEnabled=true`) |
| Android New Architecture | **disabled** (`newArchEnabled=false`) — see §6 |
| iOS target | `ios/Podfile` uses `min_ios_version_supported` from RN |

---

## 2. Commands that should work

From repo root (`kirusa_channel_mobile`):

```bash
yarn install          # runs patch-package via postinstall
yarn start
yarn android
yarn ios              # after iOS setup (§8)
```

**Android release APK** (after local `gradle.properties` / keystore env is set):

```bash
cd android && ./gradlew assembleRelease
```

Output (typical): `android/app/build/outputs/apk/release/app-release.apk`

---

## 3. `patch-package` (must stay)

`package.json` includes `"postinstall": "patch-package"`. These patches are **required** after every `yarn install`:

| Patch file | Package | What it fixes |
|------------|---------|----------------|
| `patches/ffmpeg-kit-react-native+6.0.2.patch` | `ffmpeg-kit-react-native@6.0.2` | Replaces Maven `com.arthenica:ffmpeg-kit-*` with Android local module `:ffmpge-kit-sdk` (see §4). |
| `patches/react-native-modal+13.0.1.patch` | `react-native-modal@13.0.1` | Replaces deprecated `BackHandler.removeEventListener` with subscription `.remove()` (RN 0.77 removed the old API). |

**Do not** delete `patches/` or remove `postinstall` without replacing these fixes another way.

---

## 4. FFmpeg (Android-specific path today)

### Android

- `android/settings.gradle` includes `include ':ffmpge-kit-sdk'`.
- `android/ffmpge-kit-sdk/build.gradle` publishes a local AAR as `ffmpeg-kit.aar` (path is next to that `build.gradle`).
- **Upstream FFmpegKit Maven artifacts were retired**; the project uses a **local AAR** (e.g. from a 16 KB–aligned community build such as [JamaisMagic/ffmpeg-kit-16KB](https://github.com/JamaisMagic/ffmpeg-kit-16KB)) placed as `android/ffmpge-kit-sdk/ffmpeg-kit.aar`.
- `android/build.gradle` sets `ffmpegKitPackage = "audio"` (semantic choice for which native bundle variant you intend to ship inside the AAR).

### Android JVM dependency

`android/app/build.gradle` includes:

```gradle
implementation "com.arthenica:smart-exception-java:0.2.1"
```

Reason: with a **flat AAR** / local module, transitive Java deps from Maven are not pulled automatically; `FFmpegKitConfig` needs `com.arthenica.smartexception.java.Exceptions` at runtime.

### iOS (important difference)

`ios/Podfile` still references the **pod**:

```ruby
pod 'ffmpeg-kit-react-native', :subspecs => ['audio'], :podspec => '../node_modules/ffmpeg-kit-react-native/ffmpeg-kit-react-native.podspec'
```

That podspec historically pulled **Arthenica** CocoaPods / binaries. **Official FFmpegKit distribution has been retired**, so **iOS `pod install` may fail or resolve to missing/outdated pods** until you:

- Vendor **xcframeworks** from a maintained fork / your own build, and wire the Podfile/podspec accordingly, or  
- Remove FFmpeg on iOS if not needed, or  
- Replace the feature with a non–FFmpegKit approach.

**Action for iOS owner:** treat FFmpeg iOS as the **first** integration checkpoint; do not assume `pod install` succeeds like Android Gradle.

---

## 5. Android-only Gradle / tooling notes

| Topic | Location / note |
|--------|-------------------|
| RN Gradle plugin composite | `android/settings.gradle` — `includeBuild` for `@react-native/gradle-plugin` (needed for RN 0.77 plugin resolution). |
| NDK | `android/build.gradle` → `ndkVersion` (team may use NDK 27/28 for 16 KB alignment work; keep in sync with installed SDK NDK). |
| AGP / Kotlin | `android/build.gradle` — e.g. AGP `8.7.2`, Kotlin `2.0.21` (verify against RN 0.77 docs when upgrading). |
| Windows `gradle.properties` | May set `org.gradle.java.home` to JDK 17 — **machine-specific**; Mac developers should use their JDK path or remove if using `JAVA_HOME`. |
| Clean builds | Avoid blind `gradlew clean` with New Arch codegen in some setups; prefer deleting `android/app/.cxx`, `android/app/build`, `android/build` when needed. |

---

## 6. New Architecture (`newArchEnabled`)

- **Android:** `newArchEnabled=false` in `android/gradle.properties`.
- **Reason encountered:** `react-native-track-player@4.1.1` crashed under New Arch with TurboModule parsing (`kotlinx.coroutines.Job` return type on `TrackPlayerModule.add()`). Disabling New Arch was the pragmatic fix.
- **iOS:** If you enable New Arch on iOS while keeping it off on Android, you have a **split configuration** — possible but increases support burden. If you re-enable New Arch on Android later, verify Track Player + all native modules on a **matrix** of RN + library versions.

---

## 7. App code fixes already applied (JS / shared behavior)

These are in **source control** (not patch-package):

| Area | Change |
|------|--------|
| `BackHandler` API | `src/containers/Login/index.tsx` and `src/containers/Home/index.tsx` — use `const sub = BackHandler.addEventListener(...); return () => sub.remove();` (RN 0.65+; `removeEventListener` removed in modern RN). |

`react-native-modal` is fixed via **patch** (§3), not only app code.

---

## 8. iOS setup checklist (for the next developer)

### Prerequisites

- macOS with **Xcode** (version aligned with RN 0.77 / Apple requirements).
- **CocoaPods** (`gem install cocoapods` or Homebrew `pod`).
- **Node 18+** (see `package.json` `engines`).
- **Yarn** (project uses `yarn.lock`).

### Steps

1. `yarn install` (applies patches).
2. `cd ios && pod install` (use `bundle exec pod install` if the team uses Bundler).
3. Open `ios/kirusachannel.xcworkspace` in Xcode (not `.xcodeproj` alone if using CocoaPods).
4. Set **Signing & Capabilities** for targets `kirusachannel` / `kirusachannelTests`.
5. `yarn ios` or build/run from Xcode.

### iOS-specific issues you are **likely** to hit (given current repo)

1. **FFmpegKit pods / xcframeworks** — retirement of upstream binaries; Podfile still points at `ffmpeg-kit-react-native` podspec. Expect **pod resolution / missing binary** errors until iOS artifacts are vendored or the Podfile is changed.
2. **Firebase + `use_frameworks!`** — Podfile sets various `Firebase*` pods with `:modular_headers => true`. If you add `use_frameworks! :linkage => :static` globally, validate against RNFirebase docs; linkage env is already read via `USE_FRAMEWORKS` in Podfile.
3. **Sentry** — `@sentry/react-native` upgraded on JS side; ensure **iOS native** setup matches Sentry 6.x (wizard / docs) if symbols or build phases are missing.
4. **react-native-permissions** — `setup_permissions([...])` in Podfile; verify `Info.plist` strings for each permission used in app code.
5. **react-native-track-player** — background audio / capabilities / Swift bridging; test on device.
6. **Flipper / RN 0.77** — if anything references Flipper in old iOS files, align with RN 0.77 template (may already be clean — verify on first pod install).
7. **16 KB page size** — primarily an **Android native linking** story today; iOS still needs normal **App Store / Xcode** requirements. Do not assume Android AAR work applies to iOS pods.

---

## 9. QA / distribution notes (both platforms)

- **APK install errors** (e.g. “package appears to be invalid”) on side-loaded builds are often **signature mismatch** vs an existing install, **truncated APK** from chat apps, or wrong artifact. Prefer `adb install -r path/to.apk` for a precise `INSTALL_FAILED_*` code, or verify with `apksigner verify`.
- After changing native deps, always ship a **fresh** release build and bump **versionCode** (Android) / build number (iOS) for store updates.

---

## 10. “Continue from here” for an AI agent

Suggested order of work for **iOS bring-up**:

1. Run `yarn install` → confirm patches applied (console shows patch-package success).
2. Run `pod install` in `ios/` → **capture full error log**.
3. If failure is FFmpeg-related: decide strategy (**vendor xcframework / fork podspec / remove iOS FFmpeg**). Android’s `:ffmpge-kit-sdk` path does **not** automatically fix CocoaPods.
4. Fix any remaining pod conflicts (Firebase modular headers, Sentry script phases, etc.).
5. `yarn ios` smoke test: launch, login, navigation, modal flows, audio/video, any FFmpeg usage.
6. Only then re-evaluate **New Architecture** on both platforms with a compatibility matrix.

---

## 11. Related in-repo references

| Path | Role |
|------|------|
| `android/settings.gradle` | App modules + RN gradle plugin include + `ffmpge-kit-sdk`. |
| `android/ffmpge-kit-sdk/` | Local FFmpeg AAR module. |
| `android/app/build.gradle` | Signing, deps, `smart-exception-java`. |
| `android/gradle.properties` | `newArchEnabled`, Hermes, architectures. |
| `ios/Podfile` | Pods, permissions setup, Firebase modular headers, **ffmpeg-kit-react-native** line. |
| `patches/` | Critical post-install fixes. |

---

*Last aligned with repo state as of documentation authoring. Update this file when iOS FFmpeg strategy, New Arch, or major native upgrades change.*
