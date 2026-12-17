'use client'

import { Search } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { useCustomers, useForms, useWorkflows } from '@/lib/store'
import { cn } from '@/lib/utils'
import { ALL_NAV_ITEMS } from './nav-config'

type SearchResult = {
  key: string
  label: string
  group: string
  href: string
}

const MAX_RESULTS = 8

export function GlobalSearch({ className }: { className?: string }) {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const { workflows } = useWorkflows()
  const { forms } = useForms()
  const { customers } = useCustomers()

  const term = query.trim().toLowerCase()

  const results: SearchResult[] = term
    ? [
        ...ALL_NAV_ITEMS.filter((item) => item.label.toLowerCase().includes(term)).map((item) => ({
          key: item.href,
          label: item.label,
          group: 'Page',
          href: item.href,
        })),
        ...workflows
          .filter((item) => item.name.toLowerCase().includes(term))
          .map((item) => ({ key: item.id, label: item.name, group: 'Workflow', href: `/workflows/${item.id}` })),
        ...forms
          .filter((item) => item.name.toLowerCase().includes(term))
          .map((item) => ({ key: item.id, label: item.name, group: 'Form', href: `/forms/${item.id}` })),
        ...customers
          .filter((item) => `${item.name} ${item.company}`.toLowerCase().includes(term))
          .map((item) => ({ key: item.id, label: item.company, group: 'Customer', href: '/customers' })),
      ].slice(0, MAX_RESULTS)
    : []

  const showResults = open && term.length > 0

  function closeSearch() {
    setOpen(false)
    setQuery('')
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative', className)}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <kbd
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-border bg-muted px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted-foreground"
      >
        ⌘K
      </kbd>
      <Input
        type="search"
        aria-label="Search workflows, forms and pages"
        aria-controls="global-search-results"
        placeholder="Search workflows, forms, pages"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            return
          }
          if (event.key === 'Enter' && !event.nativeEvent.isComposing && results[0]) {
            const destination = results[0].href
            closeSearch()
            router.push(destination)
          }
        }}
        className="h-9 border-border/70 bg-card/80 pr-12 pl-9 shadow-sm backdrop-blur transition-shadow focus-visible:border-ring/60 focus-visible:ring-ring/30"
      />

      {showResults && (
        <div
          id="global-search-results"
          className="absolute top-full right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover/95 p-1.5 shadow-xl shadow-black/5 backdrop-blur"
        >
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matches for “{query}”</p>
          ) : (
            <ul className="max-h-80 overflow-y-auto p-1.5">
              {results.map((result) => (
                <li key={result.key}>
                  <Link
                    href={result.href}
                    onClick={closeSearch}
                    className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground"
                  >
                    <span className="truncate">{result.label}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{result.group}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
