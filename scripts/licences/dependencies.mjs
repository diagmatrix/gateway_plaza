// SPDX-License-Identifier: AGPL-3.0-or-later

import { spawnSync } from "node:child_process";

export function listDependencies({ prod = false } = {}) {
    const args = ["licenses", "list", "--json", "--long", ...(prod ? ["--prod"] : [])];
    const output = runPnpm(args);
    return flattenPnpmLicences(JSON.parse(output));
}

export function flattenPnpmLicences(grouped) {
    const dependencies = [];
    for (const [groupLicence, packages] of Object.entries(grouped)) {
        for (const pkg of packages) {
            pkg.versions.forEach((version, index) => {
                dependencies.push({
                    name: pkg.name,
                    version,
                    licence: pkg.license ?? groupLicence,
                    path: pkg.paths[index] ?? pkg.paths[0],
                    homepage: pkg.homepage,
                });
            });
        }
    }
    return dependencies.sort((a, b) => compare(a.name, b.name) || compare(a.version, b.version));
}

// Not localeCompare so the output doesn't depend on the machine's locale.
function compare(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
}

const maxBuffer = 64 * 1024 * 1024;

function runPnpm(args) {
    const execPath = /pnpm/i.test(process.env.npm_execpath ?? "")
        ? process.env.npm_execpath
        : undefined;
    const options = { encoding: "utf8", maxBuffer };
    let result;
    if (execPath && /\.[cm]?js$/.test(execPath)) {
        result = spawnSync(process.execPath, [execPath, ...args], options);
    } else if (execPath) {
        result = spawnSync(execPath, args, options);
    } else if (process.platform === "win32") {
        result = spawnSync(`pnpm ${args.join(" ")}`, { ...options, shell: true });
    } else {
        result = spawnSync("pnpm", args, options);
    }
    if (result.status !== 0) {
        throw new Error(`pnpm ${args.join(" ")} failed:\n${result.stderr || result.error}`);
    }
    return result.stdout;
}
