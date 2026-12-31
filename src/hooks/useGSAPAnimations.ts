import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/**
 * Run a GSAP context scoped to a container ref.
 * Automatically reverts on unmount.
 */
export function useGsapContext(
  scope: React.RefObject<HTMLElement | null>,
  setup: () => void,
  deps: React.DependencyList = []
) {
  useLayoutEffect(() => {
    if (!scope.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const ctx = gsap.context(() => {
      setup()
    }, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
