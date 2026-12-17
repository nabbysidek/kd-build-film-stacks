import { cn } from '@/lib/utils'
import { spineStyleFor } from './spine'

const ERAS = [
  { label: 'Before 1960', year: 1950 },
  { label: '1960–79', year: 1970 },
  { label: '1980–99', year: 1990 },
  { label: '2000 on', year: 2010 },
]

export function ShelfLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
      <span>Key</span>
      {ERAS.map((era) => (
        <span key={era.label} className="flex items-center gap-2">
          <span aria-hidden="true" className={cn('h-5 w-3 rounded-t-[2px] border-2 border-b-0', spineStyleFor(era.year))} />
          {era.label}
        </span>
      ))}
      <span>Height = running time</span>
    </div>
  )
}
