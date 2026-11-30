// SPDX-License-Identifier: AGPL-3.0-or-later

const deprecatedIds = new Map([
    ["GPL-2.0", "GPL-2.0-only"],
    ["GPL-2.0+", "GPL-2.0-or-later"],
    ["GPL-3.0", "GPL-3.0-only"],
    ["GPL-3.0+", "GPL-3.0-or-later"],
    ["LGPL-2.0", "LGPL-2.0-only"],
    ["LGPL-2.0+", "LGPL-2.0-or-later"],
    ["LGPL-2.1", "LGPL-2.1-only"],
    ["LGPL-2.1+", "LGPL-2.1-or-later"],
    ["LGPL-3.0", "LGPL-3.0-only"],
    ["LGPL-3.0+", "LGPL-3.0-or-later"],
    ["AGPL-3.0", "AGPL-3.0-only"],
    ["AGPL-3.0+", "AGPL-3.0-or-later"],
]);

export function isAllowedExpression(expression, allowed) {
    if (typeof expression !== "string" || expression.trim() === "") {
        return false;
    }

    const tokens = expression.match(/\(|\)|[^\s()]+/g) ?? [];
    let position = 0;

    const peek = () => tokens[position];
    const next = () => tokens[position++];

    function parseOr() {
        let result = parseAnd();
        while (peek()?.toUpperCase() === "OR") {
            next();
            const right = parseAnd();
            result = result || right;
        }
        return result;
    }

    function parseAnd() {
        let result = parseTerm();
        while (peek()?.toUpperCase() === "AND") {
            next();
            const right = parseTerm();
            result = result && right;
        }
        return result;
    }

    function parseTerm() {
        const token = next();
        if (token === undefined) {
            throw new SyntaxError("unexpected end");
        }
        if (token === "(") {
            const result = parseOr();
            if (next() !== ")") throw new SyntaxError("missing )");
            return result;
        }
        if (token === ")" || isOperator(token)) {
            throw new SyntaxError(`unexpected ${token}`);
        }
        if (peek()?.toUpperCase() === "WITH") {
            next();
            const exception = next();
            if (exception === undefined || exception === "(" || exception === ")") {
                throw new SyntaxError("missing exception");
            }
        }
        return isAllowedId(token, allowed);
    }

    try {
        const result = parseOr();
        return position === tokens.length && result;
    } catch {
        return false;
    }
}

function isAllowedId(id, allowed) {
    const lower = (value) => value.toLowerCase();
    const deprecated = [...deprecatedIds].find(([old]) => lower(old) === lower(id));
    const normalised = (deprecated ? deprecated[1] : id).replace(/\+$/, "");
    return [...allowed].some((allowedId) => lower(allowedId) === lower(normalised));
}

function isOperator(token) {
    return ["AND", "OR", "WITH"].includes(token.toUpperCase());
}
