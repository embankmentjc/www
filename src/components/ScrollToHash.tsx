import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { pageSections } from '../../pages/sections'

/**
 * Scrolls to hash fragment on navigation and initial load.
 * Pages with sections (`pages/sections/`) run a section spy (`Page`), which handles their fragments, `?s=` deep links,
 * and scroll restore.
 */
export default function ScrollToHash(): null {
  const { pathname, hash } = useLocation()
  const prevPathname = useRef(pathname)

  useEffect(() => {
    const isNewPage = pathname !== prevPathname.current
    prevPathname.current = pathname
    if (pageSections(pathname)) return

    if (hash) {
      const id = hash.replace('#', '')
      // Scroll to hash - use delay only on new page loads
      const delay = isNewPage ? 50 : 0
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'auto' })
        }
      }, delay)
    } else if (isNewPage) {
      // No hash + new page - scroll to top
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
