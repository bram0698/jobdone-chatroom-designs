# Job Done — Chatroom UI · Project Context & Handoff

> **Purpose of this file:** a self-contained brief so a *new* Claude Cowork conversation can continue the work without re-deriving anything. Two next jobs are open: (1) **deploy `job-done-chat-preview.html` to GitHub Pages**, and (2) **build the chatroom in Figma** once the Figma rate limit clears. Paste this file (or its path) into the new conversation.

---

## 1. What the project is

Designing an **in-app chatroom / messaging feature** for the **"Job Done"** mobile app (a marketplace connecting consumers with trade providers — plumbers, electricians, carpenters, etc.). The chat lets a Consumer and a Provider message each other around a specific job.

The work was driven by:
- A **Draw.io wireframe** (2 user flows, uploaded as `job-done-chat-wireframe.drawio.pdf`).
- The client's **existing Figma design system** (file "Job Done APP Design (Copy)").

Deliverables produced so far:
1. `Job-Done-Chatroom-Design-Plan.docx` — the full written design plan/spec.
2. `job-done-chat-preview.html` — a self-contained, interactive HTML preview of all 6 screens (the artifact to deploy to GitHub Pages).
3. `build_plan.js` — the Node script that generates the .docx (uses the `docx` npm package). Not needed for deployment.

---

## 2. The two flows (from the wireframe)

- **Flow 1 — Resume a chat:** User opens the chat list, picks a conversation, continues messaging. Can start a native phone call (opens native dialer, NOT in-app VoIP), take/send a photo, or attach a file.
- **Flow 2 — Initiate a chat:** Consumer opens a Provider's profile → taps a "Message" CTA → lands in a new empty chatroom with starter prompts → sends first message.

---

## 3. Key product decisions (all confirmed by the user)

- **Entry point:** a NEW **"Chat" tab** added to the **bottom tab bar**, at the **far-right** position. Label = "Chat", icon = a simple/generic chat-bubble. Carries an unread-count badge. (This replaced an earlier idea of an Account-page "Messages" CTA.) The Provider-Profile "Message" CTA is kept for Flow 2.
- **Roles:** Consumer and Provider share ONE layout; differences are **copy/labeling only** (e.g. status-line wording, starter prompts).
- **Theme:** light mode only for v1.
- **Scope:** conversations list, 1:1 chat thread, empty/loading states, message status states (sent/delivered/read, typing), attachments (image/file/camera), job-context banner, native call hook.
- **Out of scope v1:** group chats, voice notes, in-app VoIP, message search, reactions, edit/recall, push-notification design, dark mode.

---

## 4. Design system — REAL tokens (read directly from the live Figma file)

**Font:** **Montserrat** (NOT SF Pro Text — an earlier draft wrongly assumed SF Pro). Real published text styles: `Body` (16), `Body Bold`, `H1` (40), `H2` (20), `H3` (18), `H4 - grey sub headings` (12), `H5 - pull out bold` (SemiBold 14), `H6 - Reg` (14), `H7 - bio heading` (28), `Button text` (Medium 15), `LOCATION` (16).

**Colors — real "JD - …" paint styles:**

| Style name | Hex | Use in chat |
|---|---|---|
| **JD - Blue 2** | `#040ABE` | DOMINANT/primary — header, sent bubble, send button, unread badge, active Chat tab |
| JD - Blue 1 | `#A9C2E9` | light blue accents |
| JD - Grey 1 | `#DCE3EA` | bottom-bar pill, dividers/hairlines, input border |
| JD - Grey 2 | `#4C657E` | secondary text, timestamps, inactive icons |
| JD - Grey 2 40% | `#F0F2F3` | received bubble, input field, soft surfaces |
| JD - Rich Black | `#0A0A0A` | primary text, active (filled) tab icon |
| JD - WHITE | `#FFFFFF` | backgrounds, text on Blue 2 |
| JD - Verified Green 2 | `#528D5B` | online dot, read tick (✓✓), success |
| JD - Green 2 | `#006400` | success/confirm |
| JD - Red 2 | `#CB0000` | failed message / retry |
| JD - Yellow - reviews | `#FFC107` | review stars |
| JD - Orange 2 | `#AB2E00` | (brand accent, used for one avatar gradient) |
| JD - Purple 2 | `#7A28CB` | (brand accent, used for one avatar gradient) |

