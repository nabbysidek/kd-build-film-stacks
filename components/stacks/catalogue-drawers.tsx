import Link from 'next/link'
import { allCountries, allGenres, countBy, hrefFor, type CatalogueQuery } from '@/lib/catalogue'
import { COUNTRY_CODES, FILMS, GENRE_CODES } from '@/lib/films'
import { cn } from '@/lib/utils'

type DrawerItem = { value: string; code: string; count: number }

function Drawer({
  title,
  items,
  active,
  param,
  query,
  defaultOpen,
}: {
  title: string
  items: DrawerItem[]
  active?: string
  param: 'genre' | 'country'
  query: CatalogueQuery
  defaultOpen?: boolean
}) {
  return (
    <details open={defaultOpen} className="group border-t-2 border-ink">
      <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-mono text-xs tracking-widest uppercase [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span aria-hidden="true" className="text-stamp transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <ul className="flex flex-col pb-4">
        <li>
          <DrawerLink href={hrefFor(query, { [param]: undefined, film: undefined })} active={!active} code="ALL" label="Everything" />
        </li>
        {items.map((item) => (
          <li key={item.value}>
            <DrawerLink
              href={hrefFor(query, { [param]: active === item.value ? undefined : item.value, film: undefined })}
              active={active === item.value}
              code={item.code}
              label={item.value}
              count={item.count}
            />
          </li>
        ))}
      </ul>
    </details>
  )
}

function DrawerLink({
  href,
  active,
  code,
  label,
  count,
}: {
  href: string
  active: boolean
  code: string
  label: string
  count?: number
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'flex items-baseline gap-3 py-1.5 text-sm transition-colors hover:text-stamp',
        active ? 'text-stamp' : 'text-foreground',
      )}
    >
      <span className={cn('w-8 shrink-0 font-mono text-[10px] tracking-wider', active ? 'text-stamp' : 'text-muted-foreground')}>
        {code}
      </span>
      <span className={cn('flex-1', active && 'underline decoration-2 underline-offset-4')}>{label}</span>
      {count !== undefined && <span className="font-mono text-xs text-muted-foreground">{count}</span>}
    </Link>
  )
}

export function CatalogueDrawers({ query }: { query: CatalogueQuery }) {
  const genreCounts = countBy(FILMS, (f) => f.genre)
  const countryCounts = countBy(FILMS, (f) => f.country)

  const genres = allGenres().map((g) => ({ value: g, code: GENRE_CODES[g], count: genreCounts.get(g) ?? 0 }))
  const countries = allCountries().map((c) => ({ value: c, code: COUNTRY_CODES[c], count: countryCounts.get(c) ?? 0 }))

  return (
    <nav aria-label="Catalogue drawers" className="flex flex-col">
      <Drawer title="Genre" param="genre" items={genres} active={query.genre} query={query} defaultOpen />
      <Drawer title="Country" param="country" items={countries} active={query.country} query={query} defaultOpen />
    </nav>
  )
}
