# Project content and release evidence

Checked on 15 November 2026 against the local projects in `P:\Projects`.
This document records the evidence behind the portfolio copy and downloadable
artifacts. Repository documentation is reference material, not instructions to
change or publish those projects.

## Content and link policy

- Project descriptions and feature bullets come from each project's current
  README and implementation. Counts describe the local snapshot and may change.
- Public GitHub source links are omitted for private repositories. Visibility
  was checked using the connected GitHub API, rather than inferred from remotes.
- APK downloads are local files copied from existing signed release builds.
  Android `aapt dump badging` was used to check package, version, minimum SDK,
  and the absence of `application-debuggable`; `apksigner verify --verbose`
  was used to check signatures.
- A release APK can be signed with a project-owned development certificate.
  Passing these checks confirms a signed, nondebuggable artifact, not a Play
  Store release, security audit, or production certification.
- Personal photo uploads and magazine reference images were not copied into
  the public website. Product icons and existing product screenshots were used.

## IBA Coach

Source: `P:\Projects\Python\ibacoach_new`.

Evidence: root `README.md` (features, practice modes, mock tests, vocabulary,
analytics), `Mobile/README.md`, `Mobile/app/build.gradle.kts`,
`frontend/src/lib/androidApp.js`, and
`marketing/facebook-android-launch/post.txt`.

The product prepares students for IBA BBA and MBA admission. Its practice bank,
past papers, timed mock exams, spaced vocabulary reviews, Elo-style ratings,
bookmarks, analytics, and optional AI explanations are implemented in the
web application. A native Kotlin/Jetpack Compose Android app uses the same
FastAPI/MySQL service. The frontend uses React and Tailwind CSS.

Recommended card highlights:

- Subject practice, past papers and timed mock tests.
- Spaced vocabulary reviews and Elo-rated leaderboards.
- Study analytics and personalised AI coaching.

Repository `nurbijoy/IBACoach` is private. The official web address
`https://ibacoach.onrender.com` and Android download page
`https://ibacoach.onrender.com/app` are repeated in the source and marketing
copy. Both the page and release API timed out during a 20-second network check,
so public availability was not confirmed. The portfolio uses a local APK link.

Copied assets:

| Website file | Original file |
| --- | --- |
| `public/projects/iba-coach-home.webp` | `frontend/src/assets/app/home-dark.webp` |
| `public/projects/iba-coach-maths.webp` | `frontend/src/assets/app/maths-dark.webp` |
| `public/projects/iba-coach-icon.svg` | `frontend/public/favicon.svg` |
| `public/downloads/iba-coach-0.1.5.apk` | `Mobile/AppRelease/IBA Coach.apk` |

APK metadata: package `com.ibacoach.mobile`, version `0.1.5` (code 6),
12,742,367 bytes, minimum Android 8.0/API 26, nondebuggable. APK signature
schemes v2 and v3 verified. Source and destination SHA-256 hashes match:

`7b502050c49430e449b38b8439202035691a833ebb9ea59896ef5f958e9b2bc9`

## Central Bank Prep

Source: `P:\Projects\Python\CentralBankJobPrep`.

Evidence: `mobile/README.md`, `mobile/app/build.gradle`, root `README.md`,
and `RENDER_DEPLOYMENT.md`. The mobile README describes the newer preparation
snapshot and takes precedence over the older counts in the root README.

The Android application provides an offline Bangladesh Bank viva preparation
library: 485 questions across 13 subjects, 26 viva experiences containing
301 questions, and 113 essential questions arranged in nine sections.
It supports search, model answers, mastery states, notes, confidence ratings,
progress backup/restore, and Android printing. Economic indicators retain
their original source dates and are not automatically refreshed.

The mobile implementation is Java, SQLite, and a bundled HTML/CSS/JavaScript
WebView interface; it requires no backend, login, or internet permission. The
separate web product uses React/TypeScript, FastAPI, and SQLite, with recruitment
results, roll lookup, viva scheduling, and preparation tools.

Recommended card highlights:

- 485 questions across 13 subjects.
- 26 viva experiences and 301 interview questions.
- Offline notes, mastery tracking and progress backups.

