# Streamdown Demo Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Build a web demo that lets users type imperfect Markdown on the left and see Streamdown render it on the right, with a header button that simulates streaming animation.

**Architecture:** Use a Vite + React + TypeScript app with Streamdown as the renderer. Keep malformed Markdown presets and streaming helpers in a small utility module so they can be unit-tested independently, while the main App component focuses on layout, editor state, preset switching, and the simulated streaming playback.

**Tech Stack:** React 19, TypeScript, Vite, Streamdown, Vitest, Testing Library, Tailwind v4 source scanning plus custom CSS.

---

### Task 1: Add test harness and helper module contract

**Objective:** Define the preset data and streaming helper behavior before implementation.

**Files:**
- Create: `src/lib/demo-data.ts`
- Create: `src/lib/demo-data.test.ts`
- Modify: `package.json`
- Modify: `vite.config.ts`

**Step 1: Write failing tests**
- Assert malformed sample presets exist and include non-standard Markdown cases.
- Assert the chunking helper returns progressive frames and ends on the full input.

**Step 2: Run test to verify failure**
- Run: `npm run test -- src/lib/demo-data.test.ts`
- Expected: FAIL because files/scripts do not exist yet.

**Step 3: Write minimal implementation**
- Export typed sample preset data.
- Export a deterministic frame builder for the streaming animation.
- Add Vitest config and test script.

**Step 4: Run test to verify pass**
- Run: `npm run test -- src/lib/demo-data.test.ts`
- Expected: PASS.

### Task 2: Add app-level rendering test

**Objective:** Capture the required split layout, preset controls, and animation button contract in a UI test.

**Files:**
- Create: `src/App.test.tsx`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx` if needed for CSS/import compatibility

**Step 1: Write failing test**
- Assert the page renders an editor region, preview region, malformed preset controls, and a simulate-stream button.

**Step 2: Run test to verify failure**
- Run: `npm run test -- src/App.test.tsx`
- Expected: FAIL because the starter Vite page does not include those elements.

**Step 3: Write minimal implementation**
- Replace starter content with semantic shell and placeholder controls that satisfy the test.

**Step 4: Run test to verify pass**
- Run: `npm run test -- src/App.test.tsx`
- Expected: PASS.

### Task 3: Implement the actual Streamdown playground UI

**Objective:** Replace placeholders with the real two-pane editor/preview, sample switching, and preview metadata.

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/index.css`
- Remove or stop using: `src/App.css`, starter assets

**Step 1: Expand behavior with tests if needed**
- Add assertions for preset switching and initial malformed content visibility if current tests are insufficient.

**Step 2: Implement UI**
- Left pane: textarea plus fake malformed sample buttons.
- Right pane: Streamdown rendering of the current or simulated content.
- Header: title, explanatory copy, and simulate-stream action.

**Step 3: Verify**
- Run: `npm run test`
- Expected: PASS.

### Task 4: Implement streaming animation behavior

**Objective:** Make the header button progressively reveal content in the preview using Streamdown’s animation support.

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/lib/demo-data.ts`

**Step 1: Add failing helper/UI assertions as needed**
- Ensure streaming frames are progressive and that the app can enter and exit a streaming state.

**Step 2: Implement minimal behavior**
- Build progressive preview frames from the current editor text.
- While animating, disable the button and feed frames into Streamdown with `animated` and `isAnimating`.

**Step 3: Verify**
- Run: `npm run test`
- Expected: PASS.

### Task 5: Final polish and validation

**Objective:** Ensure the demo builds, lints, and documents what malformed Markdown cases it demonstrates.

**Files:**
- Modify: `README.md`
- Modify: any source files needing cleanup

**Step 1: Verification**
- Run: `npm run test`
- Run: `npm run build`
- Run: `npm run lint`

**Step 2: Document**
- Update README with project purpose, run commands, and the malformed Markdown cases included.

**Step 3: Final review**
- Confirm the preview still renders intentionally messy Markdown such as adjacent emphasis markers, unclosed formatting, and partial code fences.
