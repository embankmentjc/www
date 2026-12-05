import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { sectionLink } from '../../pages/sections'

/**
 * Turns clicks on `#id` links that name a section of a page with sections (`pages/sections/`) — a heading's own link,
 * a nav item, an in-text link, on this page or another — into `?s=<id>` navigations, which the page's section spy
 * scrolls to. `use-prms/sections` adopts a fragment into `?s=` only on its first render, so without this an in-page
 * `#id` link leaves a stale `?s=` and a stray fragment, and a router `Link` to the page you're on doesn't scroll.
 */
export default function SectionLinks(): null {
  const navigate = useNavigate()
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (!a || (a.getAttribute('target') ?? '_self') !== '_self') return
      const to = sectionLink(a.getAttribute('href')!, window.location.href)
      if (!to) return
      // Capture phase: runs before react-router's `Link` handler, which then sees `defaultPrevented` and stands down.
      e.preventDefault()
      navigate(to)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [navigate])
  return null
}
