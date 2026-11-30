---
name: spec-change
description: Makes an agreed change to the product spec, keeping the section files in docs/spec/, the decision files in docs/decisions/ and docs/BACKLOG.md in step. Use whenever the spec needs to change - a new or revised decision, a resolved spec gap, or a story whose acceptance criteria no longer match the spec.
---

# Change the spec

The spec is the source of truth, so it only changes once the maintainer has agreed the change. If it hasn't been agreed yet, write up the proposed change and ask; don't edit the files.

The spec is split up (decision #85). `docs/SPEC.md` is the entry point and lists one file per theme or feature in `docs/spec/`. Decisions are one file each in `docs/decisions/`, indexed in `docs/decisions/README.md`. There is no version number or changelog file: git history is the changelog, so say what changed and why in the commit message.

Change everything in one commit, so the spec and the backlog never disagree:

## 1. The affected section files in `docs/spec/`

- Edit every file the change touches, and search all of `docs/spec/` and `docs/decisions/` for other mentions of the same thing (cross-reference links, the data model, tables, the milestones) so nothing is left saying the old thing.
- Sections have names, not numbers. Link cross-references to the file, and to a heading when you mean part of it: `[Playgroups](playgroups.md)`, `[Locked games](logging-games.md#locked-games)`, `[#61](../decisions/0061-creator-role.md)`.
- A new theme or feature gets its own kebab-case file and a line in the list in `docs/SPEC.md`. Renaming a file or a heading breaks links: search the repo for the old name and fix every link.
- If the data model changes, update `docs/data-model.dbml` to match.

## 2. The decisions (`docs/decisions/`)

- A new decision gets the next number and a file named `NNNN-short-topic.md` (four digits). Use the template in `docs/decisions/README.md`: title `# Decision N: Topic`, status, links to the sections it affects, the decision in one or two sentences. Add its number to the "Decisions:" line at the top of each section file it affects.
- Add a row for it to the table in `docs/decisions/README.md`.
- A decision that replaces an older one: don't delete the old file. Set its status to *Superseded by #N* (or *Accepted; refined by #N* when only part changes) in the file and in the index, and say in the new file what it supersedes or refines.
- A resolved open question moves out of "Open questions" in `docs/decisions/README.md`.

## 3. `docs/BACKLOG.md`

- Update the acceptance criteria of every story the change affects, and the Definition of Done if it changes.
- A resolved spec gap moves from "Still open" to "Resolved" in the backlog's spec gaps section, with the decision it became.
- If a story moves milestone, update the milestone table and the backlog's "Changes to the spec milestones".

## 4. Check

- Read the diff once more for anything still describing the old behaviour.
- Check that every relative link in `docs/` still points at a file and heading that exists.
- If code already relies on the old spec, list what has to change; don't change it in the same edit unless asked.

Report the decision numbers and the section files and stories changed, and suggest a commit message.
