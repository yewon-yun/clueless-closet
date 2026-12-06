"use client";

import React, { useState } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { ServerStyleSheet, StyleSheetManager } from "styled-components";

/* This is a style registry for styled-components (ServerStyleSheet, StyleSheetManager, useServerInsertedHTML),
and I did it because it lets the styles show up in the server render so the page doesn't flash unstyled */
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