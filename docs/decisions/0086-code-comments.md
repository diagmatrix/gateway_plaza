# Decision 86: Code comments

- **Status:** Accepted
- **Sections:** [Tech stack](../spec/tech-stack.md)

Comments only where the code can't say it: why something non-obvious is done (a workaround, an outside constraint, a legal reason), never what the code does. Kept as well: SPDX headers, `just` recipe descriptions (they are `just --list`'s help), and files that are documentation themselves (`.env.example`, `data-model.dbml`). No file-header summaries, section labels, commented-out code or JSDoc that restates names and types: the app is TypeScript.
