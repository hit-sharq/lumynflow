'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { X, Menu } from 'lucide-react'
import { BrandMark } from '@/components/marketing/brand-mark'
import { PillLink } from '@/components/marketing/pill-link'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '#product', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#use-cases', label: 'Solutions' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'Resources' },
]

export function SiteHeader({ userId }: { userId: string | null }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDetailsElement>(null)

  const primaryAction = userId
    ? { href: '/dashboard', label: 'Open dashboard' }
    : { href: '/sign-up', label: 'Get started' }

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    if (isOpen) document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6" ref={menuRef}>
      <BrandMark className="text-white" />

      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium text-white/80 transition-colors hover:text-white">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-6 lg:flex">
        {!userId && (
          <Link href="/sign-in" className="whitespace-nowrap text-sm font-medium text-white/80 transition-colors hover:text-white">
            Sign in
          </Link>
        )}
        <PillLink href={primaryAction.href}>{primaryAction.label}</PillLink>
      </div>

      {/* Mobile menu button */}
      <button
        type="button"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden flex size-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
      >
        {isOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>

      {/* Mobile menu panel */}
      {isOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="lg:hidden fixed inset-0 z-50 flex flex-col"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
            onClick={closeMenu}
            aria-hidden="true"
          />
          {/* Panel */}
          <div className="relative flex-1 flex max-w-sm flex-col bg-card shadow-xl animate-slide-in">
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <BrandMark />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
              <ul className="flex flex-col gap-1" role="list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                {!userId && (
                  <Link
                    href="/sign-in"
                    onClick={closeMenu}
                    className="rounded-md px-3 py-3 text-base font-medium text-center text-foreground hover:bg-muted"
                  >
                    Sign in
                  </Link>
                )}
                <Link
                  href={primaryAction.href}
                  onClick={closeMenu}
                  className="rounded-full bg-primary px-4 py-3 text-center text-base font-medium text-primary-foreground"
                >
                  {primaryAction.label}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
