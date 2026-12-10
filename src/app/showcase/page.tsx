import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle, CardContent, Tag, Typography } from "@omostical/studio-kit";
import { scenes } from "./catalog";

export const metadata = { title: "Showcase — Studio Kit" };

/** /showcase — every scene in `catalog.ts`: one component on an empty stage, ready to record. */
export default function ShowcaseIndex() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col gap-gap-14 px-gap-9 py-gap-14 sm:px-gap-12 sm:py-gap-16">
        <header>
          <Typography as="h1" variant="title-small">
            Showcase
          </Typography>
          <Typography variant="body-large" tone="subtle" className="mt-gap-5">
            One component at a time, in a real product moment, on an empty stage. Switch light and dark or a 375px frame,
            then hide the controls (press H) and record.
          </Typography>
        </header>
        <ul className="m-0 grid list-none gap-gap-9 p-0 sm:grid-cols-2 lg:gap-gap-12">
          {scenes.map((scene) => (
            <li key={scene.path} className="flex">
              <Card className="w-full">
                <CardHeader>
                  <div className="min-w-0">
                    <CardTitle>
                      <Link
                        href={`/showcase/${scene.path}`}
                        className="rounded-control-sm text-primary underline-offset-4 hover:underline focus-visible:shadow-focus-base focus-visible:outline-none"
                      >
                        {scene.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>{scene.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto flex flex-wrap items-center gap-gap-3">
                  {scene.components.map((name) => (
                    <Tag key={name} color="brand" emphasis="border" size="small">
                      {name}
                    </Tag>
                  ))}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
