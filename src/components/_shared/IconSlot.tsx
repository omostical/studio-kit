"use client";

import * as React from "react";

interface SlotIcon {
  id: number;
  node: React.ReactElement;
  /** False for the icon that was there on first render, so nothing plays on page load. */
  entering: boolean;
}

/** Two elements are the same icon when React would keep one in place of the other. */
const sameIcon = (a: React.ReactElement, b: React.ReactElement) => a.type === b.type && a.key === b.key;

export interface IconSlotProps {
  children: React.ReactNode;
  /** The control is working: a refresh icon keeps turning, and finishes its turn when this goes back to false. */
  working?: boolean;
}

/**
 * The icon inside Button and IconButton. When the icon passed in changes (`copied ? <Check /> : <Copy />`) the old one
 * fades out while the new one fades in (src/styles/icon-motion.css). The old icon stays until its fade ends, so
 * toggling quickly turns both around from where they are. Anything that isn't one element is shown as it is.
 */
export function IconSlot({ children, working = false }: IconSlotProps) {
  if (!React.isValidElement(children)) return children;
  return <Swap icon={children} working={working} />;
}

function Swap({ icon, working }: { icon: React.ReactElement; working: boolean }) {
  const [shown, setShown] = React.useState(icon);
  const [icons, setIcons] = React.useState<SlotIcon[]>([{ id: 0, node: icon, entering: false }]);
  const [turning, setTurning] = React.useState(working);

  if (working && !turning) setTurning(true);
  if (!sameIcon(shown, icon)) {
    setShown(icon);
    if (!icons.some((i) => sameIcon(i.node, icon))) {
      setIcons([...icons, { id: Math.max(...icons.map((i) => i.id)) + 1, node: icon, entering: true }]);
    }
  }

  return (
    <span
      className="icon-slot"
      data-working={turning || undefined}
      // Stops at the end of a turn, so the arrow never jumps back.
      onAnimationIteration={() => !working && setTurning(false)}
    >
      {icons.map(({ id, node, entering }) => {
        const out = !sameIcon(node, icon);
        return (
          <span
            key={id}
            data-state={out ? "out" : "in"}
            data-entering={entering || undefined}
            aria-hidden={out || undefined}
            onTransitionEnd={(e) => {
              if (out && e.target === e.currentTarget && e.propertyName === "opacity") {
                setIcons((all) => all.filter((i) => i.id !== id));
              }
            }}
          >
            {out ? node : icon}
          </span>
        );
      })}
    </span>
  );
}
