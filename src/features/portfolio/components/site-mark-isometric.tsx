"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { useSound } from "@/hooks/soundcn/use-sound"
import { metalClickSound } from "@/lib/soundcn/metal-click"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

/**
 * Isometric block letters, generated from a tiny pixel font.
 * To change the mark, edit MARK_TEXT and add any missing letters to GLYPHS
 * (5x5 grids, "#" = block).
 */
const MARK_TEXT = "HA"
const GLYPHS: Record<string, string[]> = {
  H: ["#...#", "#...#", "#####", "#...#", "#...#"],
  A: [".###.", "#...#", "#####", "#...#", "#...#"],
}

const S = 40 // cell size
const A = S * Math.cos(Math.PI / 6) // horizontal half-step of a 30° isometric grid
const B = S * 0.5 // vertical half-step
const HEIGHT = 26 // block height
const PRESS = 12 // how far the top sinks while pressed

type Cell = { c: number; r: number }

const cells: Cell[] = []
{
  let offset = 0
  for (const ch of MARK_TEXT) {
    const glyph = GLYPHS[ch]
    if (!glyph) continue
    glyph.forEach((row, r) =>
      [...row].forEach((v, c) => {
        if (v === "#") cells.push({ c: offset + c, r })
      })
    )
    offset += glyph[0].length + 1
  }
}
cells.sort((p, q) => p.c + p.r - (q.c + q.r))

const has = (c: number, r: number) => cells.some((k) => k.c === c && k.r === r)
const maxC = Math.max(...cells.map((k) => k.c)) + 1
const maxR = Math.max(...cells.map((k) => k.r)) + 1

const OX = maxR * A + 0.5
const OY = HEIGHT + 0.5
const WIDTH = (maxC + maxR) * A + 1
const DEPTH = (maxC + maxR) * B + HEIGHT + 1

const f = (n: number) => n.toFixed(2)
const P = (c: number, r: number, z: number) =>
  `${f(OX + (c - r) * A)} ${f(OY + (c + r) * B - z)}`
const poly = (...pts: string[]) => `M${pts.join("L")}Z`

function geometry(h: number) {
  return cells.map(({ c, r }) => {
    const top = poly(P(c, r, h), P(c + 1, r, h), P(c + 1, r + 1, h), P(c, r + 1, h))
    const east = has(c + 1, r)
      ? null
      : poly(P(c + 1, r, h), P(c + 1, r + 1, h), P(c + 1, r + 1, 0), P(c + 1, r, 0))
    const south = has(c, r + 1)
      ? null
      : poly(P(c, r + 1, h), P(c + 1, r + 1, h), P(c + 1, r + 1, 0), P(c, r + 1, 0))

    const edges: string[] = []
    if (!has(c, r - 1)) edges.push(`M${P(c, r, h)}L${P(c + 1, r, h)}`)
    if (!has(c + 1, r)) edges.push(`M${P(c + 1, r, h)}L${P(c + 1, r + 1, h)}`)
    if (!has(c, r + 1)) edges.push(`M${P(c + 1, r + 1, h)}L${P(c, r + 1, h)}`)
    if (!has(c - 1, r)) edges.push(`M${P(c, r + 1, h)}L${P(c, r, h)}`)

    return { c, r, top, east, south, edges: edges.join("") }
  })
}

const NORMAL = geometry(HEIGHT)
const PRESSED = geometry(HEIGHT - PRESS)

// Angle callout: the top-right corner of the last block in the first row.
const topRow = cells.filter((k) => k.r === 0)
const corner = topRow.reduce((m, k) => (k.c > m.c ? k : m), topRow[0])
const ANGLE_RADIUS = 88
const ISOMETRIC_ANGLE = Math.PI / 6
const [vx, vy] = P(corner.c, corner.r, HEIGHT).split(" ").map(Number)
const ANGLE_VERTEX = { x: vx, y: vy }
const ANGLE_START = { x: vx + ANGLE_RADIUS, y: vy }
const ANGLE_END = {
  x: vx + ANGLE_RADIUS * Math.cos(ISOMETRIC_ANGLE),
  y: vy + ANGLE_RADIUS * Math.sin(ISOMETRIC_ANGLE),
}
const ANGLE_LABEL = {
  x: vx + (ANGLE_RADIUS + 18) * Math.cos(ISOMETRIC_ANGLE / 2),
  y: vy + (ANGLE_RADIUS + 18) * Math.sin(ISOMETRIC_ANGLE / 2),
}
const ANGLE_ARROW = "M0 0 8-3v6Z"

