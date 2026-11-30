// SPDX-License-Identifier: AGPL-3.0-or-later

// Add a licence only after checking it is compatible with AGPL-3.0-or-later
export const allowedLicences = new Set([
    "0BSD",
    "Apache-2.0",
    "BlueOak-1.0.0",
    "BSD-2-Clause",
    "BSD-3-Clause",
    "CC0-1.0",
    "ISC",
    "MIT",
    "MIT-0",
    "Unlicense",
    "Zlib",
    "CC-BY-4.0", // caniuse-lite
    // Weak copyleft. MPL-2.0 allows combining with GPL code (its section 3.3),
    // except files marked "Incompatible With Secondary Licenses" (Exhibit B).
    "MPL-2.0",
    // The LGPLs let the code be used under the GPL (LGPL-2.x section 3)
    "LGPL-2.0-only",
    "LGPL-2.0-or-later",
    "LGPL-2.1-only",
    "LGPL-2.1-or-later",
    "LGPL-3.0-only",
    "LGPL-3.0-or-later",
    // Strong copyleft that can be combined with AGPL-3.0 (GPL-3.0 section 13)
    "GPL-2.0-or-later",
    "GPL-3.0-only",
    "GPL-3.0-or-later",
    "AGPL-3.0-only",
    "AGPL-3.0-or-later",
    "OFL-1.1",
]);

export const reviewedPackages = new Map([]);
