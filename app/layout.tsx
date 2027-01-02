// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Gateway Plaza",
    description: "Commander (EDH) game logger and stats tracker",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