> **Note on gradients:** The HTML preview uses subtle gradients *derived from* JD Blue 2 (e.g. `#2A30E6→#040ABE→#02076E`) for a premium look. The Figma file currently has only FLAT paint styles. When building in Figma, either (a) bind to the flat `#040ABE`, or (b) add 2 new gradient styles (header + primary) to the system. User's choice — not yet decided.

**Frame width:** **430px** (standard for all Job Done app screens).

---

## 5. Existing Figma components to REUSE (with node IDs / keys)

Discovered on the file's "🟠 Components" page (page id `4:546`):

- **Bottom tab bar** = `"Menu - icons"` COMPONENT_SET, node `345:31566`, key `cc9d1509b3cf0b425f0e7ddd7bed461ff7600066`. It's a grey `#DCE3EA` rounded pill, **3 icons** (search · star/favourites · person/account), 430×91. Active state = icon turns filled black. A `"With Text"` variant adds labels. **→ Must be extended to a 4-icon version adding the far-right Chat tab.**
- **Buttons** = `"Buttons solid"` COMPONENT_SET, node `380:16898`, key `f5f4023a880baeea556c8b1d18c410f65a422d1b`. Variants: Button - Blue / Green / Orange / Purple / Grey / Outline. Use **Button - Blue** (`#040ABE`).
- **Status bar** = `"iOS / status-bar-with-notch / SF"`, node `95:4727`, key `dc669e9e950f83203d721b3c56079cd1cc8d66ce`.
- **Header** = `"Logo area - 56px"`, node `4:581`, key `5f9db06059b074d427cce69552fd4720bdc5f758`.
- Misc icon components on real screens: `user`, `plus`, `arrow-narrow-right`, etc. (instanced inline).

**Figma file key:** `5GHkoEz9wGlU9Tzubz8wCE`
**Design-guide page** (where JD Blue 2 swatch lives): node `394:9089`; the JD Blue 2 swatch itself = node `394:11715`.

---

## 6. The 6 screens (built in the HTML preview)

- **S0** — Bottom tab bar with the new far-right **Chat** tab (icon + label + unread badge; active = JD Blue 2).
- **S1** — **Conversations List**: centered "Messages" header + edit icon; search pill; sections "ACTIVE CHATS" and "COMPLETED JOBS". Rows = avatar (gradient initials, online dot) · name · job line (blue) · last-message preview · timestamp · unread badge.
- **S2** — **Chat Conversation**: contact header (back · avatar · name · "Online · Leaking Pipe Fix" · phone icon); job-context card (wrench · job title · address · quote/schedule · "Scheduled" chip); thread with day dividers, received (white) + sent (blue gradient) bubbles, read ticks, typing indicator; input bar (clip · field · camera · send).
- **S3** — **New Chat (Empty State)**: provider header; centered provider card (avatar · "JKays Fabrication" · "Plumber · ★ 4.9 · 47 jobs"); "Say hi to start the conversation"; outlined starter-prompt chips; input bar.
- **S4** — **Empty list**: bubble icon tile · "No messages yet" · subtext · "Browse providers" CTA.
- **S5** — **Loading / Skeleton**: shimmer rows.
- **S6** — **Attachment & message states**: file bubble (PDF), image bubble, sent/read ticks, a failed "Not delivered · Retry" line, and an attachment sheet (Camera / Photos / File).

**Sample data used throughout:** Joshua Thorpe / Leaking Pipe Fix / "Sounds good, see you at 10am!" (2 unread); Jake Kalny / Electrical Repair (read); Rahman Bramantya / Carpentry Work / "Can we reschedule to Friday?" (1 unread); ABC Constructions / Renovation Project (completed, 5-star).

---

## 7. Visual style of the HTML preview (current state)

