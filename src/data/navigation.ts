import type { NavItem } from '@/types/portfolio'

/**
 * Single source of truth for top-level navigation and transition ordering.
 * Moving to a higher `order` slides forward (enters from right).
 * Moving to a lower `order` slides backward (enters from left).
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', order: 0 },
  { label: 'About', path: '/about', order: 1 },
  { label: 'Projects', path: '/projects', order: 2 },
  { label: 'Experience', path: '/experience', order: 3 },
  { label: 'Contact', path: '/contact', order: 4 },
]

export function getRouteOrder(pathname: string): number {
  const exact = NAV_ITEMS.find((item) => item.path === pathname)
  if (exact) return exact.order

  if (pathname.startsWith('/projects/')) {
    return 2.5
  }

  return 0
}
