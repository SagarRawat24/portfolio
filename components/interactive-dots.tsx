"use client"

import { useEffect, useRef } from "react"

/** Grid pitch. Fine on purpose - the field should read as a texture. */
const SPACING = 9
const DOT_SIZE = 3
/** Cursor push: radius, and peak force at the centre of it. */
const CURSOR_RADIUS = 120
const CURSOR_FORCE = 52
/** Pull back to the origin. Higher snaps back harder. */
const RETURN_FORCE = 6.4
const DAMPING = 0.85
/** Click ripples: expansion speed, ring thickness, lifetime. */
const RIPPLE_SPEED = 220
const RIPPLE_WIDTH = 34
const RIPPLE_LIFE = 1.7
const RIPPLE_FORCE = 24
const MAX_RIPPLES = 8
/** Pre-rendered dot sprites, dim to bright. */
const SPRITE_STEPS = 20
// Five-row lettering keeps the word legible even on narrow screens.
const WELCOME = [
  ["101", "101", "111", "111", "101"],
  ["111", "100", "110", "100", "111"],
  ["100", "100", "100", "100", "111"],
  ["111", "100", "100", "100", "111"],
  ["111", "101", "101", "101", "111"],
  ["101", "111", "111", "101", "101"],
  ["111", "100", "110", "100", "111"],
]
const WELCOME_LARGE = [
  ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
]
const VIEWS = [
  ["101", "101", "101", "101", "010"],
  ["111", "010", "010", "010", "111"],
  ["111", "100", "110", "100", "111"],
  ["101", "101", "111", "111", "101"],
  ["111", "100", "111", "001", "111"],
]
const DIGITS: Record<string, string[]> = {
  "V": ["101", "101", "101", "101", "010"],
  "I": ["111", "010", "010", "010", "111"],
  "S": ["111", "100", "111", "001", "111"],
  "T": ["111", "010", "010", "010", "010"],
  "O": ["111", "101", "101", "101", "111"],
  "R": ["110", "101", "110", "101", "101"],
  " ": ["000", "000", "000", "000", "000"],
  "0": ["111", "101", "101", "101", "111"],
  "1": ["010", "110", "010", "010", "111"],
  "2": ["111", "001", "111", "100", "111"],
  "3": ["111", "001", "111", "001", "111"],
  "4": ["101", "101", "111", "001", "001"],
  "5": ["111", "100", "111", "001", "111"],
  "6": ["111", "100", "111", "101", "111"],
  "7": ["111", "001", "010", "010", "010"],
  "8": ["111", "101", "111", "101", "111"],
  "9": ["111", "101", "111", "001", "111"],
  "-": ["000", "000", "111", "000", "000"],
}

type Dot = {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
  glow: number
  isLetter: boolean
}

type Ripple = { x: number; y: number; time: number }

/**
 * A dot grid that gets pushed out of the way by the pointer and springs
 * back. Each dot is a real particle - force, velocity, position - not a
 * transform read straight off cursor distance, which is why the field
 * keeps moving after the pointer has gone and settles rather than stops.
 *
 * Canvas, with the dots pre-rendered as sprites at twenty brightness
 * steps: at this pitch a band holds a few thousand dots, and per-dot
 * arc() calls would not hold a frame budget. Clicking sends a ring.
 */
