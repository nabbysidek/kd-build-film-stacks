import { decadeOf, hrefFor, type CatalogueQuery } from '@/lib/catalogue'
import { COUNTRY_CODES, type Film } from '@/lib/films'
import { Spine } from './spine'

type ShelfGroup = { key: string; code: string; label: string; films: Film[] }

function groupFilms(films: Film[], sort: CatalogueQuery['sort']): ShelfGroup[] {
  const groups = new Map<string, ShelfGroup>()
  for (const film of films) {
    let key: string
    let code: string
    let label: string
    if (sort === 'year') {
      const decade = decadeOf(film.year)
      key = String(decade)
      code = `${decade}s`
      label = `Films from the ${decade}s`
    } else if (sort === 'title') {
      const letter = film.title.replace(/^(The|A|An|La|Le|Les|Das|El|Det)\s+/i, '').charAt(0).toUpperCase()
      key = /[A-Z]/.test(letter) ? letter : '#'
      code = key
      label = key === '#' ? 'Numbers and symbols' : `Titles under ${key}`
    } else {
      key = film.country
      code = COUNTRY_CODES[film.country]
      label = film.country
    }
    const group = groups.get(key) ?? { key, code, label, films: [] }
    group.films.push(film)
    groups.set(key, group)
  }
  return [...groups.values()]
}

export function Shelf({ films, query }: { films: Film[]; query: CatalogueQuery }) {
  const groups = groupFilms(films, query.sort)
  let index = 0

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-10">
      {groups.map((group) => (
        <section
          key={group.key}
          aria-labelledby={`shelf-${group.key}`}
          className="flex min-w-48 max-w-full grow basis-auto flex-col gap-3"
        >
          <header className="flex items-baseline justify-between gap-4 font-mono text-xs tracking-widest uppercase">
            <h3 id={`shelf-${group.key}`} className="flex items-baseline gap-3">
              <span className="text-stamp">{group.code}</span>
              <span className="text-foreground">{group.label}</span>
            </h3>
            <span className="text-muted-foreground">
              {group.films.length} {group.films.length === 1 ? 'vol.' : 'vols.'}
            </span>
          </header>
          <div className="overflow-x-auto">
            <ul className="flex min-w-max items-end gap-1 border-b-[6px] border-ink px-2 pt-5">
              {group.films.map((film) => (
                <li key={film.slug} className="flex">
                  <Spine
                    film={film}
                    index={index++}
                    selected={query.film === film.slug}
                    href={hrefFor(query, { film: film.slug })}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  )
}
