"use client";

import {
  Badge,
  Card,
  CardContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  Tooltip,
  Typography,
} from "@omostical/studio-kit";
import { Copy, Download, Mail, MoreHorizontal, Pencil, Trash2 } from "@omostical/studio-kit/icons";
import { Stage } from "../Stage";

/** Scene: a payroll run's More menu, opened from an IconButton with a Tooltip; destructive action last. */
export default function DropdownMenuScene() {
  return (
    <Stage title="Actions on a payroll run" description="DropdownMenu: grouped actions with icons, descriptions and shortcuts.">
      <Card className="w-full max-w-md">
        <CardContent className="flex items-center justify-between gap-gap-9">
          <div className="min-w-0">
            <Typography as="p" variant="label-strong-medium" tone="strong">
              December payroll
            </Typography>
            <Typography as="p" variant="caption-medium" tone="subtle">
              42 people · £186,240.00 · pays 28 Dec
            </Typography>
          </div>
          <div className="flex shrink-0 items-center gap-gap-5">
            <Badge status="notice">Draft</Badge>
            <DropdownMenu>
              <Tooltip content="More actions">
                <DropdownMenuTrigger asChild>
                  <IconButton icon={<MoreHorizontal />} aria-label="More actions for December payroll" />
                </DropdownMenuTrigger>
              </Tooltip>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Run</DropdownMenuLabel>
                <DropdownMenuItem icon={<Pencil />} description="Change amounts before approval" shortcut="E">
                  Edit run
                </DropdownMenuItem>
                <DropdownMenuItem icon={<Copy />} description="Start January from these amounts">
                  Duplicate
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Share</DropdownMenuLabel>
                <DropdownMenuItem icon={<Download />} shortcut="⌘D">
                  Download summary
                </DropdownMenuItem>
                <DropdownMenuItem icon={<Mail />}>Email to finance</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="danger" icon={<Trash2 />}>
                  Delete draft
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
    </Stage>
  );
}