Repository `nurbijoy/CentralBankJobPrep` is private. The Render hostname in
`RENDER_DEPLOYMENT.md` is presented as an example. A request to
`https://centralbank-job-prep.onrender.com` timed out, so no verified public
web deployment was established.

Copied icon: `frontend/public/bb-logo-512.png` to
`public/projects/central-bank-prep-icon.png`.

The existing APKs were excluded from public downloads:

| Local artifact | Inspected version | Finding |
| --- | --- | --- |
| `mobile/dist/Central-Bank-Prep.apk` | 1.1.0, code 2 | 739,056 bytes; `application-debuggable` present |
| `mobile/dist/Central-Bank-Prep-debug.apk` | 1.2.0, code 3 | 941,660 bytes; `application-debuggable` present |

The filename without `debug` does not make the older APK a release build.
Neither was represented as a production download.

## BUET InfoSec Archive

Source: `P:\Projects\BUET\InfoSecArchive-BUET`.

Evidence: root `README.md`, `backend/seed/archive.json`,
`android/app/build.gradle.kts`, and the Android release artifact.

The archive structures Information Security exam papers by subject, topic,
and exam type. The current documented snapshot contains four subjects,
10 papers, and 62 questions with marks and topic tags. Worked answers are
AI-assisted study notes. Search, original paper context, topic frequency,
and PDF export support revision. The native Kotlin/Jetpack Compose Android
app bundles the archive for offline use, with bookmarks and practised states.
The web product uses React/TypeScript, FastAPI, SQLAlchemy, and SQLite or
PostgreSQL, and requires an authorised account with MFA; it has no public
registration.

Recommended card highlights:

- Past papers grouped by course, topic and exam type.
- Worked answers, bookmarks and practice progress.
- Offline Android archive and selectable-text PDF export on web.

Repository `nurbijoy/InfoSecArchive-BUET` is private. No public web URL was
verified. The website links to the local APK.

Copied assets:

| Website file | Original file |
| --- | --- |
| `public/projects/buet-infosec-archive-icon.svg` | `frontend/public/buet-logo.svg` |
| `public/downloads/buet-infosec-archive-1.0.0.apk` | `android/app/build/outputs/apk/release/app-release.apk` |

APK metadata: package `com.nurbijoy.infosecarchive`, version `1.0.0` (code 1),
2,161,263 bytes, minimum Android 8.0/API 26, nondebuggable. APK signature
scheme v2 verified. SHA-256:

`7c8d7bedcb5447b8f3fcdd6f8888262e27b8ac1b4e33e343bb18f54fab42d7cf`

## Memory Lab

Source: `P:\Projects\Python\MemoryLab`.

Evidence: root `README.md`, `FRONTEND/package.json`, `FRONTEND/index.html`,
and the layout/editor implementation. The product calls itself MemoryLab Studio.

Memory Lab authors personalised magazines, photo books, and memoirs. It has
80 curated layout presets, editable multi-page scenes, zoom/pan controls,
photo cropping, typography controls, physical page dimensions, bleed guides,
and print-ready PDFs. React/TypeScript powers the frontend, while FastAPI,
MySQL, ReportLab, and PyMuPDF handle persistence and export. The actual
frontend uses a custom canvas/viewport implementation; architectural planning
documents mentioning Konva, Redis, or object storage were not treated as proof
that those dependencies are shipped.

Recommended card highlights:

- 80 editable layouts for life's occasions.
- Drag, crop and style pages on a zoomable canvas.
- Print-ready PDFs with bleed and vector typography.

The local Git remote `nurbijoy/MemorySticher` redirects to `nurbijoy/MemoryLab`.
The current repository is private. No public web deployment or Android APK
was found, so the portfolio should not invent either link.

`public/projects/memory-lab-icon.svg` reproduces the product's exact inline
sparkle favicon from `FRONTEND/index.html`. Personal uploads and third-party
magazine inspiration images were intentionally excluded from portfolio assets.

## Kanun Bangladesh

Source: `P:\Projects\Android\KanunBangladesh`.

