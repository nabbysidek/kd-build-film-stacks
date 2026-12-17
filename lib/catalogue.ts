import { COUNTRY_CODES, FILMS, GENRE_CODES, type Film, type Genre } from './films'

export type SortKey = 'shelf' | 'year' | 'title'
export type ViewKey = 'shelf' | 'index'

export type CatalogueQuery = {
  q?: string
  genre?: string
  country?: string
  sort?: SortKey
  view?: ViewKey
  film?: string
}

const SORTS: SortKey[] = ['shelf', 'year', 'title']
const VIEWS: ViewKey[] = ['shelf', 'index']

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export function parseQuery(params: Record<string, string | string[] | undefined>): CatalogueQuery {
  const q = first(params.q)?.trim().slice(0, 80) || undefined
  const genre = first(params.genre)
  const country = first(params.country)
  const sort = first(params.sort) as SortKey | undefined
  const view = first(params.view) as ViewKey | undefined
  const film = first(params.film)

  return {
    q,
    genre: genre && genre in GENRE_CODES ? genre : undefined,
    country: country && country in COUNTRY_CODES ? country : undefined,
    sort: sort && SORTS.includes(sort) ? sort : 'shelf',
    view: view && VIEWS.includes(view) ? view : 'shelf',
    film: film && FILMS.some((f) => f.slug === film) ? film : undefined,
  }
}

function normalise(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function callNumber(film: Film) {
  return `${GENRE_CODES[film.genre]} · ${COUNTRY_CODES[film.country]} · ${film.year}`
}

export function decadeOf(year: number) {
  return Math.floor(year / 10) * 10
}

export function filterFilms(query: CatalogueQuery) {
  const needle = query.q ? normalise(query.q) : null

  const results = FILMS.filter((film) => {
    if (query.genre && film.genre !== query.genre) return false
    if (query.country && film.country !== query.country) return false
    if (needle) {
      const haystack = normalise(
        [film.title, film.originalTitle ?? '', film.director, film.country, film.genre, String(film.year)].join(' '),
      )
      if (!haystack.includes(needle)) return false
    }
    return true
  })

  return [...results].sort((a, b) => {
    if (query.sort === 'year') return a.year - b.year
    if (query.sort === 'title') return a.title.localeCompare(b.title)
    return a.country.localeCompare(b.country) || a.year - b.year
  })
}

export function countBy<K extends string>(films: Film[], key: (film: Film) => K) {
  const counts = new Map<K, number>()
  for (const film of films) counts.set(key(film), (counts.get(key(film)) ?? 0) + 1)
  return counts
}

export function allGenres() {
  return Object.keys(GENRE_CODES) as Genre[]
}

export function allCountries() {
  return [...new Set(FILMS.map((f) => f.country))].sort()
}

export function hrefFor(query: CatalogueQuery, patch: Partial<CatalogueQuery>) {
  const next = { ...query, ...patch }
  const params = new URLSearchParams()
  if (next.q) params.set('q', next.q)
  if (next.genre) params.set('genre', next.genre)
  if (next.country) params.set('country', next.country)
  if (next.sort && next.sort !== 'shelf') params.set('sort', next.sort)
  if (next.view && next.view !== 'shelf') params.set('view', next.view)
  if (next.film) params.set('film', next.film)
  const qs = params.toString()
  return qs ? `/?${qs}` : '/'
}

export function findFilm(slug?: string) {
  return slug ? FILMS.find((f) => f.slug === slug) : undefined
}
