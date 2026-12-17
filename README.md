# The Film Stacks

A quiet library of films, shelved by where they come from.

The Film Stacks is for movie lovers looking for films from different genres and countries. You browse it like a library. Films sit on shelves grouped by country. Each spine stands for one film, and you pull a spine to read its catalogue card.

## What it does

- **Shelves.** Films are shelved by country, decade or title. A spine's height shows the running time and its colour shows the era.
- **Catalogue drawers.** Narrow the collection by genre or country. Each drawer shows how many films it holds.
- **Search.** Look up a film by title, original title, director, country, genre or year. Searches ignore accents, so "amelie" finds *Amélie*.
- **Catalogue cards.** Each card shows the director, country, genre, year, running time and a short note. It also suggests other films from the same country and films of the same genre from elsewhere.
- **Index view.** All the results appear as a single ledger, ordered like a card index.
- **Call numbers.** Every film gets a code made of its genre, country and year, for example `DRA · JPN · 1953`.

All of the state lives in the URL, so you can bookmark or share any shelf, filter or open card:

| Param     | Values                         | Example                    |
| --------- | ------------------------------ | -------------------------- |
| `q`       | free text (max 80 chars)       | `?q=kurosawa`              |
| `genre`   | any genre in `lib/films.ts`    | `?genre=Drama`             |
| `country` | any country in `lib/films.ts`  | `?country=Japan`           |
| `sort`    | `shelf`, `year`, `title`       | `?sort=year`               |
| `view`    | `shelf`, `index`               | `?view=index`              |
| `film`    | a film slug                    | `?film=tokyo-story-1953`   |

The server checks every param, and it ignores any value it doesn't recognise.

## Stack

- [Next.js 16](https://nextjs.org) App Router, using React Server Components by default
- [Tailwind CSS v4](https://tailwindcss.com), with all design tokens kept in `app/globals.css`
- [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) through `next/font`
- pnpm

There is no database. The catalogue is a typed, hand-curated list in `lib/films.ts`.

## Getting started

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

Before you call a change finished, run the production build:

```bash
pnpm build
```

## Project structure

```
app/
  layout.tsx          Fonts, metadata, root layout
  page.tsx            Reads search params and composes the page
  globals.css         Design tokens (paper, ink, stamp) and theme
components/stacks/
  site-header.tsx     Masthead and Shelves / Index switch
  intro.tsx           Opening statement and search
  catalogue-drawers.tsx  Genre and country filters
  results-bar.tsx     Result count and sort controls
  shelf-legend.tsx    Key for spine colour and height
  shelf.tsx           One country's (or decade's) shelf
  spine.tsx           A single film spine
  index-ledger.tsx    Ledger view of the results
  catalogue-card.tsx  Detail card with "see also" lists
  reveal-on-small-screens.tsx  Scrolls the open card into view on mobile
lib/
  films.ts            Film data, genre and country codes
  catalogue.ts        Query parsing, filtering, sorting, call numbers
```

## Adding a film

Add an entry to `FILMS` in `lib/films.ts`:

```ts
{
  slug: 'tokyo-story-1953',
  title: 'Tokyo Story',
  year: 1953,
  country: 'Japan',
  director: 'Yasujirō Ozu',
  genre: 'Drama',
  runtime: 136,
  note: 'An elderly couple visit their grown children in Tokyo and find them too busy to notice.',
}
```

If the country is new, also add it to `COUNTRY_CODES` with its three-letter ISO code. The shelves, drawers and counts pick up the new film automatically.

## Design

The site should feel like a library: organised, but still a visual experience. The rules:

- No stock photos. The spines and cards carry the visuals.
- No startup jargon in the copy.
- At most three colours: paper, ink and one accent (stamp blue).
- Primary text is a dark ink, never pure black.

Reuse the existing tokens in `app/globals.css` before you add new ones, and don't introduce a second accent colour.