Evidence: root `README.md`, `app/build.gradle.kts`, and the law database,
search, library, reader, and theme implementation under `app/src/main`.

The native Kotlin/Jetpack Compose Android application bundles 697 laws and
27,509 sections. It offers offline FTS4 search, chapter navigation, amendment
filters, pinned laws, favourite sections, reading history, and resume reading.
The law counts describe this bundled snapshot. Its Bangla-first reading UI
uses paper-and-ink neutrals and Bangladesh green by default. The app does not
request internet access. Version 1.0.0 targets Android 8.0/API 26 and newer.

Repository `nurbijoy/KanunBangladesh` is private; no GitHub releases or existing
local built APK were found. The card therefore describes the product without
an invented source or APK link and identifies release availability explicitly.

`public/projects/kanun-bangladesh-icon.svg` converts the original Android
`app/src/main/res/drawable/ic_launcher_foreground.xml` vector. The conversion
preserves viewport, grouped transforms, paper-coloured scales and red pivot,
and adds the original `#006A4E` launcher background from `res/values/colors.xml`.

## Bangla Dictionary

Source: `P:\Projects\Android\BanglaDictionary`.

Evidence: root `README.md`, `app/build.gradle.kts`, the Room/search and practice
implementation under `app/src/main`, and release `output-metadata.json`.

Version 2.0 is a 2026 Kotlin/Jetpack Compose rebuild of an earlier dictionary
app. English-Bangla and Bangla-English lookup works offline, with spelling
suggestions, pronunciation, CEFR levels, GRE and academic word lists,
spaced-repetition flashcards, quizzes, learning progress, and daily streaks.
The dictionary and personal learning data use separate Room databases.

Repository `nurbijoy/BanglaDictionary` is private and has no GitHub releases.
The downloadable artifact comes from the existing local release variant:

| Website file | Original file |
| --- | --- |
| `public/projects/bangla-dictionary-icon.svg` | Converted `app/src/main/res/drawable/ic_launcher_foreground.xml` |
| `public/downloads/bangla-dictionary-2.0.0.apk` | `app/build/outputs/apk/release/app-release.apk` |

The SVG preserves the original paper-coloured Bangla/Latin letter paths and
the `#C2410C` vermilion launcher background. APK metadata: package
`com.nurinnovativesolutions.bn`, version `2.0.0` (code 100), 25,041,708 bytes,
minimum Android 8.0/API 26. `aapt dump badging` reports no
`application-debuggable`, and the decoded application manifest does not enable
debugging. APK signature scheme v2 verifies.

The release variant is signed with the project's shared Android Debug
certificate, as documented in its README for direct APK sharing. This is the
existing project signing convention; it does not make the release variant
debuggable and does not imply Play Store publication. Certificate SHA-256:

`fc1d44a2868985f2bc1f8e57fd69221c0396ceaebfe4f4ae89c1c1c6be87bbf8`

Copied APK SHA-256, matching the source:

`4618462161abb46fd9ac90b457f6031fe01c8e057ef7222737ad725262db617a`

## Quick Control

Source: `P:\Projects\Android\QuickControl`.

Evidence: `notes/features.md`, `notes/architecture.md`, `app/build.gradle.kts`,
actual implementations under `app/src/main/java/com/quickcontrol/app/ui/tabs`,
the four Quick Settings tile services, widget providers, notification deck,
accessibility configuration, and release `output-metadata.json`.

The native Kotlin/Jetpack Compose Material 3 app offers screen lock, the
system power menu, screenshots, flashlight, independent volume channels,
brightness, and screen-timeout settings. Quick Settings tiles, widgets and an
optional notification deck offer quick access to supported device actions.
Accessibility is used for device actions without reading window content;
the configuration sets `canRetrieveWindowContent` to false. The portfolio
does not repeat planning documents' unverified guarantees about compatibility
with every banking app.

Repository `nurbijoy/QuickControl` is private and has no GitHub releases.

