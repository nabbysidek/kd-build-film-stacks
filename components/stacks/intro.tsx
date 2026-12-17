import { Search } from 'lucide-react'
import type { CatalogueQuery } from '@/lib/catalogue'
import { FILMS } from '@/lib/films'

export function Intro({ query }: { query: CatalogueQuery }) {
  const countries = new Set(FILMS.map((f) => f.country)).size
  const earliest = Math.min(...FILMS.map((f) => f.year))

  return (
    <section aria-labelledby="intro-title" className="grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end">
      <div className="flex flex-col gap-5">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          {FILMS.length} films {'//'} {countries} countries {'//'} since {earliest}
        </p>
        <h1 id="intro-title" className="max-w-3xl text-4xl leading-[1.02] font-medium tracking-tight text-balance md:text-6xl">
          A quiet library of films, shelved by <span className="text-stamp">where they come from</span>.
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
          Open a drawer to narrow by genre or country, then pull a spine to read its card. Nothing here is ranked. It is
          only arranged.
        </p>
      </div>

      <form action="/" method="get" role="search" className="flex flex-col gap-2">
        <label htmlFor="catalogue-search" className="font-mono text-xs tracking-widest uppercase">
          Search the catalogue
        </label>
        <div className="flex items-center gap-2 border-b-2 border-ink pb-2 focus-within:border-stamp">
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <input
            id="catalogue-search"
            name="q"
            type="search"
            defaultValue={query.q}
            maxLength={80}
            placeholder="Title, director, year…"
            className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
          />
          {query.genre && <input type="hidden" name="genre" value={query.genre} />}
          {query.country && <input type="hidden" name="country" value={query.country} />}
          {query.sort !== 'shelf' && <input type="hidden" name="sort" value={query.sort} />}
          {query.view !== 'shelf' && <input type="hidden" name="view" value={query.view} />}
          <button
            type="submit"
            className="shrink-0 rounded-sm bg-stamp px-3 py-1.5 font-mono text-xs tracking-widest text-paper uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stamp"
          >
            Find
          </button>
        </div>
      </form>
    </section>
  )
}
