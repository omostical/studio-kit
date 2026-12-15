/** The classic all-in-one components page, kept while components move to their own pages. */
export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-3xl">{children}</div>;
}
