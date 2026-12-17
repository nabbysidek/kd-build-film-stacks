import Link from 'next/link'
import { callNumber, hrefFor, type CatalogueQuery } from '@/lib/catalogue'
import { FILMS, type Film } from '@/lib/films'

function CardRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-stamp/25 py-2">
      <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">{label}</dt>
      <dd className="text-right text-sm leading-snug">{children}</dd>
    </div>
  )
}

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <article className="relative flex flex-col gap-5 rounded-sm border border-border bg-card p-6 pb-10 shadow-[0_1px_0_var(--border),0_12px_24px_-18px_var(--ink)]">
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-1/2 size-3 -translate-x-1/2 rounded-full border border-border bg-background"
      />
    </article>
  )
}

export function CatalogueCard({ film, query }: { film?: Film; query: CatalogueQuery }) {
  if (!film) {
    return (
      <CardShell>
        <p className="font-mono text-[11px] tracking-widest text-stamp uppercase">Reading room</p>
        <h2 className="text-2xl leading-tight font-medium text-balance">Pull a spine from the shelf.</h2>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
          Each film has a catalogue card with its call number, director, country and running time. Taller spines are
          longer films. The colour tells you the decade.
        </p>
      </CardShell>
    )
  }

  const accession = String(FILMS.indexOf(film) + 1).padStart(4, '0')
  const sameShelf = FILMS.filter((f) => f.country === film.country && f.slug !== film.slug).slice(0, 4)
  const sameGenre = FILMS.filter((f) => f.genre === film.genre && f.country !== film.country).slice(0, 4)

  return (
    <CardShell>
      <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-widest uppercase">
        <span className="text-stamp">{callNumber(film)}</span>
        <span className="text-muted-foreground">No. {accession}</span>
      </div>

      <header className="flex flex-col gap-1">
        <h2 className="text-3xl leading-[1.05] font-medium tracking-tight text-balance">{film.title}</h2>
        {film.originalTitle && film.originalTitle !== film.title && (
          <p lang="und" className="text-sm text-muted-foreground">
            {film.originalTitle}
          </p>
        )}
      </header>

      <p className="text-base leading-relaxed text-pretty">{film.note}</p>

      <dl className="flex flex-col">
        <CardRow label="Director">{film.director}</CardRow>
        <CardRow label="Country">
          <Link href={hrefFor(query, { country: film.country, film: film.slug })} scroll={false} className="underline decoration-stamp/40 underline-offset-4 hover:text-stamp">
            {film.country}
          </Link>
        </CardRow>
        <CardRow label="Genre">
          <Link href={hrefFor(query, { genre: film.genre, film: film.slug })} scroll={false} className="underline decoration-stamp/40 underline-offset-4 hover:text-stamp">
            {film.genre}
          </Link>
        </CardRow>
        <CardRow label="Year">{film.year}</CardRow>
        <CardRow label="Running time">{film.runtime} min</CardRow>
      </dl>

      {(sameShelf.length > 0 || sameGenre.length > 0) && (
        <div className="flex flex-col gap-4">
          {sameShelf.length > 0 && <SeeAlso title={`Also from ${film.country}`} films={sameShelf} query={query} />}
          {sameGenre.length > 0 && <SeeAlso title={`${film.genre}, elsewhere`} films={sameGenre} query={query} />}
        </div>
      )}

      <Link
        href={hrefFor(query, { film: undefined })}
        scroll={false}
        className="self-start font-mono text-[11px] tracking-widest text-muted-foreground uppercase hover:text-stamp"
      >
        Return card to drawer
      </Link>
    </CardShell>
  )
}

function SeeAlso({ title, films, query }: { title: string; films: Film[]; query: CatalogueQuery }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">See also // {title}</h3>
      <ul className="flex flex-col gap-1">
        {films.map((f) => (
          <li key={f.slug}>
            <Link
              href={hrefFor(query, { film: f.slug })}
              scroll={false}
              className="flex items-baseline justify-between gap-3 text-sm hover:text-stamp"
            >
              <span className="truncate">{f.title}</span>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">{f.year}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
