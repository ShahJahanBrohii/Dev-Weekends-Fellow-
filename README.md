# QuickNotes (Static Website)

A localStorage-based CRUD mini-app where you can create, view, update, delete, search, filter, and favorite notes.

## How to run

No install is required.

1. Open `index.html` directly in a browser.
2. Start creating notes.

Alternative (VS Code):

1. Install the Live Server extension.
2. Right click `index.html` and choose **Open with Live Server**.

## Data persistence

Notes are saved in browser localStorage under key `quicknotes_items_v1`, so they remain after page reloads or browser restarts (in the same browser profile).

## Current scope note

This implementation is intentionally static and uses localStorage, not MongoDB.
