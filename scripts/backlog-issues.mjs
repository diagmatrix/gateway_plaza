// SPDX-License-Identifier: AGPL-3.0-or-later

import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const repository = "diagmatrix/gateway_plaza";
const docsUrl = `https://github.com/${repository}/blob/main/docs`;
const backlogFile = "docs/BACKLOG.md";
const previewFile = ".cache/backlog-issues.md";
const label = "story";

const storyHeading = /^\*\*(US-\d+) · (.+?)\*\*\s*(.*)$/;
const laterItem = /^- \*\*(L-\d+) · (.+?)\*\*\s*(.*)$/;
const criterion = /^- (?=AC\d+[a-z]?:)/;
const issueLink = / · \[#\d+\]\([^)]*\/issues\/\d+\)/;
const storyId = /^(?:US|L)-\d+$/;

export function parseBacklog(markdown) {
    const stories = [];
    let milestone = null;
    let story = null;

    for (const rawLine of markdown.replace(/\r\n/g, "\n").split("\n")) {
        const line = /^(- )?\*\*(US|L)-/.test(rawLine) ? rawLine.replace(issueLink, "") : rawLine;
        const heading = line.match(/^#{1,3} (.+)$/);
        if (heading) {
            story = null;
            if (/^M\d+ — /.test(heading[1])) milestone = heading[1];
            else if (/^Later\b/.test(heading[1])) milestone = "Later";
            else milestone = null;
            continue;
        }
        if (!milestone) continue;
        if (line === "---") {
            story = null;
            continue;
        }

        const later = line.match(laterItem);
        if (later) {
            const [, id, title, text] = later;
            const [, context = "", description] = text.match(
                /^(?:(\(.*?\)\)|\(.*?\), .*?\)): )?(.*)$/,
            );
            stories.push({ id, title, milestone, context, story: description, criteria: "" });
            continue;
        }

        const start = line.match(storyHeading);
        if (start) {
            const [, id, title, context] = start;
            story = { id, title, milestone, context, story: "", criteria: "" };
            stories.push(story);
        } else if (story) {
            const part = story.criteria !== "" || criterion.test(line) ? "criteria" : "story";
            story[part] += `${line}\n`;
        }
    }

    return stories.map((entry) => ({
        ...entry,
        story: entry.story.trim(),
        criteria: entry.criteria.trim(),
    }));
}

function decisionLink(number, decisions) {
    const file = decisions.get(Number(number));
    if (!file) throw new Error(`Decision #${number} has no file in docs/decisions/`);
    return `[${number}](${docsUrl}/decisions/${file})`;
}

function absoluteUrl(target) {
    if (/^[a-z]+:/i.test(target)) return target;
    return target.startsWith("#") ? `${docsUrl}/BACKLOG.md${target}` : `${docsUrl}/${target}`;
}

// GitHub links a bare `#22` to issue 22, which is never what the backlog means: it's a
// decision or a card's collector number.
export function toIssueMarkdown(text, decisions) {
    const token =
        /(`[^`]*`)|\]\(([^)\s]+)\)|\b(decisions? )(#\d+(?:(?:, and |, | and |–)#\d+)*)|#(?=\d)/g;
    return text.replace(token, (match, code, target, word, numbers) => {
        if (code) return code;
        if (target) return `](${absoluteUrl(target)})`;
        if (word) {
            return (
                word + numbers.replace(/#(\d+)/g, (_, number) => decisionLink(number, decisions))
            );
        }
        return "#<!-- -->";
    });
}

export function renderIssue(entry, { decisions, done = false }) {
    const convert = (text) => toIssueMarkdown(text, decisions);
    const sections = [`### Story\n\n${convert(entry.story)}`];

    if (entry.criteria !== "") {
        const box = done ? "- [x] " : "- [ ] ";
        const criteria = entry.criteria
            .split("\n")
            .map((line) => line.replace(criterion, box))
            .join("\n");
        sections.push(`### Acceptance criteria\n\n${convert(criteria)}`);
    }
    if (/\]\(|#\d/.test(entry.context)) {
        const context = entry.context.replace(/^\((.*?)\)(?= \*\(|$)/, "$1");
        sections.push(`### Spec sections\n\n${convert(context)}`);
    }
    sections.push(
        "### Notes\n\n" +
            `The source of truth for this story is [BACKLOG.md](${docsUrl}/BACKLOG.md). ` +
            "Change it there, not here.\n\n" +
            "Every story also has to meet the " +
            `[Definition of Done](${docsUrl}/BACKLOG.md#definition-of-done-every-story).`,
    );

    return {
        id: entry.id,
        title: `${entry.id} · ${entry.title}`,
        milestone: entry.milestone,
        done,
        body: `${sections.join("\n\n")}\n`,
    };
}

export function parseArguments(args) {
    const options = { create: false, done: new Set() };
    let readingDone = false;
    // PowerShell splits `US-01,US-02` into separate arguments, so accept both forms.
    for (const arg of args.flatMap((value) => value.split(",")).filter(Boolean)) {
        if (arg === "--create") {
            options.create = true;
            readingDone = false;
        } else if (arg === "--done") {
            readingDone = true;
        } else if (readingDone && storyId.test(arg)) {
            options.done.add(arg);
        } else {
            throw new Error(`Unknown argument: ${arg}`);
        }
    }
    return options;
}