export function SiteMarkIsometric() {
  const id = useId()
  const ids = {
    pattern: `mark-pattern-${id}`,
    gradient: `mark-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)
  const [play] = useSound(metalClickSound)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const cx = useSpring(useTransform(mouseX, [0, 1], [0, WIDTH]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })
  const cy = useSpring(useTransform(mouseY, [0, 1], [0, DEPTH]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return
    if (window.matchMedia("(hover: none)").matches) return

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox={`0 0 ${f(WIDTH)} ${f(DEPTH)}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.pattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <motion.radialGradient
          id={ids.gradient}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#fff]"
            stopColor="var(--color-zinc-700)"
          />
          <stop
            className="dark:[stop-color:var(--color-zinc-600)]"
            offset="1"
            stopColor="var(--color-zinc-400)"
            stopOpacity="0"
          />
        </motion.radialGradient>
      </defs>

      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        <path d="M-477.55 756.57L1254.51 -243.41" />
        <path d="M977.37 788.58L-754.67 -211.42" />
        <path d="M1143.65 692.58L-588.39 -307.42" />
      </g>

      {/* Painter's order: back to front, so nearer blocks cover farther ones. */}
      {NORMAL.map((n, i) => {
        const p = PRESSED[i]
        return (
          <g key={`${n.c}-${n.r}`}>
            {n.east && p.east && (
              <motion.path
                className="fill-background"
                stroke="var(--stroke)"
                strokeLinejoin="round"
                variants={{ normal: { d: n.east }, pressed: { d: p.east } }}
                transition={transition}
              />
            )}
            {n.south && p.south && (
              <motion.path
                className="fill-background"
                stroke="var(--stroke)"
                strokeLinejoin="round"
                variants={{ normal: { d: n.south }, pressed: { d: p.south } }}
                transition={transition}
              />
            )}
            <motion.path
              className="fill-background"
              variants={{ normal: { d: n.top }, pressed: { d: p.top } }}
              transition={transition}
            />
            <motion.path
              fill={`url(#${ids.pattern})`}
              variants={{ normal: { d: n.top }, pressed: { d: p.top } }}
              transition={transition}
            />
            {n.edges && (
              <>
                <motion.path
                  stroke="var(--stroke)"
                  variants={{ normal: { d: n.edges }, pressed: { d: p.edges } }}
                  transition={transition}
                />
                <motion.path
                  stroke={`url(#${ids.gradient})`}
                  variants={{ normal: { d: n.edges }, pressed: { d: p.edges } }}
                  transition={transition}
                />
              </>
            )}
          </g>
        )
      })}

      <g
        className="pointer-events-none text-dimension max-sm:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <path d={`M${ANGLE_VERTEX.x} ${ANGLE_VERTEX.y}H${ANGLE_START.x + 12}`} />
        <path
          d={`M${ANGLE_START.x} ${ANGLE_START.y}A${ANGLE_RADIUS} ${ANGLE_RADIUS} 0 0 1 ${ANGLE_END.x} ${ANGLE_END.y}`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_START.x} ${ANGLE_START.y}) rotate(90)`}
        />
        <path
          className="fill-background"
          d={ANGLE_ARROW}
          transform={`translate(${ANGLE_END.x} ${ANGLE_END.y}) rotate(-60)`}
        />
        <text
          className="fill-dimension-foreground font-mono select-none"
          x={ANGLE_LABEL.x}
          y={ANGLE_LABEL.y}
          stroke="none"
          fontSize="12"
          textAnchor="middle"
          dominantBaseline="central"
        >
          30°
        </text>
      </g>
    </motion.svg>
  )
}
