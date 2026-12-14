# Pilot 2027 scope proposal (P2)

Status: **confirmed by the owner on 14 December 2026** (all five decision points accepted with the recommendations below). This document is the scoping evidence for roadmap P2's item "Start with one small pilot project tied to a real Indonesian community or business need" and for Zettly todo 1608 ("Launch the first 2027 school/community pilot (target)").

## Evidence base

- **Indonesia Emas 2045 program brief** (public site, `programs` data): underserved, remote, rural, and low-access communities; local partnerships supported by reusable open materials; low-bandwidth access as a core constraint; published output = "a documented pilot tied to a real community learning or project need".
- **Programming Foundations program** (status: active pilot): the self-paced first module is live; the 8–12 week facilitated model is still in development — the pilot is its first real validation.
- **First learning track** ("Build a simple personal webpage", `belajar/docs/first-learning-track.md`): four 20–30 minute lessons plus a 45–60 minute capstone; audience = Indonesian learners new to web development; measurable outcome = a one-page personal profile in semantic HTML and responsive CSS, verified at narrow and wide viewports; published at `/learn/first-web-page` with downloadable starter files and consented progress tracking.
- **Partner categories** (public site): educational institutions, CSR corporations, foundations/NGOs, technology partners, community partners, and professional mentors.
- **Zettly planning todos 1608–1612**: pilot launch → pilot evidence review → 2027 outcomes and 2028 partnership planning → 2028 regional readiness → 2029+ direction.

## Options

| Option | Target shape | Why it fits | Main risk |
|---|---|---|---|
| **A. Community partner cohort (recommended)** | One community partner from the existing network; 15–25 learners; facilitated 8–12 week run of the first learning track | Matches "a real Indonesian community learning or project need"; uses only shipped assets (live track, consented progress, open materials); smallest capacity load | Partner recruitment sits outside the organisation |
| B. School cohort | One vocational (SMK) class, curriculum-aligned | The institutions partner category is ready; stable cohort | School calendar and device/connectivity constraints lengthen the gate |
| C. MSME business-need pilot | One MSME needing a community or catalog page | Matches the roadmap's "community **or business** need" wording literally | The project-based pathway program is still in development |

## Recommendation

**Option A, with Option B as fallback.** A community cohort reuses only assets that already exist (published track, starter files, consented progress API, open materials), gives the 8–12 week facilitated model its first real validation, and keeps mentor capacity inside what one owner plus one or two mentors can carry. Option B stays ready as a fallback if community recruitment stalls by the Q1 2027 gate.

## Proposed scope (recommended option)

- **Target:** one community partner named from the existing ProgramingLive network at confirmation; 15–25 learners with no prior programming experience.
- **Learner outcome:** the first learning track capstone (one-page personal profile, semantic HTML + responsive CSS, viewport-verified at 375px and 1280px) **plus** one community-tied output note (a community information page or catalog stub) so the "community or business need" wording stays honest.
- **Track:** the first learning track, facilitated over 8–12 weeks; self-paced fallback for absent participants.
- **Partner criteria:** a local facilitator available; shared devices and connectivity (low-bandwidth acceptable); consent for progress signals; willingness to publish outcomes.
- **Mentor capacity:** the owner as lead mentor plus one or two professional mentors (partner category "Mentor Profesional"); one 60-minute weekly sync.
- **Delivery:** hybrid (online plus local facilitation); text-first and low-bandwidth by design.
- **Measurement:** participation, lesson completion, capstone completion, and feedback — consented signals only, following the track's consent model and the mission measurement standard; no invented impact totals.
- **Readiness gate (todo 1608):** the owner confirms partner, timing, capacity, consent, and delivery model before launch.

## Timeline (mapped to Zettly)

| Zettly todo | Due | Milestone |
|---|---|---|
| 1608 | 2027-03-06 | Partner and scope confirmed; cohort launched |
| 1609 | 2027-05-29 | Pilot evidence reviewed; learning pathway improved |
| 1610 | 2027-12-18 | 2027 outcomes reviewed; 2028 regional partnership plan |
| 1611 | 2028-06-24 | 2028 regional pilot and partnership readiness reviewed |
| 1612 | 2028-11-25 | 2029+ scale and international collaboration direction set |

## Decision points for the owner

1. Option A, B, or C (recommendation: A, fallback B).
2. Which community partner from the existing network (to be named at confirmation).
3. Start window: confirm a launch no later than March 2027 (todo 1608 due date).
4. Mentor pairing: owner plus whom.
5. Consent model: opt-in progress tracking (already built) — confirm.

## After confirmation

- Update `docs/IMPLEMENTATION_ROADMAP.md` (P2 checklist) and `data/development-progress.json` in the same change, per the repository standard.
- Convert todo 1608 into a launch checklist with the confirmed partner, timing, and capacity.

## Confirmed decisions (owner, 14 December 2026)

1. **Option A** (community partner cohort), with Option B (school cohort) as fallback if community recruitment stalls at the gate.
2. **Anchor partner candidate:** the community network around the Beautyworld clinic sites (timeless Bintaro first candidate), shortlisted against the Mitra Komunitas partner category and confirmed at the launch gate; the owner may swap the anchor before launch.
3. **Start window:** launch no later than March 2027 (todo 1608 due date).
4. **Mentor pairing:** the owner as lead mentor plus one or two professional mentors; final pairing named at the launch gate.
5. **Consent model:** opt-in progress tracking as already built (guests zero-tracking; authenticated opt-in revocable).

## Launch checklist (todo 1608)

- [ ] Confirm the community partner shortlist (anchor candidate above) and name the partner.
- [ ] Name the final mentor pairing (owner + one or two mentors).
- [ ] Confirm cohort size 15–25 learners and the facilitated 8–12 week schedule.
- [ ] Confirm facilitator, shared devices, and connectivity (low-bandwidth acceptable).
- [ ] Prepare the consent form for progress signals and the publication agreement.
- [ ] Set the weekly 60-minute mentor sync and the measurement plan (consented signals only).
- [ ] Publish the participation path so a visitor can join the documented pilot.