export function planChanges(issues, github) {
    const milestoneTitles = new Map();
    for (const { milestone } of issues) {
        const code = milestone.split(" ")[0];
        const existing = github.milestones.find((title) => title.split(/[\s:—-]/)[0] === code);
        milestoneTitles.set(milestone, existing ?? milestone);
    }
    const existingIssue = (issue) =>
        github.issues.find(({ title }) => title.startsWith(`${issue.id} ·`));

    return {
        label: !github.labels.includes(label),
        milestones: [...milestoneTitles.values()].filter(
            (title) => !github.milestones.includes(title),
        ),
        create: issues
            .filter((issue) => !existingIssue(issue))
            .map((issue) => ({ ...issue, milestone: milestoneTitles.get(issue.milestone) })),
        close: issues
            .filter((issue) => issue.done && existingIssue(issue)?.state === "OPEN")
            .map((issue) => existingIssue(issue).number),
    };
}

export function renderPreview(issues) {
    const entries = issues.map(
        ({ title, milestone, done, body }) =>
            `# ${title}\n\n**Milestone:** ${milestone} · **Label:** ${label} · ` +
            `**State:** ${done ? "closed as completed" : "open"}\n\n${body}`,
    );
    return `${entries.join("\n---\n\n")}`;
}

function readDecisions() {
    const files = readdirSync("docs/decisions").filter((name) => /^\d{4}-/.test(name));
    return new Map(files.map((name) => [Number(name.slice(0, 4)), name]));
}

function gh(args, input) {
    const result = spawnSync("gh", args, {
        encoding: "utf8",
        input,
        maxBuffer: 64 * 1024 * 1024,
    });
    if (result.error) throw new Error(`Could not run gh: ${result.error.message}`);
    if (result.status !== 0) {
        throw new Error(`gh ${args.slice(0, 2).join(" ")} failed:\n${result.stderr}`);
    }
    return result.stdout.trim();
}

function readGithub() {
    const lines = (text) => text.split("\n").filter(Boolean);
    const list = (resource) =>
        lines(
            gh([
                "api",
                "--paginate",
                `repos/${repository}/${resource}`,
                "--jq",
                resource.startsWith("labels") ? ".[].name" : ".[].title",
            ]),
        );
    const fields = ["--state", "all", "--limit", "5000", "--json", "number,title,state"];
    return {
        labels: list("labels?per_page=100"),
        milestones: list("milestones?state=all&per_page=100"),
        issues: JSON.parse(gh(["issue", "list", "--repo", repository, ...fields])),
    };
}

async function createIssues(issues) {
    const plan = planChanges(issues, readGithub());
    // GitHub's secondary rate limit allows about 80 content-creating requests a minute.
    const pause = () => sleep(1000);
    const close = (issue) =>
        gh(["issue", "close", String(issue), "--repo", repository, "--reason", "completed"]);

    if (plan.label) {
        gh(["label", "create", label, "--repo", repository, "--description", "A backlog story"]);
    }
    for (const title of plan.milestones) {
        gh(["api", `repos/${repository}/milestones`, "-f", `title=${title}`]);
        console.log(`Created milestone ${title}`);
        await pause();
    }
    for (const { title, milestone, done, body } of plan.create) {
        const options = ["--title", title, "--milestone", milestone, "--label", label];
        const url = gh(
            ["issue", "create", "--repo", repository, ...options, "--body-file", "-"],
            body,
        );
        console.log(`${url} ${title}`);
        await pause();
        if (done) {
            close(url);
            await pause();
        }
    }
    for (const number of plan.close) {
        close(number);
        console.log(`Closed #${number}`);
        await pause();
    }
    console.log(
        `Created ${plan.create.length} issue(s), skipped ${issues.length - plan.create.length}.`,
    );
}

if (import.meta.main) {
    try {
        const options = parseArguments(process.argv.slice(2));
        const stories = parseBacklog(readFileSync(backlogFile, "utf8"));
        const unknown = [...options.done].filter((id) => !stories.some((entry) => entry.id === id));
        if (unknown.length > 0) throw new Error(`Not in the backlog: ${unknown.join(", ")}`);

        const decisions = readDecisions();
        const issues = stories.map((entry) =>
            renderIssue(entry, { decisions, done: options.done.has(entry.id) }),
        );

        if (options.create) {
            await createIssues(issues);
        } else {
            mkdirSync(path.dirname(previewFile), { recursive: true });
            writeFileSync(previewFile, renderPreview(issues));
            for (const [milestone, group] of Map.groupBy(issues, (issue) => issue.milestone)) {
                console.log(`${milestone}: ${group.length}`);
            }
            console.log(
                `\nPreview of ${issues.length} issues (${options.done.size} closed) written to ` +
                    `${previewFile}. Nothing was created on GitHub.`,
            );
        }
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}
