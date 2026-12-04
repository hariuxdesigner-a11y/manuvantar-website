import Link from "next/link";
import { groups, industries, getService, isConnected } from "@/lib/content";

/** Full service × industry table. Every filled cell links to the industry page's section for that service. */
export function CapabilityMatrix() {
  return (
    <>
    <p className="t-label mb-4 flex items-center gap-2 text-muted md:hidden" aria-hidden>
      Swipe to see all industries <span className="text-accent">→</span>
    </p>
    <div className="relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <table className="w-full min-w-[960px] border-collapse text-left text-sm">
        <caption className="sr-only">Which Manuvantar services apply to which industries</caption>
        <thead>
          <tr>
            <td className="w-[18%]" aria-hidden="true" />
            {groups.map((g) => (
              <th key={g.id} scope="colgroup" colSpan={g.services.length} className="border-b border-line pb-2 align-bottom">
                <span className="t-label text-muted">{g.index} / {g.verb}</span>
              </th>
            ))}
          </tr>
          <tr>
            <th scope="col" className="t-label pb-3 pt-3 align-bottom font-normal text-muted">Industry</th>
            {groups.flatMap((g) =>
              g.services.map((s, i) => (
                <th
                  key={s}
                  scope="col"
                  className={`px-2 pb-3 pt-3 align-bottom text-xs font-medium leading-tight ${i === 0 ? "border-l border-line" : ""}`}
                >
                  <Link href={`/services/${s}`} className="ulink inline-flex min-h-6 min-w-6 items-center py-1 hover:text-accent">{getService(s)!.shortName}</Link>
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {industries.map((ind) => (
            <tr key={ind.slug} className="group border-t border-line hover:bg-paper-2">
              <th scope="row" className="py-3 pr-3 font-medium">
                <Link href={`/industries/${ind.slug}`} className="ulink inline-flex min-h-6 min-w-6 items-center py-1 hover:text-accent">{ind.shortName}</Link>
              </th>
              {groups.flatMap((g) =>
                g.services.map((s, i) => {
                  const on = isConnected(s, ind.slug);
                  return (
                    <td key={s} className={`px-2 py-3 text-center ${i === 0 ? "border-l border-line" : ""}`}>
                      {on ? (
                        <Link
                          href={`/industries/${ind.slug}#${s}`}
                          className="mx-auto block size-3 rounded-full bg-accent transition-transform duration-300 hover:scale-150 hover:bg-signal"
                          aria-label={`${getService(s)!.name} for ${ind.name}`}
                        />
                      ) : (
                        <><span className="mx-auto block h-px w-2 bg-line-strong" aria-hidden="true" /><span className="sr-only">Not applicable</span></>
                      )}
                    </td>
                  );
                }),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
