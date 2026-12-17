import Link from 'next/link'
import { hrefFor, type CatalogueQuery } from '@/lib/catalogue'
import { cn } from '@/lib/utils'

export function SiteHeader({ query }: { query: CatalogueQuery }) {
  const items = [
    { label: 'Shelves', href: hrefFor(query, { view: 'shelf' }), active: query.view === 'shelf' },
    { label: 'Index', href: hrefFor(query, { view: 'index' }), active: query.view === 'index' },
  ]

  return (
    <header className="flex items-center justify-between gap-6 border-b border-border py-4 font-mono text-xs tracking-widest uppercase">
      <Link href="/" className="flex items-baseline gap-2">
        <span className="text-stamp">791.43</span>
        <span>The Film Stacks</span>
      </Link>
      <nav aria-label="View">
        <ul className="flex items-center gap-2">
          {items.map((item, i) => (
            <li key={item.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-muted-foreground">{'//'}</span>}
              <Link
                href={item.href}
                scroll={false}
                aria-current={item.active ? 'page' : undefined}
                className={cn('hover:text-stamp', item.active ? 'text-stamp' : 'text-muted-foreground')}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
