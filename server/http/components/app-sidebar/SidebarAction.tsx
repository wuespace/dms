import { classNames } from "../classNames.ts"
import { Icon } from "../Icon.tsx"

/**
 * A quick action button (icon above label) in the sidebar.
 */
export function SidebarAction(
  { href, icon, label, active, wide, children }: {
    href: string
    icon: string
    label: string
    active: boolean
    wide?: boolean
    children?: unknown
  },
) {
  return (
    <a
      href={href}
      class={classNames(
        "app-sidebar__action",
        active && "is-active",
        wide && "app-sidebar__action--wide",
      )}
      aria-current={active ? "page" : undefined}
    >
      <Icon name={icon} />
      <span class="app-sidebar__action-label">{label}</span>
      {children}
    </a>
  )
}
