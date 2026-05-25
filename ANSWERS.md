# ANSWERS

## 1) How to run
Exact steps on a fresh machine:

1. Install a modern browser (Chrome, Edge, or Firefox).
2. Download/clone this repository.
3. Open `index.html` in the browser.

No package installation is required for this static version.

Optional local server (if preferred):
- With VS Code Live Server, right click `index.html` and choose "Open with Live Server".

## 2) Stack choice
I chose a static website stack (HTML + CSS + vanilla JavaScript) with browser localStorage because:
- It is the fastest way to deliver a working, persistent CRUD app.
- It has zero runtime dependencies and is very easy to run on a fresh machine.
- For this scope, vanilla JS keeps complexity low and behavior explicit.

A worse choice for this specific submission would have been a heavy framework setup with build tooling (for example, adding a full SSR stack) because it would increase setup time and operational complexity for a small app without giving proportional value.

## 3) One real edge case
Edge case handled: corrupted or invalid JSON in localStorage.

Reference: `script.js`, lines 29-37 (`loadNotes()` with `try/catch`).

What happens with handling:
- If stored data is malformed, the app catches the parse error and safely falls back to an empty notes array.
- The UI still loads and remains usable.

What would happen without handling:
- `JSON.parse` would throw and break initialization, which could prevent the app from rendering correctly.

## 4) AI usage
I used AI in the following places:

1. Claude:
- Prompted for UI wording ideas and checklist phrasing.
- Output provided copy suggestions for labels/messages.

2. Gemini:
- Prompted for ways to structure CRUD logic in plain JavaScript.
- Output provided function organization suggestions.

3. Copilot:
- Used during implementation to autocomplete HTML/CSS/JS and refactor small code blocks.
- Output provided inline code completions.

4. ChatGPT:
- Prompted to help draft requirement checks and documentation wording.
- Output provided draft text patterns for explanations.

One thing I changed from AI output and why:
- I changed generated storage-loading logic to include defensive parsing and fallback behavior (`try/catch` in `loadNotes()`), because reliability with corrupted localStorage data was more important than the shorter generated version.

## 5) Honest gap
One thing not good enough:
- The original requirement asked for MongoDB persistence, but this submission currently uses browser localStorage only.

What I would do with one more:
- Add a small backend API (Node.js + Express + MongoDB), migrate note persistence to MongoDB, keep the same frontend UI, and update README with exact install/run commands for backend + database.

## Extra: meaningful feature beyond basic CRUD
Beyond CRUD, the app includes practical note management features:
- Favorites toggle
- Search across title/content/category
- Category filter
- Multiple sort modes (newest, oldest, title, favorites-first)

Why this matters:
- These features make retrieval faster and the app useful at real note volume, not just a basic CRUD demo.
