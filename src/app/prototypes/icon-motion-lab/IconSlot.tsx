"use client";

import * as React from "react";

interface Item {
  id: number;
  type: React.ElementType;
  node: React.ReactElement;
  /** False for the icon that was there on first render, so nothing plays on page load. */
  entering: boolean;
}

/**
 * Cross-fades when the icon passed in changes (`copied ? <Check /> : <Copy />`). The old icon stays until its fade
 * ends, so toggling quickly turns both around from where they are. In the kit this would sit inside Button and
 * IconButton; here the lab puts it in their icon props.
 */
export function IconSlot({ children }: { children: React.ReactElement }) {
  const type = children.type as React.ElementType;
  const [items, setItems] = React.useState<Item[]>([{ id: 0, type, node: children, entering: false }]);
  const [shown, setShown] = React.useState(children);

  if (shown.type !== type) {
    const nextId = Math.max(...items.map((i) => i.id)) + 1;
    const kept = items.map((i) => (i.type === shown.type ? { ...i, node: shown } : i));
    setShown(children);
    setItems(kept.some((i) => i.type === type) ? kept : [...kept, { id: nextId, type, node: children, entering: true }]);
  }

  return (
    <span className="icon-lab-slot" aria-hidden>
      {items.map((item) => {
        const out = item.type !== type;
        return (
          <span
            key={item.id}
            data-state={out ? "out" : "in"}
            data-entering={item.entering || undefined}
            onTransitionEnd={(e) => {
              if (out && e.target === e.currentTarget && e.propertyName === "opacity") {
                setItems((all) => all.filter((i) => i.id !== item.id));
              }
            }}
          >
            {out ? item.node : children}
          </span>
        );
      })}
    </span>
  );
}
