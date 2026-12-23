"use client";

import * as React from "react";
import { SegmentedControl, SegmentedControlItem } from "@omostical/studio-kit";
import { Moon, Sun } from "@omostical/studio-kit/icons";
import { THEME_KEY } from "./themeScript";

function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => watch.disconnect();
}

const read = () => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

/** Light and dark, side by side: the page itself is the demo of the kit's two themes. */
export function ThemeSwitch() {
  const theme = React.useSyncExternalStore(subscribe, read, () => "light");

  // Covers arriving from another page of the site, where the head script has already run.
  React.useLayoutEffect(() => {
    try {
      if (localStorage.getItem(THEME_KEY) === "dark") document.documentElement.setAttribute("data-theme", "dark");
    } catch {
      /* private mode: stays light */
    }
  }, []);

  const change = (next: string) => {
    if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode: not remembered */
    }
  };

  return (
    <SegmentedControl size="small" aria-label="Theme" value={theme} onValueChange={change}>
      <SegmentedControlItem value="light" icon={<Sun />} aria-label="Light" />
      <SegmentedControlItem value="dark" icon={<Moon />} aria-label="Dark" />
    </SegmentedControl>
  );
}
