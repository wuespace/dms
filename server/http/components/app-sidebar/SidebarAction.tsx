import { cx } from "@hono/hono/css"
import { Icon } from "../Icon.tsx"

/**
 * A quick action button (icon above label) in the sidebar.
 */
export function SidebarAction(
  { href, icon, label, active, children }: {
    href: string
    icon: string
    label: string
    active: boolean
    children?: unknown
  },
) {
  return (
    <a
      href={href}
      class={cx("app-sidebar__action", active && "is-active")}
      aria-current={active ? "page" : undefined}
    >
      <Icon name={icon} />
      <span class="app-sidebar__action-label">{label}</span>
      {children}
    </a>
  )
}
