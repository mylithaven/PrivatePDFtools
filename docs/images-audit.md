# `docs/images/` Duplicate & Missing Mockups Report

Checked under `GEM-2` — **no files deleted or modified**.

---

## 1. Identical Image Pairs in `docs/images/` (by SHA-256)

Out of 13 files in `docs/images/`, **4 pairs (8 files)** are byte-for-byte identical:

| SHA-256 | Size | Referenced Copy (Keep) | Unreferenced Duplicate (Propose Delete) |
| --- | --- | --- | --- |
| `b92fbc82b59bcc09ffd17844b35b3de253dfcab95e95cb7ccec07ffd6cc7a9d0` | 502,828 B | `docs/images/home-redesign-mockup.jpg` | `docs/images/home_redesign_mockup_1798299977747.jpg` |
| `61d48b22dd9695f84e124d1efcd9c9ee0f191672e3fc87dfe4b04a27697caa95` | 467,751 B | `docs/images/pdf-hub-redesign-mockup.jpg` | `docs/images/pdf_hub_redesign_mockup_1798299979800.jpg` |
| `21cd1149a2588ea0b85f46b2f4d54f435d85401d1d0b92e35217221d28c2dc8b` | 482,788 B | `docs/images/qr-hub-responsive-mockup.jpg` | `docs/images/compact_hub_responsive_mockup_1798299978704.jpg` |
| `46bf943c49a03b8d0e7cafc90ef7a5f9f9e4b1029a2246a1d3825a793472ddcd` | 469,219 B | `docs/images/homepage-improvements-comparison.jpg` | `docs/images/homepage_improvements_comparison_1798302679102.jpg` |

*(Total reclaimable space: **1,922,586 bytes / ~1.83 MiB**. The other 5 images in `docs/images/` are unique.)*

---

## 2. Missing Mockups Referenced by `docs/main-pages-design-audit.md`

These 3 paths are linked in `docs/main-pages-design-audit.md` but do not exist in `docs/`:

- `docs/hub-jump-bars-and-info-strips.jpg` (lines 15, 66, 76, 81, 87, 109, 110)
- `docs/homepage-tablet-grid-fix.jpg` (line 16)
- `docs/homepage-hover-states.jpg` (line 17; note that `docs/images/hover_states_comparison_1798301973508.jpg` exists in `docs/images/`)

---

## 3. Proposal (Awaiting Approval)

Delete the **4 unreferenced timestamped duplicates** listed above (`home_redesign_mockup_1798299977747.jpg`, `pdf_hub_redesign_mockup_1798299979800.jpg`, `compact_hub_responsive_mockup_1798299978704.jpg`, `homepage_improvements_comparison_1798302679102.jpg`) while keeping the 4 kebab-case filenames referenced by `docs/main-pages-design-audit.md`. Waiting for your approval before deleting anything.
