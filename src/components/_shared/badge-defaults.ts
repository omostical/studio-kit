"use client";
import * as React from "react";

/**
 * The size a container gives the Badges inside it when they don't set their own. Table sets `small`, so a status in a
 * row stays quiet without every screen remembering the prop.
 */
export const BadgeSizeContext = React.createContext<"small" | "medium" | "large">("medium");
