import Link from 'next/link'
import { X } from 'lucide-react'
import { hrefFor, type CatalogueQuery, type SortKey } from '@/lib/catalogue'
import { cn } from '@/lib/utils'

const SORT_LABELS: Record<SortKey, string> = { shelf: 'Country', year: 'Decade', title: 'Title' }

export function ResultsBar({ count, query }: { count: number; query: CatalogueQuery }) {
  const active = [
    query.q && { label: `“${query.q}”`, href: hrefFor(query, { q: undefined }) },
    query.genre && { label: query.genre, href: hrefFor(query, { genre: undefined }) },
    query.country && { label: query.country, href: hrefFor(query, { country: undefined }) },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <div className="flex flex-col gap-4 border-t-2 border-ink pt-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-mono text-xs tracking-widest uppercase" aria-live="polite">
          {count} {count === 1 ? 'film' : 'films'} on the shelves
        </p>
        {active.map((filter) => (
          <Link
            key={filter.label}
            href={filter.href}
            scroll={false}
            className="flex items-center gap-1 rounded-sm bg-accent px-2 py-1 text-xs text-stamp hover:bg-stamp hover:text-paper"
          >
            {filter.label}
            <X aria-hidden="true" className="size-3" />
            <span className="sr-only">Remove filter</span>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
        <span className="text-muted-foreground">Shelve by</span>
        <ul className="flex items-center gap-3">
          {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
            <li key={key}>
              <Link
                href={hrefFor(query, { sort: key })}
                scroll={false}
                aria-current={query.sort === key ? 'true' : undefined}
                className={cn(
                  'hover:text-stamp',
                  query.sort === key ? 'text-stamp underline decoration-2 underline-offset-4' : 'text-foreground',
                )}
              >
                {SORT_LABELS[key]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
