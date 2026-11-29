/**
 * Page transition: a short CSS fade-and-lift on every route change.
 * Pure CSS so content is never hidden if JavaScript is slow or unavailable;
 * disabled under prefers-reduced-motion (see globals.css).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
