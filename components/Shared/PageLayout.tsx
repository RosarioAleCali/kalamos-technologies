export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <div className="max-w-4xl mx-auto px-4 pt-28 pb-12">{children}</div>;
}
