"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { CloudUpload, Download, Mail } from "@/icons";
import {
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  IconButton,
  ProgressBar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Thumbnail,
  Tooltip,
  Typography,
  useToast,
} from "@/components";
import { BASE, type Certificate, COMPLIANCE_STATUS, gbp, houseById, letCount, monthlyRent, ROOM_STATUS } from "../../data";
import { Page } from "../../shell";

const TABS = ["rooms", "tenants", "compliance", "documents"] as const;
type Tab = (typeof TABS)[number];
const RENT_STATUS = { Paid: "positive", Due: "info", Overdue: "negative" } as const;

export function HouseDetail({ id }: { id: string }) {
  const house = houseById(id)!;
  const { show } = useToast();
  const params = useSearchParams();
  const fromUrl = params.get("tab");
  const [tab, setTab] = React.useState<Tab>(TABS.includes(fromUrl as Tab) ? (fromUrl as Tab) : "rooms");
  // The licence banner links here with ?tab=compliance, also when this page is already open.
  React.useEffect(() => {
    if (TABS.includes(fromUrl as Tab)) setTab(fromUrl as Tab);
  }, [fromUrl]);

  const tenants = house.rooms.filter((r) => r.tenant);
  const expired = house.certificates.filter((c) => c.daysLeft < 0);

  return (
    <Page
      title={house.address}
      crumbs={[{ label: "Houses and rooms", href: `${BASE}/houses` }]}
      description={`${house.area} · licensed for ${house.licensedFor} people · ${house.contract === "Joint" ? "one joint contract" : "a contract per room"} · ${letCount(house)} of ${house.rooms.length} rooms let, ${gbp(monthlyRent(house))} a month`}
      actions={
        <>
          <AvatarGroup size="small" max={4} aria-label={`${tenants.length} tenants`} moreLabel={`Show all ${tenants.length} tenants`} onMoreClick={() => setTab("tenants")}>
            {tenants.map((r) => (
              <Avatar key={r.tenant} name={r.tenant} />
            ))}
          </AvatarGroup>
          <Button variant="secondary" appearance="border" prefixIcon={<Mail />} onClick={() => show({ status: "info", title: `A message to ${tenants.length} tenants would open here` })}>
            Message tenants
          </Button>
        </>
      }
    >
      <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} size="small" className="min-w-0">
        <TabsList divider={false} aria-label="House sections">
          <TabsTrigger value="rooms">Rooms</TabsTrigger>
          <TabsTrigger value="tenants">Tenants</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="rooms" className="min-w-0">
          <Card className="min-w-0">
            <CardHeader>
              <div>
                <CardTitle>Rooms</CardTitle>
                <CardDescription>Rent is per room, bills included.</CardDescription>
              </div>
            </CardHeader>
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Room</TableHead>
                  <TableHead className="hidden sm:table-cell">Tenant</TableHead>
                  <TableHead numeric className="w-size-22">
                    Rent
                  </TableHead>
                  <TableHead className="w-size-26">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {house.rooms.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell
                      description={
                        <span className="block truncate">
                          {r.size}
                          <span className="sm:hidden"> · {r.tenant ?? "No tenant"}</span>
                        </span>
                      }
                    >
                      {r.name}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{r.tenant ?? <Typography variant="body-medium" tone="subtle">No tenant</Typography>}</TableCell>
                    <TableCell numeric>{gbp(r.rent)}</TableCell>
                    <TableCell>
                      <Badge status={ROOM_STATUS[r.status]}>{r.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="tenants" className="min-w-0">
          <Card className="min-w-0">
            <CardHeader>
              <div>
                <CardTitle>Tenants</CardTitle>
                <CardDescription>
                  {house.contract === "Joint" ? "All tenants share one contract and are jointly liable for the rent." : "Each tenant has their own contract for their room."}
                </CardDescription>
              </div>
            </CardHeader>
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Tenant</TableHead>
                  <TableHead className="hidden w-size-27 sm:table-cell">Contract ends</TableHead>
                  <TableHead className="w-size-25">Rent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenants.map((r) => (
                  <TableRow key={r.tenant}>
                    <TableCell description={<span className="block truncate">{r.name}<span className="sm:hidden"> · until {r.contractEnds}</span></span>}>
                      {/* stand-in: Entity */}
                      <span className="flex min-w-0 items-center gap-gap-5">
                        <Avatar size="small" name={r.tenant} alt="" />
                        <span className="truncate">{r.tenant}</span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{r.contractEnds}</TableCell>
                    <TableCell>
                      <Badge status={RENT_STATUS[r.rentStatus ?? "Paid"]}>{r.rentStatus}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="flex flex-col gap-gap-9">
          {expired.length > 0 && (
            <Alert
              status="error"
              position="vertical"
              titleAs="h2"
              title={`${expired.map((c) => c.name).join(", ")} has expired`}
              description="You can't legally let gas appliances without a valid certificate. The agent has booked an engineer; approve the booking in your inbox."
            />
          )}
          <div className="grid gap-gap-9 sm:grid-cols-2 sm:gap-gap-12">
            {house.certificates.map((c) => (
              <CertificateCard key={c.name} cert={c} onRenew={() => show({ status: "positive", title: `The agent will start the ${c.name.toLowerCase()} renewal` })} />
            ))}
          </div>
          <Typography variant="body-small" tone="subtle">
            Overall: <Badge status={COMPLIANCE_STATUS[house.compliance]} size="small">{house.compliance}</Badge>
          </Typography>
        </TabsContent>

        <TabsContent value="documents" className="min-w-0">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Documents</CardTitle>
                <CardDescription>Licences, certificates and inventories. The agent files new ones here.</CardDescription>
              </div>
              <Button size="small" variant="secondary" appearance="border" prefixIcon={<CloudUpload />} onClick={() => show({ status: "info", title: "File picker would open here" })}>
                Upload
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="m-0 flex list-none flex-col gap-gap-7 p-gap-0">
                {house.docs.map((d) => (
                  <li key={d.name} className="flex items-center gap-gap-7">
                    {/* stand-in: Entity */}
                    <Thumbnail type={d.type} size="large" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Typography variant="label-strong-small" tone="strong" className="truncate">
                        {d.name}
                      </Typography>
                      <Typography variant="caption-medium" tone="subtle">
                        {d.size} · added {d.added}
                      </Typography>
                    </div>
                    <Tooltip content="Download">
                      <IconButton size="small" icon={<Download />} aria-label={`Download ${d.name}`} />
                    </Tooltip>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Page>
  );
}

function CertificateCard({ cert, onRenew }: { cert: Certificate; onRenew: () => void }) {
  const left = Math.max(0, Math.round((cert.daysLeft / cert.term) * 100));
  const soon = cert.daysLeft <= 60;
  return (
    <Card>
      <CardContent className="flex flex-col gap-gap-7">
        {/* ProgressBar has no warning status, so "expiring soon" and "expired" both read as danger. */}
        <ProgressBar
          label={cert.name}
          value={left}
          valueText={cert.daysLeft < 0 ? `Expired ${-cert.daysLeft} days ago` : `${cert.daysLeft} days left`}
          description={`Expires ${cert.expires} · ${cert.issuer}`}
          status={soon ? "danger" : undefined}
        />
        {soon && (
          <div>
            <Button size="small" variant="secondary" appearance="border" onClick={onRenew}>
              {cert.daysLeft < 0 ? "Book now" : "Start renewal"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