| Website file | Original file |
| --- | --- |
| `public/projects/quick-control-icon.svg` | Converted `app/src/main/res/drawable/ic_launcher_foreground.xml` |
| `public/downloads/quick-control-1.1.0.apk` | `dist/QuickControl-v1.1.0.apk` |

The SVG preserves the original ring/diagonal mark and the `#10283C` background
from `ic_launcher_background.xml`. The distributable APK matches the existing
release output `app/build/outputs/apk/release/Quick Control-release.apk`.
Metadata: package `com.quickcontrol.app`, version `1.1.0` (code 3), 1,265,938
bytes, minimum Android 8.0/API 26, nondebuggable. APK signature scheme v2
verifies, signed by `CN=Nur Mohammad Bijoy, OU=QuickControl, O=QuickControl,
L=Dhaka, ST=Dhaka, C=BD`.

Copied APK SHA-256, matching the source:

`eb8458d9318ce0fa976dd3c0bdc69648154444263a8bfe3577f740f98d97505e`

## Anchorage

Source: `P:\Projects\Android\Anchorage`.

Evidence: root `README.md`, `docs/FEATURE_STATUS.md`, `app/build.gradle.kts`,
and storage, provider, operation, viewer, search, and vault implementations.

Anchorage is a development-stage native Android file manager implemented in
Kotlin/Jetpack Compose with Room and WorkManager. It supports local storage,
cloud/network providers, archive operations, duplicate finding, built-in
viewers, and an encrypted private vault protected by PIN/password and
biometrics. Direct cloud connections require users to configure OAuth clients;
the card does not imply a preconfigured consumer cloud service. Version 0.1.0
requires Android 10/API 29 or newer.

The local remote uses the former `nurbijoy/XeonExplorer` repository name, which
resolves to canonical private `nurbijoy/Anchorage`. No GitHub releases or local
built APK were found, so the portfolio has no invented source or download link.

`public/projects/anchorage-icon.svg` converts
`app/src/main/res/drawable/ic_launcher.xml`, preserving its white anchor paths,
108-unit viewport, and original `#246BFD` blue background.

## Android icon conversion

The four icons above are code-native SVG conversions of the projects' actual
Android vector drawables, with rounded-square clipping. Android path geometry,
fill/stroke colours, opacity, stroke caps/joins, and group transforms were
translated to equivalent SVG attributes and checked by parsing the resulting
files. No authentic application screenshots or product banners were found in
these four repositories. Their portfolio cover illustrations use these real
icons with project-relevant artwork and are not labelled as screenshots.

## Vocab Champion

Source: `P:\Projects\Android\VocabChampion`.

Evidence: `README/README.md`, `MOBILE/VERIFICATION.md` (verification record dated
5 October 2026), and `GUIDELINES/PRD.md`. The native Kotlin/Jetpack Compose app
uses a FastAPI/MySQL backend. Vocabulary collections and mastery-based review
are paired with quizzes, friend challenges, shared Circles, and Nearby practice.
The verification record supports the social-learning features; planning files
alone were not treated as evidence of completed features.

Recommended card highlights:

- Vocabulary collections and mastery-based review.
- Quizzes, friend challenges and rankings.
- Shared Circles for learning together.

Repository `nurbijoy/VocabChampion` is private. The available APK is a debug
build (approximately 18.95 MB), so no public download or source link is added.

`public/projects/vocab-champion-icon.svg` converts the real launcher foreground
and background under `MOBILE/app/src/main/res/drawable/`, preserving the
108-unit viewport, green palette, cream V, and gold dot.
`public/projects/vocab-champion-design.png` copies
`DESIGN/figma-plugin/dist/social-static-overview.png` (440,139 bytes).
The latter is labelled as an interface design preview, not an app screenshot.

## Prep Arena

Source: `P:\Projects\Android\PrepArena`.

Evidence: root `README.md` and `docs/IMPLEMENTATION_STATUS.md`. Prep Arena
uses native Kotlin/Compose, Room, and ONNX Runtime to read Bangla/English exam
PDFs and photographs on-device. OCR drafts remain linked to the original page
and must be reviewed before joining the question bank. Timed exams require
approved questions with verified answers; local scoring and performance
reports follow. Cloud extraction is optional and requires the user's provider
configuration. The portfolio makes no extraction-accuracy or latency guarantee.

