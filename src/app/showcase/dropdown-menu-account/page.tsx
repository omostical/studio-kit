"use client";

import * as React from "react";
import {
  Avatar,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuProgress,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  ToastProvider,
  Tooltip,
  useToast,
} from "@/components";
import {
  ArrowUpRight,
  BarChart3,
  ChevronsUpDown,
  Eye,
  HelpCircle,
  LogOut,
  Settings,
  Sparkles,
} from "@/icons";
import { Stage } from "../Stage";

const person = { name: "Kemi Balogun", plan: "Free plan" };

/** Scene: the account menu at the foot of an app's sidebar, opening upwards from the account button. */
export default function AccountMenuScene() {
  return (
    <Stage
      title="The account menu"
      description="DropdownMenu: plan, usage, a toggle with a shortcut, an external link and Help."
    >
      <ToastProvider>
        <AccountMenu />
      </ToastProvider>
    </Stage>
  );
}

function AccountMenu() {
  const { show } = useToast();
  const [petShown, setPetShown] = React.useState(false);

  const togglePet = React.useCallback(() => {
    show({
      title: petShown ? "Pet hidden" : "Pet is out",
      description: "Press ⌥Space to toggle it.",
    });
    setPetShown(!petShown);
  }, [petShown, show]);
  const openSettings = React.useCallback(
    () => show({ title: "Settings opened" }),
    [show],
  );

  // The shortcuts the menu shows work from anywhere on the page.
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey && event.code === "Space") {
        event.preventDefault();
        togglePet();
      } else if ((event.metaKey || event.ctrlKey) && event.key === ",") {
        event.preventDefault();
        openSettings();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePet, openSettings]);

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-gap-7">
      {petShown && (
        <Tooltip content="Your pet">
          <span
            tabIndex={0}
            aria-label="Your pet"
            className="flex size-size-16 items-center justify-center rounded-control-full bg-fill-brand-subtle text-brand [&_svg]:size-size-11"
          >
            <Eye aria-hidden />
          </span>
        </Tooltip>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="secondary"
            appearance="ghost"
            prefixIcon={<Avatar size="xsmall" name={person.name} alt="" />}
            suffixIcon={<ChevronsUpDown />}
            aria-label={`Account menu, ${person.name}`}
          >
            {person.name}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start">
          {/* stand-in: Dropdown Menu account header */}
          <DropdownMenuLabel className="flex items-center gap-gap-5 px-gap-5 py-gap-5">
            <Avatar size="medium" name={person.name} alt="" />
            <span className="flex min-w-0 flex-col normal-case">
              <span className="truncate type-label-strong-small text-primary">
                {person.name}
              </span>
              <span className="type-body-small text-secondary">
                {person.plan}
              </span>
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<BarChart3 />}>
              Usage remaining
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuProgress
                label="Messages"
                value={62}
                valueText="31 of 50"
                description="Resets in 3 hours."
              />
              <DropdownMenuProgress
                label="Image generations"
                value={80}
                valueText="8 of 10"
                description="Resets on 1 January."
              />
              <DropdownMenuSeparator />
              <DropdownMenuItem
                icon={<Sparkles />}
                suffix={<ArrowUpRight />}
                aria-label="Compare plans, opens in a new tab"
                onSelect={() =>
                  show({ title: "Plans would open in a new tab" })
                }
              >
                Compare plans
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem
            icon={<Eye />}
            shortcut="⌥Space"
            onSelect={togglePet}
          >
            {petShown ? "Hide pet" : "Show pet"}
          </DropdownMenuItem>
          <DropdownMenuItem
            icon={<Sparkles />}
            suffix={<ArrowUpRight />}
            aria-label="Rejoin Plus, opens in a new tab"
            onSelect={() =>
              show({ title: "Plus plans would open in a new tab" })
            }
          >
            Rejoin Plus
          </DropdownMenuItem>
          <DropdownMenuItem
            icon={<Settings />}
            shortcut="⌘,"
            onSelect={openSettings}
          >
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<HelpCircle />}>
              Help
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem
                suffix={<ArrowUpRight />}
                aria-label="Help centre, opens in a new tab"
                onSelect={() =>
                  show({ title: "The help centre would open in a new tab" })
                }
              >
                Help centre
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() =>
                  show({ title: "What's new: dark mode for everyone" })
                }
              >
                What&apos;s new
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() =>
                  show({ title: "Thanks, we've opened a report form" })
                }
              >
                Report a problem
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem
            icon={<LogOut />}
            onSelect={() =>
              show({ title: `Logged out of ${person.name}'s account` })
            }
          >
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
