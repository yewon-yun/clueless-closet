"use client";

import React, { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

// Collects styled-components CSS during SSR so the server HTML ships with
// its styles (prevents flash of unstyled content and hydration mismatches).
export default function StyledComponentsRegistry({
                                                     children,
                                                 }: Readonly<{ children: React.ReactNode }>) {
    const [sheet] = useState(() => new ServerStyleSheet());

    useServerInsertedHTML(() => {
        const styles = sheet.getStyleElement();
        sheet.instance.clearTag();
        return <>{styles}</>;
    });

    if (typeof window !== "undefined") {
        return <>{children}</>;
    }

    return (
        <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>
    );
}