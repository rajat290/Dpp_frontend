/* Re-mounted on each navigation, giving every page a short fade-in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
