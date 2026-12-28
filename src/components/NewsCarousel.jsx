import { useEffect, useRef, useState } from 'react'

const SPEED = 28 // pixels per second
const COPIES = 4 // the row repeats so the loop has no visible seam, even on wide screens
const RESUME_AFTER_TOUCH_MS = 2500

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

// A row of posts that drifts sideways forever. It stops while someone is
// hovering, tabbing through, swiping, or reading an opened post.
export default function NewsCarousel({ posts, renderPost }) {
  const scroller = useRef(null)
  const hold = useRef({ hover: false, focus: false, touch: false, until: 0 })
  const [openId, setOpenId] = useState(null)
  const [stopped, setStopped] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(reducedMotionQuery).matches
  )

  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery)
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const paused = stopped || openId !== null

  useEffect(() => {
    if (reducedMotion) return
    const el = scroller.current
    let frame
    let last = performance.now()
    let pos = el.scrollLeft

    const tick = (now) => {
      const elapsed = Math.min(now - last, 100) // don't jump after a background tab
      last = now
      const h = hold.current
      const loop = el.children[posts.length].offsetLeft - el.children[0].offsetLeft

      // Browsers may round scrollLeft, so keep our own position and only
      // re-read it when the visitor has scrolled the row themselves.
      if (Math.abs(el.scrollLeft - pos) > 1.5) pos = el.scrollLeft

      const moving = !paused && !h.hover && !h.focus && !h.touch && now > h.until
      if (moving) pos += (SPEED * elapsed) / 1000

      let wrapped = false
      if (!h.touch && loop > 0) {
        if (pos < loop) { pos += loop; wrapped = true }
        else if (pos >= loop * 2) { pos -= loop; wrapped = true }
      }
      if (moving || wrapped) el.scrollLeft = pos
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, reducedMotion, posts.length])

  const endTouch = () => {
    hold.current.touch = false
    hold.current.until = performance.now() + RESUME_AFTER_TOUCH_MS
  }

  return (
    <div className="mt-16 md:mt-20">
      {!reducedMotion && (
        <div className="max-w-6xl mx-auto px-5 md:px-8 mb-5 flex justify-end">
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            className="font-mono text-xs uppercase tracking-widest text-ink/50 hover:text-rust"
          >
            {stopped ? 'Play scrolling' : 'Pause scrolling'}
          </button>
        </div>
      )}
      <div
        ref={scroller}
        role="region"
        aria-label="More news"
        className="news-carousel relative flex items-start gap-8 md:gap-12 overflow-x-auto px-5 md:px-8 pb-4"
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') hold.current.hover = true }}
        onPointerLeave={() => { hold.current.hover = false }}
        onFocus={(e) => { hold.current.focus = e.target.matches(':focus-visible') }}
        onBlur={() => { hold.current.focus = false }}
        onTouchStart={() => { hold.current.touch = true }}
        onTouchEnd={endTouch}
        onTouchCancel={endTouch}
      >
        {Array.from({ length: reducedMotion ? 1 : COPIES }, (_, copy) =>
          posts.map((post) => (
            <div
              key={`${copy}-${post.id}`}
              aria-hidden={copy > 0 || undefined}
              className="shrink-0 w-[80vw] max-w-[420px]"
            >
              {renderPost(post, {
                open: openId === post.id,
                onToggle: () => setOpenId((id) => (id === post.id ? null : post.id)),
                tabIndex: copy > 0 ? -1 : undefined,
              })}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