export function InteractiveDots({ className, showWelcome = true, label, count }: { className?: string; showWelcome?: boolean; label?: "views"; count?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const dots: Dot[] = []
    const ripples: Ripple[] = []
    const pointer = { x: -9999, y: -9999, inside: false }
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")

    let width = 0
    let height = 0
    let dotSpacing = SPACING
    let frame = 0
    let previous = 0
    let elapsed = 0
    let visible = true
    let sprites: HTMLCanvasElement[] = []

    // --dot-ink is authored as bare "r g b" channels. The theme colours
    // are oklch, and getComputedStyle hands those back still in oklch -
    // which canvas cannot take and a naive digit scrape turns green.
    const readInk = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--dot-ink")
        .trim()
      const channels = raw.split(/[\s,]+/).map(Number)
      if (channels.length < 3 || channels.some(Number.isNaN)) {
        // Matches the light-theme default rather than guessing.
        return { r: 115, g: 115, b: 115 }
      }
      return { r: channels[0], g: channels[1], b: channels[2] }
    }

    const buildSprites = () => {
      const ink = readInk()
      sprites = Array.from({ length: SPRITE_STEPS }, (_, step) => {
        const sprite = document.createElement("canvas")
        sprite.width = 32
        sprite.height = 32
        const sctx = sprite.getContext("2d")
        if (sctx) {
          const t = step / (SPRITE_STEPS - 1)
          sctx.beginPath()
          sctx.fillStyle = `rgba(${ink.r}, ${ink.g}, ${ink.b}, ${0.3 + t * 0.7})`
          sctx.arc(16, 16, 16, 0, Math.PI * 2)
          sctx.fill()
        }
        return sprite
      })
    }

    const build = () => {
      const rect = host.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      dots.length = 0
      const countGlyphs = count === undefined ? null : Array.from(count, (digit) => DIGITS[digit] ?? DIGITS["-"])
      const spacing = countGlyphs ? Math.min(SPACING, width / Math.max(4 * countGlyphs.length, 1)) : label === "views" ? Math.min(SPACING, width / 20) : SPACING
      dotSpacing = spacing
      const cols = Math.floor(width / spacing)
      const rows = Math.floor(height / spacing)
      const insetX = (width - (cols - 1) * spacing) / 2
      const insetY = (height - (rows - 1) * spacing) / 2
      const large = !label && !countGlyphs && cols >= 41 && rows >= 7
      const letters = countGlyphs ?? (label === "views" ? VIEWS : large ? WELCOME_LARGE : WELCOME)
      const letterWidth = large ? 5 : 3
      const letterHeight = large ? 7 : 5
      const pitch = letterWidth + 1
      const startCol = Math.floor((cols - (letters.length * pitch - 1)) / 2)
      const startRow = Math.floor((rows - letterHeight) / 2)
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const ox = insetX + spacing * col
          const oy = insetY + spacing * row
          const letterCol = col - startCol
          const letterRow = row - startRow
          const glyph = letters[Math.floor(letterCol / pitch)]
          const isLetter = (showWelcome || label === "views" || countGlyphs !== null) && letterCol >= 0 && letterCol % pitch < letterWidth && letterRow >= 0 && letterRow < letterHeight && glyph?.[letterRow]?.[letterCol % pitch] === "1"
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, glow: 0, isLetter })
        }
      }
      buildSprites()
    }

    const tick = (now: number) => {
      if (!motionPreference.matches) frame = requestAnimationFrame(tick)
      if (!previous) previous = now
      // Clamped so a backgrounded tab does not resume with one huge step.
      const dt = Math.min(0.05, Math.max(0, (now - previous) / 1000))
      previous = now
      if (!visible || document.hidden || dt === 0) return

      elapsed += dt
      ctx.clearRect(0, 0, width, height)

      // Frame-rate independent: same settle at 60Hz and 144Hz.
      const glowLerp = 1 - Math.pow(DAMPING, 60 * dt)
      const damping = Math.pow(DAMPING, 60 * dt)

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].time += dt
        if (ripples[i].time > RIPPLE_LIFE) ripples.splice(i, 1)
      }

      for (const dot of dots) {
        let fx = 0
        let fy = 0
        let glowTarget = 0

        if (pointer.inside) {
          const dx = dot.ox - pointer.x
          const dy = dot.oy - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < CURSOR_RADIUS * CURSOR_RADIUS) {
            const dist = Math.sqrt(distSq) || 1
            const falloff = 1 - dist / CURSOR_RADIUS
            const push = falloff * falloff * CURSOR_FORCE
            fx += (dx / dist) * push
            fy += (dy / dist) * push
            glowTarget = falloff
          }
        }

        for (const ripple of ripples) {
          const dx = dot.ox - ripple.x
          const dy = dot.oy - ripple.y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const offset = Math.abs(dist - RIPPLE_SPEED * ripple.time)
          if (offset < RIPPLE_WIDTH) {
            const strength =
              (1 - offset / RIPPLE_WIDTH) * (1 - ripple.time / RIPPLE_LIFE)
            glowTarget = Math.max(glowTarget, strength)
            fx += (dx / dist) * strength * RIPPLE_FORCE
            fy += (dy / dist) * strength * RIPPLE_FORCE
          }
        }

        fx += (dot.ox - dot.x) * RETURN_FORCE
        fy += (dot.oy - dot.y) * RETURN_FORCE

        dot.vx = (dot.vx + fx * dt) * damping
        dot.vy = (dot.vy + fy * dt) * damping
        dot.x += dot.vx * dt * 60
        dot.y += dot.vy * dt * 60
        dot.glow += (glowTarget - dot.glow) * glowLerp

        // A slow diagonal wave so the field is never entirely dead.
        const shimmer =
          (Math.sin(0.8 * elapsed + 0.015 * dot.ox + 0.02 * dot.oy) + 1) * 0.04
        const brightness = Math.min(1, dot.glow + shimmer + (dot.isLetter ? (count !== undefined ? 1 : 0.8) : 0))
        const size = Math.min(dotSpacing * 0.75, dot.isLetter ? DOT_SIZE * 1.8 : DOT_SIZE)
        ctx.globalAlpha = dot.isLetter ? 1 : Math.min(1, (count !== undefined ? 0.22 : 0.38) + shimmer + 0.5 * dot.glow)
        ctx.drawImage(
          sprites[Math.floor((SPRITE_STEPS - 1) * brightness)],
          dot.x - size / 2,
          dot.y - size / 2,
          size,
          size
        )
      }

      ctx.globalAlpha = 1
    }

    const setPointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = clientX - rect.left
      pointer.y = clientY - rect.top
      pointer.inside = true
    }
    const onMove = (event: PointerEvent) => {
      if (!motionPreference.matches) setPointer(event.clientX, event.clientY)
    }
    const onDown = (event: PointerEvent) => {
      if (motionPreference.matches) return
      setPointer(event.clientX, event.clientY)
      ripples.push({ x: pointer.x, y: pointer.y, time: 0 })
      if (ripples.length > MAX_RIPPLES) {
        ripples.splice(0, ripples.length - MAX_RIPPLES)
      }
    }
    const onLeave = () => {
      pointer.inside = false
      pointer.x = -9999
      pointer.y = -9999
    }

    build()

    const resizeWatcher = new ResizeObserver(() => {
      build()
      if (motionPreference.matches) {
        const now = performance.now()
        previous = now - 16
        tick(now)
      }
    })
    resizeWatcher.observe(host)
    // Off-screen the loop keeps ticking but skips all the work.
    const viewWatcher = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
      },
      { threshold: 0 }
    )
    viewWatcher.observe(host)
    const redraw = () => {
      buildSprites()
      if (motionPreference.matches) {
        previous = 0
        tick(performance.now())
        tick(performance.now() + 16)
      }
    }
    const themeWatcher = new MutationObserver(redraw)
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    host.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerdown", onDown)
    host.addEventListener("pointerleave", onLeave)
    host.addEventListener("pointercancel", onLeave)
    const onMotionChange = () => {
      cancelAnimationFrame(frame)
      previous = 0
      onLeave()
      ripples.length = 0
      build()
      frame = requestAnimationFrame((now) => {
        if (motionPreference.matches) previous = now - 16
        tick(now)
      })
    }
    motionPreference.addEventListener("change", onMotionChange)
    onMotionChange()

    return () => {
      cancelAnimationFrame(frame)
      resizeWatcher.disconnect()
      viewWatcher.disconnect()
      themeWatcher.disconnect()
      motionPreference.removeEventListener("change", onMotionChange)
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerdown", onDown)
      host.removeEventListener("pointerleave", onLeave)
      host.removeEventListener("pointercancel", onLeave)
    }
  }, [showWelcome, label, count])

  return (
    <div ref={hostRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} aria-hidden className="block h-full w-full" />
    </div>
  )
}

export default InteractiveDots
