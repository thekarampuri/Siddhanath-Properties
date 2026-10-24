import { useEffect, useRef, useState } from 'react'

/** Returns true once the element is visible in viewport */
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold: 0.1, ...options }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

/** Returns current scrollY, updated on scroll */
export function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const handler = () => setY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return y
}

/** Returns true when scrollY exceeds threshold */
export function useScrolled(threshold = 60) {
  const y = useScrollY()
  return y > threshold
}

/** Scroll direction: 'up' | 'down' */
export function useScrollDir() {
  const [dir, setDir] = useState('up')
  const prev = useRef(0)
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY
      setDir(y > prev.current && y > 200 ? 'down' : 'up')
      prev.current = y
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return dir
}
