"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Mail, MoreHorizontal, Plus, Sparkle, Trash2 } from "@/icons";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  Pagination,
  Search,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
  useToast,
} from "@/components";
import { BASE, COMPLIANCE_STATUS, gbp, HOUSES, type House, letCount, monthlyRent } from "../data";
import { Page } from "../shell";

type SortKey = "address" | "occupancy" | "rent";
type Dir = "ascending" | "descending";

const FILTERS = [
  { id: "vacant", label: "Has vacancies", test: (h: House) => letCount(h) < h.rooms.length },
  { id: "arrears", label: "In arrears", test: (h: House) => h.arrears > 0 },
  { id: "compliance", label: "Compliance due", test: (h: House) => h.compliance !== "Compliant" },
  { id: "joint", label: "Joint contract", test: (h: House) => h.contract === "Joint" },
];

export default function HousesPage() {
  const router = useRouter();
  const { show } = useToast();
  const [query, setQuery] = React.useState("");
  const [filters, setFilters] = React.useState<string[]>([]);
  const [sort, setSort] = React.useState<{ key: SortKey; dir: Dir }>({ key: "address", dir: "ascending" });
  const [selected, setSelected] = React.useState<string[]>([]);
  const [page, setPage] = React.useState(1);
  const [perPage, setPerPage] = React.useState(5);

  const q = query.trim().toLowerCase();
  const filtered = HOUSES.filter(
    (h) =>
      (q === "" || h.address.toLowerCase().includes(q) || h.area.toLowerCase().includes(q) || h.rooms.some((r) => r.tenant?.toLowerCase().includes(q))) &&
      filters.every((id) => FILTERS.find((f) => f.id === id)!.test(h))
  );
  const value = (h: House) => (sort.key === "address" ? h.address : sort.key === "rent" ? monthlyRent(h) : letCount(h) / h.rooms.length);
  const sorted = [...filtered].sort((a, b) => {
    const [x, y] = [value(a), value(b)];
    const c = typeof x === "string" ? x.localeCompare(y as string) : (x as number) - (y as number);
    return sort.dir === "ascending" ? c : -c;
  });
  const pageCount = Math.max(1, Math.ceil(sorted.length / perPage));
  const current = Math.min(page, pageCount);
  const rows = sorted.slice((current - 1) * perPage, current * perPage);

  const allOnPage = rows.length > 0 && rows.every((h) => selected.includes(h.id));
  const someOnPage = rows.some((h) => selected.includes(h.id));

  const sortBy = (key: SortKey) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === "ascending" ? "descending" : "ascending" }));
    setPage(1);
  };
  const sortOf = (key: SortKey) => (sort.key === key ? sort.dir : "none");
  const toggle = (id: string, on: boolean) => setSelected((all) => (on ? [...all, id] : all.filter((x) => x !== id)));
  const toggleFilter = (id: string, on: boolean) => {
    setFilters((all) => (on ? [...all, id] : all.filter((x) => x !== id)));
    setPage(1);
  };
  const clear = () => {
    setQuery("");
    setFilters([]);
    setPage(1);
  };

  const askAgent = (houses: House[]) => {
    show({
      status: "info",
      title: houses.length === 1 ? `The agent is checking ${houses[0].address}` : `The agent is checking ${houses.length} houses`,
      description: "Certificates, licences and contracts. Anything to fix lands in your inbox.",
    });
  };

  return (
    <Page
      title="Houses and rooms"
      description={`${HOUSES.length} HMOs, ${HOUSES.reduce((s, h) => s + h.rooms.length, 0)} rooms. Open a house for its rooms, tenants, certificates and documents.`}
      actions={
        <Button prefixIcon={<Plus />} onClick={() => show({ status: "info", title: "Adding a house would start here" })}>
          Add house
        </Button>
      }
    >
      <section aria-labelledby="houses-list" className="flex min-w-0 flex-col gap-gap-9">
        <h2 id="houses-list" className="sr-only">
          All houses
        </h2>
        <div className="flex flex-col gap-gap-7">
          <Search
            size="small"
            label="Search houses"
            placeholder="Search by address, area or tenant"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            onClear={() => setQuery("")}
          />
          <div role="group" aria-label="Filter houses" className="flex flex-wrap gap-gap-3">
            {FILTERS.map((f) => (
              <Chip key={f.id} size="small" appearance="border" pressed={filters.includes(f.id)} onPressedChange={(on) => toggleFilter(f.id, on)}>
                {f.label}
              </Chip>
            ))}
          </div>
          <div className="flex min-h-size-14 flex-wrap items-center justify-between gap-gap-5">
            <Typography variant="body-small" tone="subtle" aria-live="polite">
              {selected.length > 0 ? `${selected.length} selected` : `${filtered.length} of ${HOUSES.length} houses`}
            </Typography>
            {selected.length > 0 && (
              <div className="flex flex-wrap gap-gap-5">
                <Button size="small" variant="secondary" appearance="border" onClick={() => setSelected([])}>
                  Clear selection
                </Button>
                <Button
                  size="small"
                  variant="secondary"
                  appearance="border"
                  prefixIcon={<Sparkle />}
                  onClick={() => {
                    askAgent(HOUSES.filter((h) => selected.includes(h.id)));
                    setSelected([]);
                  }}
                >
                  Ask the agent to check
                </Button>
              </div>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-start gap-gap-7">
              <Typography variant="body-medium">No houses match. Try another address or remove a filter.</Typography>
              <Button variant="secondary" appearance="border" size="small" onClick={clear}>
                Clear search and filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="min-w-0">
            <Table className="table-fixed" size="medium">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-size-17">
                    <Checkbox
                      aria-label="Select all houses on this page"
                      checked={allOnPage ? true : someOnPage ? "indeterminate" : false}
                      onCheckedChange={(c) =>
                        setSelected((all) =>
                          c === true ? [...new Set([...all, ...rows.map((h) => h.id)])] : all.filter((id) => !rows.some((h) => h.id === id))
                        )
                      }
                    />
                  </TableHead>
                  <TableHead sort={sortOf("address")} onSort={() => sortBy("address")}>
                    House
                  </TableHead>
                  <TableHead className="hidden w-size-25 lg:table-cell" numeric sort={sortOf("occupancy")} onSort={() => sortBy("occupancy")}>
                    Rooms let
                  </TableHead>
                  <TableHead className="hidden w-size-26 lg:table-cell" numeric sort={sortOf("rent")} onSort={() => sortBy("rent")}>
                    Rent a month
                  </TableHead>
                  <TableHead className="hidden w-size-26 sm:table-cell">Compliance</TableHead>
                  <TableHead className="w-size-19">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((h) => (
                  <TableRow key={h.id} selected={selected.includes(h.id)}>
                    <TableCell>
                      <Checkbox aria-label={`Select ${h.address}`} checked={selected.includes(h.id)} onCheckedChange={(c) => toggle(h.id, c === true)} />
                    </TableCell>
                    <TableCell
                      description={
                        <span className="block truncate">
                          {h.area} · {h.contract}
                          <span className="lg:hidden">
                            {" "}
                            · {letCount(h)}/{h.rooms.length} let
                          </span>
                        </span>
                      }
                    >
                      <LinkButton variant="secondary" asChild className="-ml-gap-5 max-w-full">
                        <Link href={`${BASE}/houses/${h.id}`}>
                          <span className="truncate">{h.address}</span>
                        </Link>
                      </LinkButton>
                    </TableCell>
                    <TableCell numeric className="hidden lg:table-cell">
                      {letCount(h)} of {h.rooms.length}
                    </TableCell>
                    <TableCell numeric className="hidden lg:table-cell">
                      {gbp(monthlyRent(h))}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge status={COMPLIANCE_STATUS[h.compliance]}>{h.compliance}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <IconButton size="small" icon={<MoreHorizontal />} aria-label={`More for ${h.address}`} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem icon={<Eye />} onSelect={() => router.push(`${BASE}/houses/${h.id}`)}>
                            Open house
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            icon={<Mail />}
                            description={`${h.rooms.filter((r) => r.tenant).length} tenants`}
                            onSelect={() => show({ status: "info", title: `A message to everyone at ${h.address} would open here` })}
                          >
                            Message tenants
                          </DropdownMenuItem>
                          <DropdownMenuItem icon={<Sparkle />} onSelect={() => askAgent([h])}>
                            Ask the agent to check
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            icon={<Trash2 />}
                            variant="danger"
                            onSelect={() => show({ status: "error", title: `${h.address} can't be removed while it has tenants` })}
                          >
                            Remove house
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
        {filtered.length > 0 && (
          <Pagination
            type="less-numbers"
            page={current}
            pageCount={pageCount}
            onPageChange={setPage}
            rowsPerPage={perPage}
            rowsPerPageOptions={[5, 10, 25]}
            onRowsPerPageChange={(n) => {
              setPerPage(n);
              setPage(1);
            }}
            navLabel="Pages of houses"
          />
        )}
      </section>
    </Page>
  );
}
