# Phase D – Day 0 readiness

> **Status (10 Dec 2026, Update 6.17):** preparation and documentation only. **Phase D is not authorised and has not started.** No production change has been made for Phase D: no theme upload or activation, no import, no routes or redirects, no settings, DNS, Cloudflare or Nginx change. The owner has asked to launch on **Fri 11 Dec 2026** as a one-day launch (§10); that needs the written approval and the conditions in §6.
> - **Sources of truth:** `docs/STAGE-7-PLAN.md` (§3.6 cut-over sequence D0–H3, §5, §7, §8, §16.8), `docs/STAGE-7-CHECKLIST.md`, [`LAUNCH-PLAN-5-DAY.md`](LAUNCH-PLAN-5-DAY.md), [`PHASE-C-REPORT.md`](PHASE-C-REPORT.md).
> - **Nothing is waived.** Every item below stays open until it is done, or until the owner decides it explicitly in writing.

## Assessment: **NO-GO for Day 1** (as of 10 Dec 2026)

Day 1 cannot start yet, for these reasons:
1. **Phase D has no written approval** (requested launch: 11 Dec 2026, §10).
2. **Article corrections are not yet made** (§9: placeholders, price, hours, Maps link, WhatsApp wording, one compliance note, one doctor-choice sentence). Infographic numbers are not yet confirmed by the doctor.
3. **G12 is approved to build but not built yet** (T4; needed before the G-gate). This session moved to a new machine on 10 Dec, so the local test copy of Ghost must be rebuilt first.
4. **Also open:** the Day 1 window sheet (S7), the placeholder-checker fix for genuine words such as "ujian darah" (T16), the N6 HSTS decision (T5, overdue since about 25 Nov), and a fresh backup before Day 1 (T17, the Phase C backup is from 23 Nov).

None of these is a technical failure. They are approvals, inputs and decisions. When §6 is fully green, Day 1 is **GO**.

## 1. Can be completed now

These don't depend on the photoshoot or on missing owner inputs. None of them changes production.

