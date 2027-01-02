# Decision 87: Lint and format tools

- **Status:** Accepted
- **Sections:** [Tech stack](../spec/tech-stack.md)

ESLint (with Next.js's own config) lints and Prettier formats. TypeScript stays below 6.1 until `typescript-eslint`, which that config is built on, supports TypeScript 7. Markdown isn't formatted: the docs are wrapped by hand.