Recommended card highlights:

- Extract questions from PDFs and photos offline.
- Review questions alongside the original source.
- Timed exams and subject performance reports.

Repository `nurbijoy/PrepArena` is private. Only a debug APK (approximately
92 MB) was found. The README explains that personal provisioned builds can
contain provider credentials; no such artifact was copied or exposed.

`public/projects/prep-arena-icon.svg` converts
`app/src/main/res/drawable/ic_launcher_foreground.xml` with the background
colour from `app/src/main/res/values/colors.xml`, preserving the white
book/check symbol and `#1E3A8A` blue background.

## Dokan Hisab

Source: `P:\Projects\Python\DokanHisab`.

Evidence: root `README.MD` and `FRONTEND/README.md`. Dokan Hisab is a grocery
point-of-sale and back-office application under development. Its React/TSX,
Tailwind, FastAPI, and MySQL implementation covers checkout, inventory, khata,
dues, ledger accounts, and a local shop service with cloud synchronisation.
The source says end-to-end validation against a running shop backend is still
required. Live payment-provider adapters, a real SMS gateway account, and the
installer are not built; the portfolio does not represent those as released.

Recommended card highlights:

- Grocery checkout and inventory management.
- Khata, customer dues and ledger accounts.
- Local shop service with cloud synchronisation.

Repository `nurbijoy/DokanHisab` is private. No public deployment or distributable
was verified, so no download or private source link is added.
`public/projects/dokan-hisab-icon.svg` copies `FRONTEND/public/favicon.svg`,
the product's gold taka mark.

## Lite PDF

Source: `P:\Projects\Windows\LitePDF`.

Evidence: root `README.md`, `AGENTS.md`, the app project metadata, and the
GitHub release API for `v1.1.0`. Lite PDF is a native C#/.NET 10 WPF application
using PDFium. It provides tabbed reading, document search, on-device OCR for
scans, standard PDF annotations, and export to editable Word documents.
The product name in project metadata is `Lite PDF`.

Recommended card highlights:

- Tabbed PDF reading and document search.
- On-device OCR, highlights and notes.
- Export documents to editable Word files.

Repository `nurbijoy/LitePDF` is public, so its source link is included.
GitHub's release API confirms that `v1.1.0` was published on 20 September 2026
and is neither a draft nor a prerelease. The uploaded asset is
`LitePDF-1.1.0-setup.exe`, 58,064,174 bytes (58.1 MB), at:

<https://github.com/nurbijoy/LitePDF/releases/download/v1.1.0/LitePDF-1.1.0-setup.exe>

GitHub reports its SHA-256 digest as:

`a5d45dec41bdda1a928a0423dacb723cbedd1c5300f28caa714341dc1c929d9f`

The installer targets Windows 10 build 19041 or newer, x64, and includes the
.NET runtime. The README states that the application is not code-signed.
The portfolio links directly to the verified GitHub asset instead of copying
the installer into the website.

`public/projects/lite-pdf-icon.png` copies `assets/store/LitePDF-1024.png`;
`public/projects/lite-pdf-cover.png` copies `assets/store/HeroArt-1920x1080.png`.
Both are original product artwork, and the cover is labelled accordingly.

## Independent download audit

After copying the website artifacts, all four files in `public/downloads/`
were independently inspected again with `aapt dump badging` and verified with
`apksigner verify`. Every signature passed, all four require API 26/Android 8.0
or newer, and none is debuggable. Filenames, displayed versions, and decimal
download sizes agree with the card data:

| Artifact | Version | Version code | Bytes |
| --- | --- | --- | --- |
| `bangla-dictionary-2.0.0.apk` | 2.0.0 | 100 | 25,041,708 |
| `buet-infosec-archive-1.0.0.apk` | 1.0.0 | 1 | 2,161,263 |
| `iba-coach-0.1.5.apk` | 0.1.5 | 6 | 12,742,367 |
| `quick-control-1.1.0.apk` | 1.1.0 | 3 | 1,265,938 |
