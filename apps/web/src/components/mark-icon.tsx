import type { SVGProps } from "react"

/**
 * The project mark: the family's rounded frame, holding a small tree, one
 * node (the amber root), a drop, a sibling bus and two children, the same
 * shape the component draws. Kept in sync with `public/favicon.svg`,
 * `public/logo.svg` and `scripts/og-image.html`.
 */
export function MarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="6" y="10" width="52" height="44" rx="10" />
        <path d="M32 27 V32" />
        <path d="M21 39 V36 a4 4 0 0 1 4 -4 H39 a4 4 0 0 1 4 4 V39" />
      </g>
      <circle cx="32" cy="23.5" r="4.5" fill="var(--primary)" />
      <g fill="currentColor">
        <circle cx="21" cy="42" r="4.5" />
        <circle cx="43" cy="42" r="4.5" />
      </g>
    </svg>
  )
}
