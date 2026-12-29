# Sales CRM series

Small components for AI sales tools: finding leads, ranking them, reaching out and closing. **Components come first.**
Blocks are put together later from components that already exist, and screens from blocks. On the site, blocks are
**Patterns** (two or three components) and screens are **Templates** (a complete AI sales dashboard, for example).

## What every component needs

1. **One interaction**, clear in a recording of about 10 seconds. A second interaction is a second component.
2. **One detail only someone who knows sales would add.** The table names it.
3. **Small:** about the size of a table cell, a row or one small card.
4. **Real logic underneath:** made-up people and companies, but numbers and states that add up.
5. The kit's components and tokens, light and dark, 375px, keyboard and reduced motion.
6. **Icon motion explored in the plan:** what each icon does on press, on a result and while working, or why it stays still
   (`.agents/rules/motion.md`).

Each one starts as a scene (`/showcase`), composed from existing kit components. It joins `src/components` only when a
block needs it, following `.agents/rules/components.md`. Missing parts go in `GAPS.md`. The icon set is full (100 of
100), so use the icons already there.

## The first twelve

| # | Component | The interaction | The sales detail | Stage |
|---|---|---|---|---|
| 1 | Email status | Checking settles into a result | "Catch-all" is its own state: the domain accepts everything, so the address is unproven | Find |
| 2 | Source lookup | Tries sources one by one and stops at the first match | An address that bounces is still charged | Find |
| 3 | Enriched field | Hover or focus shows where the value came from | Shows its age; a value typed by a rep is never overwritten | Find |
| 4 | Fit score | The number opens into its reasons | Reasons that lower the score are shown too | Rank |
| 5 | Buying signal | Signals reorder as they age | Last week's job change outranks last quarter's funding | Rank |
| 6 | Buying committee | Assign a role to each contact | The empty seat is the point: no economic buyer yet | Rank |
| 7 | Sequence wait | Change the delay and the send date moves | Counts working days in the contact's timezone | Reach |
| 8 | Reply label | A reply is read and labelled | Out of office pauses until the return date; it isn't a "no" | Reach |
| 9 | Merge field | Switch contact and the sentence fills in | A missing value shows its fallback before sending, not after | Reach |
| 10 | Stage picker | Move a deal to the next stage | Asks for the one field that stage requires | Close |
| 11 | Close date | Push the date back | Counts the pushes: "Moved 3 times" | Close |
| 12 | Deal age | Fills as days pass in a stage | Compared with how long won deals usually spend there | Close |

## Blocks, once their components exist

| Block | Built from | Status |
|---|---|---|
| Enrichment waterfall | 1, 2, 3 | Published under Patterns; 1 and 2 can be lifted out of it |
| Account brief | 4, 5, 6 | Later |
| Sequence builder | 7, 8, 9 | Later |
| Deal pipeline | 10, 11, 12 | Later |

The four blocks then make one CRM screen. Blocks live in `src/app/prototypes/crm/<slug>`, use `ComponentFrame`, and have
`series: "sales-crm"` in the catalog. They stay in the private lab (`/lab`) until approved.
