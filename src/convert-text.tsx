'use client'

import { useEffect, useRef, useState } from "react"

const data = ['5 miles', '8 kilometers', '26,400 feet']

const ROW_HEIGHT = 24 // px, matches h-6 on each row

export default function ConvertText() {
    const [index, setIndex] = useState(0)
    const [width, setWidth] = useState<number | undefined>(undefined)
    const measureRef = useRef<HTMLSpanElement>(null)

    const activeLabel = data[index % data.length]

    useEffect(() => {
        const el = measureRef.current
        if (!el) return

        const updateWidth = () => {
            setWidth(el.getBoundingClientRect().width)
        }

        updateWidth()

        const observer = new ResizeObserver(updateWidth)
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    // Keep only a small window of rows in the DOM (previous, current, next)
    // Mounting `index + 1` ahead of time lets the incoming label fade in smoothly.
    const start = Math.max(0, index - 2)
    const visibleIndices = Array.from(
        { length: index + 2 - start },
        (_, offset) => start + offset
    )

    return (
        <button
            type="button"
            className="group relative -my-0.5 inline-block cursor-pointer select-none rounded bg-gray-200/80 px-1.5 py-0.5 align-bottom transition-[transform,background-color] duration-150 ease-out hover:bg-gray-200 active:scale-[0.97] motion-reduce:transition-none"
            onClick={() => setIndex((prev) => prev + 1)}
        >
            <svg
                className="pointer-events-none absolute bottom-full left-1/2 mb-0.5 h-3.5 w-3.5 -translate-x-1/2 text-gray-500 transition-[transform,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:text-gray-700 motion-reduce:transition-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 19V5" />
                <path d="m5 12 7-7 7 7" />
            </svg>

            {/* Window: clips vertically and smoothly animates width */}
            <span
                className="relative block h-6 overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                style={width !== undefined ? { width } : undefined}
            >
                {/* Invisible sizer: preserves natural width on SSR & measures active text */}
                <span
                    ref={measureRef}
                    aria-hidden="true"
                    className="invisible block h-6 w-max whitespace-nowrap leading-6"
                >
                    {activeLabel}
                </span>

                {/* Strip: slides up one row per click */}
                <span
                    className="absolute inset-0 block transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                    style={{ transform: `translateY(${index * -ROW_HEIGHT}px)` }}
                >
                    {visibleIndices.map((i) => {
                        const isActive = i === index
                        return (
                            <span
                                key={i}
                                aria-hidden={!isActive}
                                className={`absolute left-0 flex h-6 items-center whitespace-nowrap leading-6 transition-[opacity,filter] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                                    isActive
                                        ? "opacity-100 blur-0 duration-300"
                                        : "opacity-0 blur-[2px] duration-150"
                                }`}
                                style={{ top: `${i * ROW_HEIGHT}px` }}
                            >
                                {data[i % data.length]}
                            </span>
                        )
                    })}
                </span>
            </span>
        </button>
    )
}