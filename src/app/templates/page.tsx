import { WorkIndex, SECTION_INFO } from "@/site/WorkPage";

export const metadata = { title: `${SECTION_INFO.templates.title} — Studio Kit` };

export default function Page() {
  return <WorkIndex section="templates" />;
}
