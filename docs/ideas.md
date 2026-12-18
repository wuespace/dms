# Ideas for future changes

A shared list of ideas for the DMS. Anyone can add to it; implemented ideas move
to **Done** with a link to their pull request.

## How to add an idea

Add a line under **Inbox** (or directly under a fitting topic):

```md
- [ ] **Short title**: what should happen and why. _(your name, date)_
```

Don't worry about wording or details. Ideas in the inbox get sorted into a topic
and, if needed, a note on how they fit into the system.

**Status markers:** `[ ]` open · `[~]` in progress · `[x]` done

## Inbox

<!-- Add new ideas below this line. -->

## Upload and inbox

- [~] **Upload and inbox in one place**: merge "Hochladen" and "Posteingang"
      into one "Neues Dokument" page: a large "WBD-Nummern generieren" step on
      top, the upload area, then the documents waiting in the inbox. Today
      upload exists in three places (dashboard, upload page, inbox).
- [~] **Reload after processing**: after an upload, the page should update by
      itself once the document has been processed. This doesn't work at the
      moment.
- [~] **Show the folder when entering a WBD number**: while typing the number in
      the archive form, show which folder and register it belongs to (and
      whether you may write there).

## Search

- [ ] **One search, in the top bar**: clicking the search field expands a panel
      below it with filters (number, title, tags, date range, folder), replacing
      the separate search page fields. Today search exists in two places (top
      bar and search page).
- [ ] **Search within a folder or register**: a search field on folder and
      register pages that only searches there.
- [ ] **Operators**: e.g. `"exact phrase"`, `-exclude`, `OR`.
- [ ] **Date range**: only documents between two dates.
- [ ] **Sorting**: by date, number or relevance.
- [ ] **Case-insensitive search**: full-text search already ignores case; check
      the number, title and tag fields too.
- [ ] **Download search results**: all results as one ZIP file.

## Documents and tags

- [ ] **Edit tags**: add, remove and rename tags of archived documents. Tags are
      only a finding aid, so they may change after archiving (decided
      2026-12-17). Renaming a tag changes it on every document that has it.
- [ ] **Deprecated documents**: mark an archived document as deprecated, with a
      required reason (e.g. "archived under the wrong WBD number"). The file
      itself stays unchanged. Deprecated documents are hidden from folder and
      register lists by default; the list says how many are hidden ("3 veraltete
      Dokumente ausgeblendet – anzeigen"). They can still be found via search
      and direct links, and their page shows the reason, who marked them and
      when. Undoing it should be possible.
- [ ] **Download with a readable name**: a downloaded document is named after
      its number and title (e.g. `WBD 61 023 - Rechnung Serverhosting.pdf`)
      instead of an internal file ID.

## Folders

- [~] **Documents directly on the folder page**: if a folder has only a few
      documents (fewer than about 25), list them right below the registers, so
      no extra click on "Alle Dokumente anzeigen" is needed.
- [ ] **Download a folder**: all documents of a folder (or register) as one ZIP
      file. Its button belongs next to "Alle Dokumente anzeigen" in the folder
      header.

## Profile

- [~] **Profile page**: roles, user ID, language switch and logout in one place.
  Generator link and upload are already removed from it.

## In progress

- [~] **Permanent folder column** in the sidebar with configurable folder icons.
- [~] **Folder view**: access shown compactly with a tooltip, registers listed
  directly, "Alle Dokumente anzeigen" per folder.
- [~] **Local testing with a fake login** (see README).

## Done

<!-- Move ideas here once merged, with a link to the pull request. -->

## Order of work

UI-only changes come first; changes to the data model (editing tags, deprecated
documents) follow afterwards (decided 2026-12-17).

## Notes for implementers

Constraints that several ideas touch. Check them before starting:

- **Archived files stay immutable; metadata may change.** The stored file and
  its WBD number never change. Tags and the deprecated status may change
  afterwards (decided 2026-12-17), by users with write access to the document.
  The archive dialog text ("can't be modified") needs updating then.
- **Tags can grant read access.** `publicTags` from the config make a document
  readable for everyone (`getPermissionQuery`). Adding, removing or renaming
  such a tag changes who can see a document, so the UI must say so, and a rename
  must not turn tags into or out of public tags unnoticed.
- **A WBD number belongs to exactly one document, forever.** A deprecated
  document keeps its number, so the number stays taken even if the real document
  for it arrives later (decided 2026-12-17: intended). Two documents must never
  share a number. Number generation and "already archived" checks must keep
  counting deprecated documents.
- **Database fields stay backwards compatible**: new fields on archived
  documents (e.g. `deprecated`) must be optional with a default, so existing
  documents keep working without a migration.
- **Config changes stay optional**: new settings in `config.yml` need a default,
  because each deployment has its own config file.
- **Permissions**: every new query (search, downloads, ZIP exports) must go
  through `getPermissionQuery`, so nobody can download documents they can't see.
