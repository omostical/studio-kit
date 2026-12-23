"use client";
import * as React from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

export interface SelectedRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Measures the selected item inside `list` (Tabs, SegmentedControl) for an indicator that slides between items, and
 * keeps the measurement current: selection, resize, items added. Null when nothing is selected or the list is hidden:
 * the item then draws its own selected style. `list` must be the items' offset parent (`relative`).
 */
export function useSelectedRect(list: React.RefObject<HTMLElement | null>, items: string, selected: string) {
  const [rect, setRect] = React.useState<SelectedRect | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const item = el.querySelector<HTMLElement>(items + selected);
      if (!item || item.offsetWidth === 0) return setRect(null);
      const next = { x: item.offsetLeft, y: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight };
      setRect((prev) =>
        prev && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height ? prev : next
      );
    };
    const resize = new ResizeObserver(measure);
    const observeItems = () => {
      resize.disconnect();
      resize.observe(el);
      el.querySelectorAll(items).forEach((item) => resize.observe(item));
    };
    const mutations = new MutationObserver((records) => {
      if (records.some((r) => r.type === "childList")) observeItems();
      measure();
    });
    observeItems();
    mutations.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-state", "aria-checked", "disabled"] });
    measure();
    return () => {
      resize.disconnect();
      mutations.disconnect();
    };
  }, [list, items, selected]);

  return rect;
}
