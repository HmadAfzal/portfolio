"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

const WORDMARK = "Hammad"
const CELL = 40

// 5x7 pixel font, one byte per column (bit 0 = top row).
const FONT: Record<string, number[]> = {
  H: [0x7f, 0x08, 0x08, 0x08, 0x7f],
  a: [0x20, 0x54, 0x54, 0x54, 0x78],
  m: [0x7c, 0x04, 0x7c, 0x04, 0x7c],
  d: [0x38, 0x44, 0x44, 0x48, 0x7f],
}

const pixels = new Set<string>()
;[...WORDMARK].forEach((ch, i) => {
  FONT[ch]?.forEach((bits, col) => {
    for (let row = 0; row < 7; row++) {
      if (bits & (1 << row)) pixels.add(`${i * 6 + col},${row}`)
    }
  })
})
const has = (x: number, y: number) => pixels.has(`${x},${y}`)

let glyphPath = ""
let outlinePath = ""
pixels.forEach((key) => {
  const [x, y] = key.split(",").map(Number)
  const x0 = 1 + x * CELL
  const y0 = 1 + y * CELL
  const x1 = x0 + CELL
  const y1 = y0 + CELL
  glyphPath += `M${x0} ${y0}H${x1}V${y1}H${x0}Z`
  if (!has(x, y - 1)) outlinePath += `M${x0} ${y0}H${x1}`
  if (!has(x, y + 1)) outlinePath += `M${x0} ${y1}H${x1}`
  if (!has(x - 1, y)) outlinePath += `M${x0} ${y0}V${y1}`
  if (!has(x + 1, y)) outlinePath += `M${x1} ${y0}V${y1}`
})

const COLS = WORDMARK.length * 6 - 1
const VIEWBOX_WIDTH = COLS * CELL + 2
const VIEWBOX_HEIGHT = 7 * CELL + 2

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full items-center justify-center">
            <svg
              className="mx-auto size-full max-w-4xl"
              viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <use href="#logotype-glyphs" fill="url(#logotype-hatch)" />
              {/* Clears the hatch under the translucent outline, below the
                  gradient so it still paints solid on hover. */}
              <use href="#logotype-outline" className="stroke-background" />
              <use href="#logotype-glyphs" fill="url(#logotype-gradient)" />
              <use href="#logotype-outline" className="stroke-foreground/10" />
              <defs>
                <path id="logotype-glyphs" d={glyphPath} />

                <path
                  id="logotype-outline"
                  d={outlinePath}
                  strokeWidth="2"
                />

                {/* Offset to the 32-unit glyph grid so the hatch meets every
                    corner the same way. */}
                <pattern
                  id="logotype-hatch"
                  x="1"
                  y="1"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    className="stroke-line"
                    d="M-1 1l2-2M0 8l8-8M7 9l2-2"
                    strokeWidth="1"
                  />
                </pattern>

                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="1"
                  x2={VIEWBOX_WIDTH / 2}
                  y2={VIEWBOX_HEIGHT * 1.6}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0.625"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          }}
          aria-hidden
        />
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Dimension ref={measureRef} className="relative mx-auto h-8 max-w-4xl">
      <DimensionExtensionLine className="top-1 bottom-0 left-0" />
      <DimensionExtensionLine className="top-1 right-0 bottom-0" />

      <DimensionLine className="absolute inset-x-0 bottom-0">
        {width}
      </DimensionLine>
    </Dimension>
  )
}
