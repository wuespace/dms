import { jsx } from "@hono/hono/jsx"
import iconNodes from "@tabler/icons/tabler-nodes-outline.json" with {
  type: "json",
}
import { getLogger } from "../../log.ts"

/**
 * The icon used when no icon or an unknown icon name is given.
 */
export const DEFAULT_ICON = "folder"

type IconNode = [string, Record<string, string>]

const icons = iconNodes as unknown as Record<string, IconNode[]>
const warnedUnknownIcons = new Set<string>()

/**
 * Checks whether an icon with the given name exists.
 * @param name the name of a Tabler icon, e.g. `coins`
 */
export function isKnownIcon(name: string): boolean {
  return Object.hasOwn(icons, name)
}

/**
 * Returns the SVG nodes of an icon, falling back to {@link DEFAULT_ICON}
 * (and logging a warning once) for unknown icon names.
 */
function getIconNodes(name: string): IconNode[] {
  if (isKnownIcon(name)) {
    return icons[name]
  }
  if (!warnedUnknownIcons.has(name)) {
    warnedUnknownIcons.add(name)
    getLogger("icon").withMetadata({ name, fallback: DEFAULT_ICON }).warn(
      "Unknown icon name. Using fallback icon. See https://tabler.io/icons for valid names.",
    )
  }
  return icons[DEFAULT_ICON]
}

/**
 * Renders an outline icon from the Tabler icon set (https://tabler.io/icons)
 * as an inline SVG on the server.
 *
 * The icon inherits the current text color and is hidden from assistive
 * technology, as it is purely decorative. Size it via CSS (`width`/`height`)
 * or the `size` prop.
 *
 * Props:
 * - name: the Tabler icon name, e.g. `coins`. Unknown names fall back to {@link DEFAULT_ICON}.
 * - size: optional width and height in pixels (defaults to `1em` via CSS-friendly attributes)
 * - class: optional additional CSS class(es)
 */
export function Icon(
  { name, size, class: className }: {
    name?: string
    size?: number
    class?: string
  },
) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size ?? "1em"}
      height={size ?? "1em"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={className ? `tabler-icon ${className}` : "tabler-icon"}
      aria-hidden="true"
      focusable="false"
    >
      {getIconNodes(name ?? DEFAULT_ICON).map(([tag, attributes]) =>
        jsx(tag, attributes)
      )}
    </svg>
  )
}
