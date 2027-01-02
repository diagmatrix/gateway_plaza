// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, expect, it } from "vitest";

import {
    parseArguments,
    parseBacklog,
    planChanges,
    renderIssue,
    toIssueMarkdown,
} from "./backlog-issues.mjs";

const docs = "https://github.com/diagmatrix/gateway_plaza/blob/main/docs";
const decisions = new Map([
    [5, "0005-five.md"],
    [7, "0007-seven.md"],
]);

const backlog = `## 3. User stories

### M0 — Setup

Nothing here is app code.

**US-91 · Create the repo** ([Licensing](spec/licensing.md), decision #5)
As a maintainer, I want a repo.
- AC1: Public.
- AC2a: Listed:

| A | B |
|---|---|

### Later (not in v1)

- **L-01 · Live mode** ([Scope](spec/scope.md)): track life totals.

---

## 4. Coverage check

**US-99 · Not a story here**
`;

describe("parseBacklog", () => {
    it("reads stories and later items with their milestone, and nothing after them", () => {
        const stories = parseBacklog(backlog.replaceAll("\n", "\r\n"));
        expect(stories.map(({ id, milestone }) => [id, milestone])).toEqual([
            ["US-91", "M0 — Setup"],
            ["L-01", "Later"],
        ]);
        expect(stories[0].story).toBe("As a maintainer, I want a repo.");
        expect(stories[0].criteria).toBe(
            "- AC1: Public.\n- AC2a: Listed:\n\n| A | B |\n|---|---|",
        );
    });
});

describe("issue links", () => {
    it("are left out of the issue", () => {
        const link = " · [#5](https://github.com/diagmatrix/gateway_plaza/issues/5)";
        const linked = backlog
            .replace("**US-91 · Create the repo**", (title) => title + link)
            .replace("**L-01 · Live mode**", (title) => title + link);
        expect(linked).not.toBe(backlog);
        expect(parseBacklog(linked)).toEqual(parseBacklog(backlog));
    });
});

describe("later items", () => {
    it("separates the spec sections from the description", () => {
        const [, later] = parseBacklog(backlog);
        expect(later.context).toBe("([Scope](spec/scope.md))");
        expect(later.story).toBe("track life totals.");
    });
});

describe("toIssueMarkdown", () => {
    it("links every decision in a list", () => {
        expect(toIssueMarkdown("see decisions #5 and #7.", decisions)).toBe(
            `see decisions [5](${docs}/decisions/0005-five.md) and ` +
                `[7](${docs}/decisions/0007-seven.md).`,
        );
    });

    it("keeps other numbers from linking to issues", () => {
        expect(toIssueMarkdown("`GTC` #54 and `#7`", decisions)).toBe("`GTC` #<!-- -->54 and `#7`");
    });

    it("makes relative and same-page links absolute", () => {
        expect(toIssueMarkdown("[a](spec/a.md#1-b) [c](#5-gaps) [d](https://d.test)", decisions)).toBe(
            `[a](${docs}/spec/a.md#1-b) [c](${docs}/BACKLOG.md#5-gaps) [d](https://d.test)`,
        );
    });

    it("rejects a decision that doesn't exist", () => {
        expect(() => toIssueMarkdown("decision #999", decisions)).toThrow("#999");
    });
});

describe("renderIssue", () => {
    const [story] = parseBacklog(backlog);

    it("turns criteria into tasks, ticked only when the story is done", () => {
        expect(renderIssue(story, { decisions }).body).toContain("- [ ] AC1: Public.\n- [ ] AC2a:");
        expect(renderIssue(story, { decisions, done: true }).body).toContain("- [x] AC1: Public.");
    });
});

describe("parseArguments", () => {
    it("previews by default", () => {
        expect(parseArguments([]).create).toBe(false);
    });

    it("accepts story numbers split by commas or spaces", () => {
        const { create, done } = parseArguments(["--done", "US-01,US-02", "US-03", "--create"]);
        expect([...done]).toEqual(["US-01", "US-02", "US-03"]);
        expect(create).toBe(true);
    });

    it("rejects anything else", () => {
        expect(() => parseArguments(["--craete"])).toThrow("--craete");
        expect(() => parseArguments(["--done", "US-1x"])).toThrow("US-1x");
    });
});

describe("planChanges", () => {
    const issues = parseBacklog(backlog).map((entry) =>
        renderIssue(entry, { decisions, done: entry.id === "US-91" }),
    );

    it("creates everything in an empty repository", () => {
        const plan = planChanges(issues, { labels: [], milestones: [], issues: [] });
        expect(plan.label).toBe(true);
        expect(plan.milestones).toEqual(["M0 — Setup", "Later"]);
        expect(plan.create).toHaveLength(2);
    });

    it("reuses milestones, skips existing issues and closes finished ones", () => {
        const plan = planChanges(issues, {
            labels: ["story"],
            milestones: ["M0: Repo", "Later"],
            issues: [{ number: 12, title: "US-91 · Old title", state: "OPEN" }],
        });
        expect(plan.label).toBe(false);
        expect(plan.milestones).toEqual([]);
        expect(plan.create.map(({ id }) => id)).toEqual(["L-01"]);
        expect(plan.close).toEqual([12]);
    });
});
