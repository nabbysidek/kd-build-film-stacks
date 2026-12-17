import Link from 'next/link'
import { GENRE_CODES, type Film } from '@/lib/films'
import { cn } from '@/lib/utils'

const MIN_RUNTIME = 28
const MAX_RUNTIME = 237

export function spineStyleFor(year: number) {
  if (year < 1960) return 'bg-card text-ink border-ink/70'
  if (year < 1980) return 'bg-ink text-paper border-ink pattern-bands'
  if (year < 2000) return 'bg-stamp text-paper border-stamp'
  return 'bg-card text-stamp border-stamp pattern-bands'
}

type SpineProps = {
  film: Film
  href: string
  selected: boolean
  index: number
}

export function Spine({ film, href, selected, index }: SpineProps) {
  const ratio = (film.runtime - MIN_RUNTIME) / (MAX_RUNTIME - MIN_RUNTIME)
  const height = Math.round(150 + ratio * 150)
  const width = film.title.length > 16 ? 52 : film.title.length > 8 ? 42 : 36

  return (
    <Link
      href={href}
      scroll={false}
      aria-current={selected ? 'true' : undefined}
      aria-label={`${film.title}, ${film.year}, directed by ${film.director}. ${film.runtime} minutes. Open catalogue card.`}
      style={{ height, width, animationDelay: `${Math.min(index, 30) * 18}ms` }}
      className={cn(
        'animate-shelve group relative flex shrink-0 flex-col items-center justify-between rounded-t-sm border-2 border-b-0 px-1 pt-7 pb-2',
        'transition-transform duration-200 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stamp',
        spineStyleFor(film.year),
        selected && '-translate-y-4 hover:-translate-y-4 outline-2 outline-offset-2 outline-stamp',
      )}
    >
      <span className="spine-text min-h-0 flex-1 overflow-hidden text-sm leading-tight font-medium tracking-tight">
        {film.title}
      </span>
      <span className="flex flex-col items-center gap-0.5 font-mono text-[10px] leading-none tracking-wider opacity-80">
        <span>{GENRE_CODES[film.genre]}</span>
        <span>{`'${String(film.year).slice(2)}`}</span>
      </span>
    </Link>
  )
}
