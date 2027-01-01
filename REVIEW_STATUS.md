# Review status (baseline f3a88e9, cache v34)

| ID | Finding | Status | Code evidence | Test result |
|----|---------|--------|---------------|-------------|
| 2 | Card import validation | CONFIRMED, fixed | cards.js `vcCheck`, `vcMerge`. Old handler had no size/count limit, could change the list partly, kept cards in memory after a failed save | Valid, bad JSON, wrong shape, null entry, big image, 61 cards, duplicate ID, quota: passed (Chromium) |
| 3 | Cards missing from backup | CONFIRMED, fixed | index.html `BKTXT`, `restore`: optional `C` field, merge only | Fresh browser, repeat, old file without `C`, bad card, failed progress write: passed |
| 4 | Progress access | DESIGN TRADE-OFF, unchanged | About > Progress, two taps from Home; no direct Home link | Link works. Back does not return to the Help tab |
| 5 | Emoji cards | DESIGN TRADE-OFF, unchanged | Custom photos cover unclear symbols | Photo upload and unreadable file: passed |
| 6 | Printing | CONFIRMED (small cards, no margin on page 2), fixed | print CSS, `@page vc` | A4 PDFs of cards (2 pages, Hindi, photo), first-then, schedule, steps and a story inspected |
| 7 | Keyboard and state | CONFIRMED (focus lost on redraw), fixed | cards.js `redraw`, `vcBig`, `aria-pressed` | Focus and pressed state kept on card selection; no sideways scroll at 320px |

| 8 | Failed card rollback after failed progress write (commit 8b52312) | CONFIRMED, fixed | index.html `undoCards`, restore handler. Old code ignored the `vcSave()` result, said data was unchanged, and left memory and storage different | `tests/restore_rollback.py`: before fix 1 pass, 3 fail; after fix 4 pass |

If rollback fails, the added cards stay (merge only adds, so earlier cards are kept) and the message says so. If the app closes between the card save and the progress write, the added cards also stay.

## Not tested
Real phones, Safari/iOS printing, screen readers, 200% zoom, emoji on other platforms, service-worker update prompt. A4 landscape: the app's page rule keeps portrait.

## Limits
- 60 custom cards. Browser storage may fill sooner; the app then refuses and keeps existing cards.
- "Undo last restore" undoes progress only; cards added by a restore stay (delete them in My cards).
- Older app versions ignore cards in a new backup.
- Backup files now contain card photos.
- Hindi wording needs a native speaker's check.

## Commit summary
Validate card imports, include cards in backup, fix card printing and keyboard focus.

## Feedback review (cache v36)

| Finding | Status | Test result (headless Chromium, 320px) |
|---|---|---|
| Browser details added without consent in the app | Partly confirmed (GitHub showed them before submit), fixed: visible, off by default | Off and on: issue URL and copied text checked |
| Draft kept only in memory | Not changed: survives close, reopen and navigation; lost on reload | Close/reopen passed |
| "Level 2 opens the next skills" | Confirmed, wording fixed | Text only |
| Long Hindi report: GitHub returned 500 (found in this review) | Fixed: links over 6000 characters are not opened | Blocked and allowed cases passed; GitHub checked logged out only |

Keyboard: Enter opens, Tab reaches all controls, Escape closes and focus returns. Back closes the dialog.
Not tested: real phones, Safari, screen readers, logged-in submission.

## Stories, routines and navigation review (baseline 7a44513, cache v39)

Fixes released in cache v40.

| ID | Finding | Verdict | Severity | File, function | Reproduce (old code) | Fix | Result |
|----|---------|---------|----------|----------------|----------------------|-----|--------|
| S1 | Stories merged before progress was restored | Confirmed | High | stories.js click listener, `stMerge`; index.html restore handler | Restore a backup with a new story, make the `tg1` write fail: the story stays in `lm_st` | Stories merge inside the guarded flow and roll back with cards | Pass |
| S2 | Story write failure ignored | Confirmed | Medium | `stMerge` | Make the `lm_st` write fail: progress restored, no warning | Nothing is restored; message says so | Pass |
| S3 | Backup stories not size or type checked; duplicate IDs added twice; 30 limit silent | Confirmed | Medium | `stOk`, `stMerge` | Restore a 5000-character title, a numeric `sit`, or the same ID twice | `stCheck` rejects the whole file, removes duplicates; skipped items are reported | Pass |
| S4 | Older backups without stories | Rejected | - | restore | Restore a file without `S` | None needed | Pass |
| S5 | Caregiver review reminder | Partly confirmed: "Read every line before saving" existed | Low | `stForm` | Open the story form | Now says AI can be wrong; check before saving or showing the child | Text only |
| U1 | Keyboard focus lost in story and routine screens | Confirmed | Medium | `stDraw`, story page, cards.js `redraw`, routine picker | Press Enter on Save, Delete or Next; focus returns to the page body | Focus is kept or moved to the next control | Pass |
| U2 | Back from a sibling tab goes Home | Design trade-off, unchanged | - | index.html `go` | Home > Visuals > Steps > Back | None | Behaviour confirmed |
| U3 | Restore message named the removed Progress tab | Confirmed | Low | index.html restore handler | Restore a backup | Says "Home and My child" | Text only |
| U4 | 320px layout, offline, navigation links | No defect found | - | - | `tests/ux.py` | None | Pass |

Tests: `python3 tests/restore_stories.py` (15 checks) and `python3 tests/ux.py` (22 checks), headless Chromium.

`tests/restore_rollback.py`, cited above, is not in the repository.

Not changed: if `lm_st` is unreadable at start-up, the next save replaces it (low, needs already damaged storage). "Undo last restore" does not remove added stories, the same as cards. If the app closes during a restore, added cards and stories stay.

Not tested: real phones, Safari, screen readers, printing.

Critical/high code review closed.