| # | Task | Who | Notes |
|---|---|---|---|
| 1.1 | Draft the homepage and `/blog/` meta titles and descriptions (O15) **for the owner's approval** | Me, on request | Drafts only. Uses only already-approved copy; no new clinical claims |
| 1.2 | Draft the 7 topic descriptions (O16) **for approval**: `disfungsi-ereksi`, `hormon-testosteron`, `kesihatan-pelvis`, `seks-hubungan`, `kesihatan-mental`, `gaya-hidup`, `panduan` | Me, on request | Same rule as 1.1 |
| 1.3 | Prepare the Day 1 window sheet (D0–D10 and E1–E12, with each step's check) and the Day 2 test sheet (F: G6 cookie mode, §7.1–7.3) from plan §3.6, §5 and §7 | Me | Documentation only. The procedure is unchanged |
| 1.4 | Prepare the Day 2 smoke-test environment on the owner's computer: Node.js in the existing WSL Ubuntu (`sudo apt install -y nodejs`), plus a copy of the repository (GitHub → Code → Download ZIP) | Owner (optional, now) | The smoke test (G6) needs no packages. It sends only GET requests, and its cookie never leaves the computer |
| 1.5 | Re-verify the release files before D0: `sha256sum -c dist/SHA256SUMS` (zip `cb3d6f74…`, seed `db898cda…`) | Me | Read-only |
| 1.6 | Phase C records: snapshot ID `lhsnap-6jevw0v9`, old-snapshot deletion, BitLocker On | Owner | ✅ All confirmed 23 Nov |

## 2. Awaiting owner input or approval

| # | Item | What is needed | Plan ref |
|---|---|---|---|
| A1 | Business details | ✅ **Confirmed by the owner (23 Nov)**: the 5 Nov details below, unchanged. No end date or extra terms were stated for the First Trial offer | O8–O13, O24 |
| A2 | Google Maps link | ✅ **Updated by the owner (10 Dec):** `https://share.google/7QN0PzXRBpCnK5JTG` (the clinic's Google listing; replaces the 23 Nov link). Set as theme setting `google_maps_url` at D8 and used in the consultation article. Owner to confirm it opens the listing (this session cannot open Google links) | O9 |
| A3 | Privacy notice | ✅ **Approved by the owner (23 Nov)**: the BM + English Notis Privasi as supplied | O14 |
| A4 | Logo | ✅ **Confirmed final (23 Nov)**: the current theme files | O5 |
| A5 | Meta texts | ✅ **Approved (23 Nov):** homepage description (owner's own text); homepage title and the `/blog/` title and description (drafts in §7). Applied in Ghost Admin at E5 | O15 |
| A6 | Topic descriptions | ✅ **Approved by the owner (23 Nov)** (drafts in §7). Entered in Ghost Admin at D6 | O16 |
| A7 | Site icon | ✅ Received (23 Nov): logo mark, PNG, **256 × 256**, transparent background. Uploaded at E6 | O17 |
| A8 | Social sharing image | ✅ **Replaced by the owner (23 Nov)**: 1200 × 630, WebP, logo + "Kesihatan Lelaki, Keutamaan Kami.", without the ✦ mark of the first version (SHA-256 begins `a4aef2d76197e304`). Uploaded at E6 | O17 |
| A9 | Articles at launch | **10 articles and 48 images received (10 Dec)** and reviewed (§9). **Open:** the corrections in §9 and the doctor's check of the infographic numbers. Entered in Ghost Admin while private | O7, O6, O23 |
| A10 | Dates | **Owner request (10 Dec): launch on Fri 11 Dec 2026, as a one-day launch** (§10). Start time open. Outside 06:00–07:30 | O25 |
| A11 | Content API exposure during the private window | ✅ **Accepted by the owner (23 Nov)** (recommended option) | O27 |
| A12 | G12 second-author test | ✅ **Option A approved (23 Nov): build and run it** (local only). Not yet built; T4 | G12, plan §16.8 |
| A13 | Deferred doctor's profile | ✅ **Owner decision (23 Nov): the site may go public with the photo placeholder and without a biography** until the photoshoot. Scope in §3 | — |
| A14 | Doctor's credentials | ✅ **Confirmed by the owner (23 Nov): "MD (UKM)"**. Set as `doctor_credentials` at D8 | O3 |
| A15 | PR #10 | ✅ Merged by the owner (23 Nov; `main` = `da21050`) | Checklist §10 |
| A16 | Phase D | Separate written approval | Plan §9 |
| A17 | On-server personal-data copies | Approve or decline removing the extra copies left by `ghost backup` (`/var/www/himandme/backup-from-…zip` and `content/data/`). Not required for Day 1 | Phase C report §4 |

The 5 Nov details to confirm for A1:
- **Operator:** Him & Me Wellness PLT.
- **Address:** 1-3, Eight Setiawangsa, Jalan Setiawangsa 13, Taman Setiawangsa, 54200 Kuala Lumpur.
- **Phone and WhatsApp:** 011-5791 2606, WhatsApp 601157912606. The WhatsApp form is the booking method.
- **Offer:** First Trial RM288, with any end date.
- **Prices:** consultation RM150 (free with First Trial), Shockwave RM450, Kegel EMS RM350.
- **Hours:** Isnin – Sabtu, 10 pagi – 6 petang, by appointment only.

## 3. Deferred until after the photoshoot (owner decision, 23 Nov 2026)

| Item | Status | Used for |
|---|---|---|
| Doctor's photograph (square, ≥ 400 px) | **Deferred – awaiting photoshoot** | Byline, author box, homepage team card |
| Doctor's biography (≤ 250 characters) | **Deferred – awaiting photoshoot** | Author box, author page |
| Doctor's profile completion (staff profile in Ghost: photo, bio) | **Deferred – awaiting photoshoot** | D6, D8 check, S8 |

- **No photoshoot date has been set.** None is assumed.
- These items are **not completed, not approved and not waived.** They remain **outstanding launch dependencies**.
- They are tracked here, and are not raised as daily Day 0 actions while the photoshoot is being arranged.
- **Where they bite in the plan:**
  - **D6:** staff profile.
  - **D8:** the homepage team card must show the doctor, not a placeholder.
  - **F/H3:** the placeholder scans.
  - **§8.3 rollback trigger:** a visible placeholder.
- **Owner decision A13 (23 Nov 2026, in writing):** "it's ok to still have placeholder when the site go public … it's just a small business, audiences will understand." **Recorded scope (narrow):**
  - **Accepted at launch:** the theme's neutral patterned graphic in place of the doctor's **photo** (article byline and author box, author page; since release 1.0.1 the homepage has no doctor section), and **no biography** (the theme simply omits it).
  - **Not accepted, unchanged:** any text placeholder, such as `[Nama Penuh]`, `[Peranan]`, `[Rujukan]` or test content. These appear only if `doctor_author_slug` is unset or wrong, so D8 must still show the doctor's real name with "MD (UKM)". The placeholder scans (G5, G6) and rollback trigger §8.3 still apply to them.
  - **§8.3 "placeholder visible" trigger:** it does not fire for the photo graphic described above. It still fires for every text placeholder and all test content.
  - **The photo, biography and profile completion stay outstanding** (deferred, awaiting photoshoot). They are added after the photoshoot, with the placeholder and author-archive checks run again. **Nothing else is waived.**

## 4. Technical blockers and dependencies

| # | Item | Status | Needed before |
|---|---|---|---|
| T1 | New snapshot ID for `himandme-pre-launch-2026-11-23` | ✅ **`lhsnap-6jevw0v9`** (owner, 23 Nov) | Done |
| T2 | Deletion of the old snapshot `lhsnap-fzsuu5vx` (to free the quota) | ✅ **Confirmed by the owner (23 Nov)** | Done |
| T3 | BitLocker encryption complete and protection status **On** (the drive holding the off-server copies) | ✅ **Confirmed by the owner (23 Nov)** | Done |
| T4 | G12 second-author local test | **Approved to build (Option A, 23 Nov); not yet built.** The local test copy of Ghost was lost when this session moved machines (10 Dec) and must be rebuilt first. Must pass before the G-gate, unless the owner waives it in writing with the restriction "no second staff author until G12 passes" | G-gate |
| T5 | N6 HSTS observation and review (`max-age=300` now; review was due around 25 Nov, **not yet recorded**). Its own maintenance approval; **never inside the D window**. Proposed: keep the current setting, review after launch | **Decision pending (owner)** | Before the G-gate |
| T6 | O28 block ownership: every `#blok` post owned only by `dr` | Enforced at import (D5) and verified by G6 in F and H3 | F-gate |
| T7 | O30 step 2: block `.md` addresses return 404 after the import | Step 1 ✅ (19 Nov; `llms_enabled` still false in C4). Step 2 runs in F (G6 `llms` group) and H3 | F-gate |
| T8 | G6 smoke test (`--expect-private` for D2b, cookie for F, anonymous for H3) | Built ✅ (Phase B). Needs the Day 2 environment (§1.4) | D2b / F |
| T9 | G11 LLM test | Built ✅, 5/5 locally; re-verified by G6 on production | F |
| T10 | O19: unpublish "Coming soon" and "About" | Approved, **not executed** | During the D window, before D9 |
| T11 | O20: 4 redirects | Ready (`redirects.yaml`); re-checked against C10 ✅ (the same 4 URLs) | D10 |
| T12 | Release files | **Release 1.0.2 prepared (12 Dec), awaiting the owner's review:** fixes two issues found in Phase D: (1) every menu link pointed to the homepage (`{{url}}` inside the navigation loop; 7 links in 5 templates); (2) the blog topic bar was cut off at 1280px after the 1.0.1 margins. (3) the article main photo cut off heads at 16:7: now 16:9 with the focus near the top (owner decision, option B; the main photos are supplied as 16:9 versions with the himandme.my badge kept). (4) New setting `doctor_full_name`: the full name in the end-of-article author box for the doctor (owner request; the staff name stays "Dr Imran"). Zip SHA-256 `8567e2904dc3c05a78451c92be637c1ca84549e48300d2af88c12854fe344aaf`; seed, routes and redirects unchanged; all local suites green, plus the new `test/stage7/menu-links.mjs` (19 checks). Replaces 1.0.1 (`v1.0.1` → `157c2602`, zip `365d9a2f…`, which was activated on production on 12 Dec while private) | Upload 1.0.2 before H1 |
| T13 | O34 long-term mail provider | Deferred (Gmail SMTP works) | After launch, within 30 days |
| T14 | O38 staff 2FA investigation | Deferred | After launch, within 14 days |
| T15 | O21 structured data; O22 analytics; O37 cipher review | Open, post-launch | After launch |
| T16 | Placeholder checker (G5/G6): the word "ujian" is flagged as test content, but the real articles use it correctly ("ujian darah"). Narrow the pattern to real test phrases ("artikel ujian", "gambar ujian", "teks contoh", "dr ujian") | **Open** (scripts only; no theme change) | Before F |
| T17 | Fresh backup before Day 1 (the Phase C backup is from 23 Nov): new snapshot (the quota is full: replace `himandme-pre-m6-2026-11-19`) and a re-run of `phase-c-backup.sh` | **Recommended; owner decision** | Before D1 |

## 5. Already satisfied (for reference)

| Area | Done |
|---|---|
| Phases | A signed off; B closed (`v1.0.0`) |
| Phase C | C1–C10 passed, with closeout pending (T1–T3) |
| Server maintenance | M1–M3, M4 N1–N5, M5, M6 (O35) |
| www | Redirects to the apex (D2b prerequisite) |
| O30 step 1 | Done |
| Release tooling | G1–G7, G11 |

## 6. Phase D start conditions (all must be true before Day 1 begins)

| # | Condition | Status |
|---|---|---|
| S1 | C-gate approved by the owner | ☑ 23 Nov 2026 |
| S2 | PR #10 merged (Phase C scripts and record on `main`) | ☑ 23 Nov |
| S3 | Snapshot ID recorded (`lhsnap-6jevw0v9`); old-snapshot deletion; BitLocker On (T1–T3) | ☑ |
| S4 | Inputs needed in the window | ☐ A1–A8, A14 ✅; **open:** A9 article corrections (§9), A10 start time |
| S5 | Decisions A11 (O27), A12 (G12), A13 (profile); N6 (T5); fresh backup (T17) | ☐ A11–A13 ✅; **open:** T5, T17; G12 still to be built (T4) |
| S6 | Day 1 date and start time agreed, outside 06:00–07:30 | ☐ Date requested: 11 Dec; start time open |
| S7 | Day 1 window sheet ready (§1.3); release checksums re-verified (§1.5); placeholder-checker fix (T16) | ☐ |
| S8 | **Written approval of Phase D** | ☐ |

**Recommendation:** NO-GO until S1–S8 are all ticked. Then GO.

The deferred profile (§3) does not have to block Day 1 if the owner decides A13 accordingly. It does block the G-gate until it is completed, or until the owner decides otherwise in writing.

## 7. Drafts for approval (A5, A6), 23 Nov 2026

These use only already-approved copy, make no treatment or outcome claims, and contain no dashes. They're applied in Ghost Admin, not in the repository, so the release zip and seed checksums don't change.

**A5 · Meta texts** (Google shows about 60 characters of a title and about 155 of a description)

| Page | Field | Draft | Length |
|---|---|---|---|
| Homepage (Settings → General → Meta data) | Title | Him & Me Mens Health Setiawangsa \| Kesihatan Lelaki | 51 |
| | Description | ✅ **Owner's text (23 Nov):** Utamakan kesihatan anda bersama Him & Me. Terokai perkhidmatan kesihatan lelaki dan dapatkan konsultasi profesional. Buat temu janji hari ini. | 142 |
| `/blog/` (page `jurnal` → meta) | Title | Blog Kesihatan Lelaki — Him & Me (renamed from "Jurnal" by the owner, 12 Dec; 1.0.3) | 32 |
| | Description | Artikel pendidikan tentang kesihatan lelaki: disfungsi ereksi, hormon, kesihatan pelvis, hubungan dan gaya hidup, ditulis dalam bahasa yang mudah. | 146 |

The ED page and Notis Privasi already have approved meta texts in the launch seed (unchanged).

**A6 · Topic descriptions** (tag description in Ghost Admin; shown on the topic tiles and pages)

| Topic (slug) | Draft |
|---|---|
| `disfungsi-ereksi` | Punca, cara penilaian dan pilihan rawatan disfungsi ereksi, diterangkan dengan jelas dan tanpa rasa malu. |
| `hormon-testosteron` | Peranan testosteron dan hormon lain dalam tenaga, mood dan kesihatan seksual lelaki. |
| `kesihatan-pelvis` | Otot lantai pelvis, kawalan pundi kencing dan fungsi seksual: apa yang perlu diketahui dan cara menjaganya. |
| `seks-hubungan` | Keintiman, komunikasi dengan pasangan dan kesihatan seksual dalam hubungan jangka panjang. |
| `kesihatan-mental` | Tekanan, kebimbangan dan kesannya terhadap kesihatan lelaki, termasuk kesihatan seksual. |
| `gaya-hidup` | Tidur, pemakanan, senaman dan tabiat harian yang menyokong kesihatan lelaki. |
| `panduan` | Panduan praktikal langkah demi langkah, termasuk apa yang dijangka semasa konsultasi dan rawatan. |

## 7a. Release 1.0.1 (owner request, 23 Nov 2026)

| Item | Detail |
|---|---|
| Change | Homepage section "Kenali doktor anda sebelum datang" removed (template, styles, and the `doctor_author_slug` setting it alone used). Its block `blok-utama-pasukan` stays in the launch seed, hidden and unused |
| Change 2 (owner request, 23 Nov) | **More spacious layout:** the page side margin scales with the screen (30px at 600px wide, 64px at 1280px, 72px from 1440px; was a fixed 24px) on every page; more vertical space between homepage sections and around cards; the services intro text now sits under its heading; the "Fahami disfungsi ereksi" link sits under the homepage statement; on phones the "Dari blog" strip keeps its 16px side margin. Typography, colours, components and the phone layout unchanged. No horizontal overflow on 7 pages at 390–1920px |
| Zip SHA-256 | `365d9a2fa049482b03bd5bdd1d70eb2a63edf35392c004f4d2527d270d49a802` (118 files; reproducible: rebuilt byte-identical) |
| Unchanged | `launch-seed.json` `db898cda…`, `routes.yaml` `2f178dcb…`, `redirects.yaml` `aacd2f9c…` |
| Tests on the 1.0.1 zip (local Ghost 6.75.0) | Stage 1 32/0, 2 23/0, 3 13/0, 4 39/0, 5 21/0, 6 16/0, Stage 7 15/0 + 12/0 + LLM all passed + redirects all passed; GScan compatible, upload 0 errors 0 warnings; release checks passed; zip-mode tests passed; Phase C script tests 50/0 |
| Effect on Phase D | D8 no longer sets `doctor_author_slug` and no longer checks a homepage card. The doctor's name and "MD (UKM)" are checked on an article and the author page instead. 13 theme settings (was 14) |
| Status | PR #11 (`stage-7-release` → `main`), awaiting the owner's review. Tag `v1.0.1` after approval |

## 8. Proposed dates (A10), superseded by §10

**What the days are:**
- **Day 1:** about 2–3 hours at the computer, logged into Ghost Admin, while I guide step by step. The site goes **private** and the new theme and content are installed.
- **Days 2–3:** checking everything privately, and entering the 10 articles.
- **Day 4:** the site goes **public**.

| | Proposal |
|---|---|
| N6 HSTS review (separate, short, not part of Phase D) | Wed 25 Nov |
| **Day 1** (private setup) | **Thu 26 Nov, 10:00** |
| Day 2 (testing, articles) | Fri 27 Nov |
| Day 3 (buffer, go/no-go) | Sat 28 Nov |
| **Day 4** (public launch) | **Mon 30 Nov, 10:00**: a clinic day, so WhatsApp enquiries can be answered |

The proposal depends on the 10 articles being ready by Day 2, and on the merge of PR #10, the G12 result and written approval of Phase D before Day 1.

## 9. Article review (10 Dec 2026)

**Received:** `Artikel_FINAL_v2_dengan_imej_checked.zip`: 10 Word articles (about 1,400–3,100 words each) and 48 images. Reviewed read-only; **no article file was changed** (all 58 files verified identical to the upload).

**Overall:** well structured (question headings, short answer, FAQ, "Bila perlu berjumpa doktor"); references are real sources (NHS, Mayo Clinic, AUA, EAU, KKM CPGs, NHMS 2023, NPRA, peer-reviewed studies); careful tone. Every image has an alt text, written in the articles as `[ALT TEKS: …]` notes.

**Corrections required before publishing** (owner decisions, 10 Dec):

| # | Issue | Article(s) | Correction |
|---|---|---|---|
| 1 | Shockwave cost "RM4000–RM6000" | Shockwave | Owner: RM450 is the à la carte price per session; RM4,000–6,000 is the **package** of 7–10 sessions of Shockwave Therapy and Kegel EMS together. Reword so both are stated |
| 2 | Hours "10pagi-7mlm" | First consultation | **Isnin – Sabtu, 10 pagi – 6 petang**, by appointment only |
| 3 | Maps link `…RVDyWiaa6mqEwr4u6` | First consultation | Use the listing link `https://share.google/7QN0PzXRBpCnK5JTG` |
| 4 | "Konsultasi WhatsApp" with the doctor, including "rawatan tanpa perlu hadir secara fizikal" (9 sentences) | ED guide, Diabetes, Anxiety, Kegel, Shockwave | Owner: WhatsApp is for **booking and brief questions only**; a doctor cannot ethically consult online. Booking mentions stay |
| 5 | Leftover note "[SEMAK PEMATUHAN: lesen/pendaftaran premis & iklan]" | Diabetes | Owner: the check has been done; delete the note |
| 6 | "anda boleh memilih untuk berjumpa doktor lelaki" | Testosterone | Owner: one doctor (male), no choice; reword |
| 7 | Byline line with `[PAUTAN: URL HALAMAN BIO DOKTOR]`, `[TARIKH]` (and `[NAMA PENULIS]`, `[NAMA DOKTOR]`, `[KELAYAKAN]`, `[NOMBOR MMC]` in two articles) | All | Do not paste: the theme shows the author, credentials and date |
| 8 | "Meta Data" sections; "Kandungan" list (ED guide) | All / ED guide | Do not paste as text: meta goes into Ghost's SEO fields; the theme builds "Dalam artikel ini" from the headings |

**For the doctor to confirm:** every number in the text and infographics against its source (e.g. 52% aged 40–70, 66.3%, 15.6%, 3.6 juta, 2–3 IIEF points, 10–15% testosterone fall), and two statements: "kebimbangan prestasi boleh sembuh sepenuhnya? Ya, dalam banyak kes" (Anxiety FAQ) and the Shockwave opening about tongkat ali and ED pills.

**Images:** all 1200 × 800 JPEG with the himandme.my mark; consistent illustrated style. The article main photo is shown at 16:7 on desktop (top and bottom trimmed) and up to 1280px wide, so slightly soft on large screens (1600px+ ideal later). **Kegel article: use `kerusi-kegel-ems-otot-lantai-pelvis.jpg` as the main photo** (the first image is an infographic whose text would be cut). The WhatsApp image in the first-consultation article should show a booking, consistent with correction 4.

## 10. Requested one-day launch: Fri 11 Dec 2026 (owner request, 10 Dec)

**Not yet authorised.** It needs the written approval of Phase D (S8) and the conditions in §6. Example timeline (start time to be agreed):

| Time | Step | Site shows |
|---|---|---|
| 09:30 | Fresh backup (T17): snapshot, then `phase-c-backup.sh` | Old site |
| 10:00 | D1–D10 and E: private mode on, checks, import, theme 1.0.1, settings, routes, redirects | Private page |
| 12:30 | F: smoke test with the private-site cookie (owner's WSL), §7 checks, visual review | Private |
| 13:30 | Paste the 10 corrected articles | Private |
| 16:30 | F re-check with the articles; G: owner's written "launch approved" | Private |
| 17:00 | H1–H3: private mode off, public checks | **New website** |

If any check fails, the site stays private and the work continues the next day. It is never made public half-done. The +24 h check and the 48 h sign-off follow as planned.
