import { WorkIndex, SECTION_INFO } from "@/site/WorkPage";

export const metadata = { title: `${SECTION_INFO.lab.title} — Canter`, robots: { index: false, follow: false } };

export default function Page() {
  return <WorkIndex section="lab" />;
}
