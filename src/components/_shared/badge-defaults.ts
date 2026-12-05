"use client";
import * as React from "react";

/**
 * Defaults a container gives the Badges inside it. Table sets small + square, so statuses in rows read as quiet
 * 20px chips (12px medium text, 6px corners) without every screen remembering the props. A Badge's own props win.
 */
export interface BadgeDefaults {
  size?: "small" | "medium" | "large";
  shape?: "round" | "square";
}
export const BadgeDefaultsContext = React.createContext<BadgeDefaults>({});