- **Premium 2026 look:** soft layered shadows, multi-stop blue gradients (header, sent bubbles, send button, badges), frosted/floating bottom tab bar with a "pill" highlight behind the active tab, grouped tail-less rounded bubbles, pill day-dividers, animated typing dots.
- **Flat vector icons:** ALL icons are inline single-stroke SVGs on a 24px grid (1.8px stroke) — back, edit, phone, search, star, user, chat, paperclip, camera, send, wrench, calendar, doc, image, alert, bubbles, arrow + vector signal/battery. **No emoji.**
- **S1 row treatment (latest change):** rows are **flat on one surface with hairline dividers** between them (divider starts after the avatar). Unread is shown by a **left blue dot + bolder preview + colored timestamp + count badge** — NOT by an alternating card background. (This replaced an earlier accidental "white card vs transparent" striping.) → In Figma this becomes one row component with an "unread" boolean variant.
- Font: Montserrat via Google Fonts. The file is a single self-contained `.html` (no external JS/CSS except the Google Fonts link) — ideal for GitHub Pages.

---

## 8. CURRENT STATUS & blockers

- **Design plan (.docx):** ✅ complete and up to date.
- **HTML preview:** ✅ complete, all 6 screens, premium + flat-vector + flat-row S1.
- **Figma build:** ⛔ **PAUSED** — hit the **Figma MCP write-call rate limit on the Starter plan**. Per Figma docs, Starter resets **monthly with only ~6 tool calls/month**; a **Pro/Org/Enterprise plan with a Full or Dev seat** raises it to ~200 calls/day (enough to build everything in one pass). **No nodes were written to the Figma file — it is untouched.** Resume requires the limit to clear or a plan upgrade.

---

## 9. NEXT TASK A — Deploy `job-done-chat-preview.html` to GitHub Pages

What a new conversation needs to do:
1. The file is a single self-contained HTML (only external dep = Google Fonts CDN, which works fine on Pages).
2. Typical path: create a GitHub repo → add the file as `index.html` (rename it) → enable GitHub Pages (Settings → Pages → deploy from `main` branch, root) → the site goes live at `https://<user>.github.io/<repo>/`.
3. The user will likely want help with the git/GitHub steps (creating the repo, pushing, enabling Pages). They may want the GitHub MCP connector or the `gh` CLI, or to do it via the GitHub web UI.
4. **Action for new convo:** ask whether they want it as its own repo or added to an existing one, and whether to rename to `index.html` (recommended for Pages root).

> The HTML file to deploy: **`job-done-chat-preview.html`** (in the Cowork outputs folder).

---

## 10. NEXT TASK B — Resume the Figma build (when limit clears)

Build order (each step validated with a screenshot):
1. Create a page e.g. "💬 Chat (Job Done)"; import the JD paint styles + Montserrat text styles by key.
2. Build **S0** — the 4-item bottom tab bar (extend "Menu - icons" 345:31566; add far-right Chat tab, chat-bubble icon, unread badge, active = JD Blue 2).
3. Build **S1 → S2 → S3**, then state screens **S4 / S5 / S6**.
4. Use real components (status bar 95:4727, header 4:581, Button-Blue from 380:16898) and bind colors to JD paint styles + Montserrat text styles.
5. Decide gradient question (flat #040ABE vs add gradient styles) before building bubbles/header.
6. Use the **figma-use** + **figma-generate-design** skills (mandatory before any `use_figma` call). Frame width 430px.

Still-open design questions (non-blocking):
- Exact role-specific copy (provider vs consumer wording / starter prompts).
- Whether to add gradient styles to the system or keep flat.
- Any in-chat compliance text (e.g. "keep payments on platform").

---

## 11. Files in the outputs folder

| File | What it is |
|---|---|
| `job-done-chat-preview.html` | **The deployable preview** (6 screens). Deploy this to GitHub Pages. |
| `Job-Done-Chatroom-Design-Plan.docx` | Full written design plan/spec. |
| `build_plan.js` | Node script that regenerates the .docx (needs `npm i docx`). Not needed for deploy. |
| `job-done-chat-wireframe.drawio.pdf` | The original uploaded wireframe (in uploads). |
| `PROJECT-CONTEXT-HANDOFF.md` | This file. |
