import Link from 'next/link'
import { callNumber, hrefFor, type CatalogueQuery } from '@/lib/catalogue'
import type { Film } from '@/lib/films'
import { cn } from '@/lib/utils'

export function IndexLedger({ films, query }: { films: Film[]; query: CatalogueQuery }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">Films matching the current filters</caption>
        <thead>
          <tr className="border-b-2 border-ink font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            <th scope="col" className="py-2 pr-4 font-normal">Call no.</th>
            <th scope="col" className="py-2 pr-4 font-normal">Title</th>
            <th scope="col" className="py-2 pr-4 font-normal">Director</th>
            <th scope="col" className="py-2 pr-4 font-normal">Country</th>
            <th scope="col" className="py-2 text-right font-normal">Min</th>
          </tr>
        </thead>
        <tbody>
          {films.map((film) => {
            const selected = query.film === film.slug
            return (
              <tr key={film.slug} className={cn('border-b border-border', selected && 'bg-accent')}>
                <td className="py-3 pr-4 font-mono text-xs whitespace-nowrap text-stamp">{callNumber(film)}</td>
                <td className="py-3 pr-4">
                  <Link
                    href={hrefFor(query, { film: film.slug })}
                    scroll={false}
                    aria-current={selected ? 'true' : undefined}
                    className="font-medium hover:text-stamp hover:underline hover:underline-offset-4"
                  >
                    {film.title}
                  </Link>
                </td>
                <td className="py-3 pr-4 text-muted-foreground">{film.director}</td>
                <td className="py-3 pr-4 text-muted-foreground">{film.country}</td>
                <td className="py-3 text-right font-mono text-xs text-muted-foreground">{film.runtime}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
