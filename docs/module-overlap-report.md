# MODULE OVERLAP REPORT — Phase 2 (2026-07-11)

Every pair of modules with meaningful conceptual overlap, and how the reconstruction
resolves it. Principle: overlap resolved by **explicit bridging and ordering**, not deletion
— both sides were audited as useful (`full-module-audit.md`).

## 1. m4 (Memory & Context) ↔ m11 (Knowledge Graphs & User-Owned Data)
- **Overlap:** both teach persistent memory; m4 = markdown-files memory, m11 = structured
  store with provenance.
- **Resolution:** ordered adjacently in Stage 4 as v1 → v2 of the same system. m4's closing
  lesson now states the upgrade path; m11's opening frames itself as the structured upgrade.
  No content deleted. SPR-06 (memory vault) is the shared apply-point.

## 2. m2 (Create Your Own Agents) ↔ m12 (Personal Agent Runtimes)
- **Overlap:** skills-as-primitive appears in both (m2l3 teaches writing skills; m12l1 shows
  skills as a runtime component).
- **Resolution:** intentional bridge, kept. m2 = author skills for a coding agent; m12 =
  where skills live inside a persistent runtime. m12 text now says this explicitly and
  points back to m2l3 as the prerequisite.

## 3. m12 (Personal Agent Runtimes) ↔ NEW m19/m20/m21 (Persistent Agents / Hermes / OpenClaw)
- **Overlap risk:** the new persistent-agent stage could have duplicated m12's runtime
  anatomy and permission tiers.
- **Resolution:** m12 keeps anatomy + permissions (the build-your-own view, applied in
  SPR-08). m19 teaches persistence *concepts* (memory vs process vs schedule vs gateway,
  when NOT to persist). m20/m21 are product-specific (Hermes, OpenClaw). Ordering in Stage 5:
  m19 → m12 → m20 → m21. m12's old conceptual-only Hermes/OpenClaw mentions now hand off to
  m20/m21 instead of dead-ending.

## 4. m7 (Ship in 3 Hours) ↔ SPR-01 (Ship an AI Tool)
- **Overlap:** SPR-01 is the guided version of m7's capstone.
- **Resolution:** kept deliberately — m7 moved to Stage 0 as orientation; SPR-01 is Stage 0's
  first ship. The lesson→sprint strip makes the relationship one click.

## 5. m8l2/m8l3 (3D-site & video businesses) ↔ SPR-13/SPR-12 (the builds)
- **Overlap:** business lesson vs build guide for the same artifact.
- **Resolution:** complementary by design; both live in Stage 9 with cross-links. No change.

## 6. m3 (Parallel Orchestration) ↔ LAB-A (Orchestration Simulator)
- **Overlap:** LAB-A passively illustrates what m3l1 teaches and SPR-04 has you build.
- **Resolution:** LAB-A deprecated — removed from nav/home; route preserved with a note
  pointing to SPR-04.

## 7. m5 (Token Economy) ↔ NEW m17/m18 (Local models)
- **Potential overlap:** "reduce API cost" motivation appears in both.
- **Resolution:** m5 owns cloud-token economics; m17 cites m5 for the cost baseline and owns
  the local-inference alternative. Cross-referenced, not merged.

## 8. NEW m15 (AI-Assisted Product Design) ↔ m2l1 (CLAUDE.md)
- **Potential overlap:** both teach steering Claude Code with project files.
- **Resolution:** m15 references m2l1's CLAUDE.md mechanics rather than re-teaching them;
  m15 owns the design-brief/visual-verification workflow. m15 sits earlier in the path
  (Stage 1) and teaches only the minimal CLAUDE.md usage needed for design work, with a
  forward pointer to m2 for the full treatment.

## 9. NEW m18 (Choosing & Using Local Models) ↔ m10 (Agent Evaluation)
- **Potential overlap:** comparing two models on one task is an eval.
- **Resolution:** m18's comparison exercise is deliberately informal; it forward-references
  m10 for the systematic method.

## Duplicates found and merged: none required deletion
The extension phase (correctly) avoided duplicating content; overlaps were all
bridge-shaped. Reconstruction resolved them with ordering + explicit bridge text. Zero
modules were deleted; one lab was deprecated.
