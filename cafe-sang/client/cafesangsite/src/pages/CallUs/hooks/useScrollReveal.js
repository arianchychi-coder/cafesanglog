import { useEffect } from 'react'

export function useScrollReveal(scope) {
  useEffect(() => {
    const sections = [...scope.current.querySelectorAll('[data-reveal]')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!('IntersectionObserver' in window)) return

    let observer
    const configure = () => {
      observer?.disconnect()

      if (motion.matches) {
        sections.forEach(section => section.removeAttribute('data-reveal-ready'))
        return
      }

      observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          target.setAttribute('data-reveal-visible', '')
          observer.unobserve(target)
        }
      }, { threshold: 0.14 })

      for (const section of sections) {
        if (section.hasAttribute('data-reveal-visible')) continue
        section.setAttribute('data-reveal-ready', '')
        observer.observe(section)
      }
    }

    configure()
    motion.addEventListener('change', configure)

    return () => {
      observer?.disconnect()
      motion.removeEventListener('change', configure)
      sections.forEach(section => section.removeAttribute('data-reveal-ready'))
    }
  }, [scope])
}
