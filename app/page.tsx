import Link from 'next/link'
import { filterFilms, findFilm, hrefFor, parseQuery } from '@/lib/catalogue'
import { CatalogueCard } from '@/components/stacks/catalogue-card'
import { CatalogueDrawers } from '@/components/stacks/catalogue-drawers'
import { IndexLedger } from '@/components/stacks/index-ledger'
import { Intro } from '@/components/stacks/intro'
import { ResultsBar } from '@/components/stacks/results-bar'
import { RevealOnSmallScreens } from '@/components/stacks/reveal-on-small-screens'
import { Shelf } from '@/components/stacks/shelf'
import { ShelfLegend } from '@/components/stacks/shelf-legend'
import { SiteHeader } from '@/components/stacks/site-header'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const query = parseQuery(await searchParams)
  const films = filterFilms(query)
  const selected = findFilm(query.film)

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1440px] flex-col px-5 md:px-8">
      <SiteHeader query={query} />

      <main className="flex flex-1 flex-col">
        <Intro query={query} />

        <div className="grid gap-10 pb-20 lg:grid-cols-[200px_minmax(0,1fr)_340px] lg:gap-8">
          <aside className="order-2 lg:order-1">
            <CatalogueDrawers query={query} />
          </aside>

          <section aria-label="Results" className="order-3 flex min-w-0 flex-col gap-8 lg:order-2">
            <ResultsBar count={films.length} query={query} />
            {query.view === 'shelf' && films.length > 0 && <ShelfLegend />}

            {films.length === 0 ? (
              <div className="flex flex-col items-start gap-3 py-12">
                <p className="text-2xl font-medium text-balance">Nothing on this shelf yet.</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Try a different spelling, or widen the drawers.
                </p>
                <Link href="/" className="font-mono text-xs tracking-widest text-stamp uppercase hover:underline">
                  Clear all filters
                </Link>
              </div>
            ) : query.view === 'index' ? (
              <IndexLedger films={films} query={query} />
            ) : (
              <Shelf films={films} query={query} />
            )}
          </section>

          <aside
            aria-label="Catalogue card"
            className={selected ? 'order-1 lg:order-3' : 'order-4 hidden lg:order-3 lg:block'}
          >
            <RevealOnSmallScreens trigger={selected?.slug}>
              <CatalogueCard film={selected} query={query} />
            </RevealOnSmallScreens>
          </aside>
        </div>
      </main>

      <footer className="flex flex-col gap-2 border-t border-border py-6 font-mono text-[11px] tracking-widest text-muted-foreground uppercase md:flex-row md:justify-between">
        <span>The Film Stacks {'//'} shelved by hand</span>
        <Link href={hrefFor(query, { view: query.view === 'index' ? 'shelf' : 'index' })} className="hover:text-stamp">
          {query.view === 'index' ? 'Back to the shelves' : 'Read the full index'}
        </Link>
      </footer>
    </div>
  )
}
