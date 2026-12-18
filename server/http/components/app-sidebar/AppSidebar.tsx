import { useRequestContext } from "@hono/hono/jsx-renderer"
import { t } from "@wuespace/honolate"
import type { Config } from "../../../getConfig.ts"
import type { User } from "../../../model/user.ts"
import { FolderList } from "./FolderList.tsx"
import { SidebarAction } from "./SidebarAction.tsx"

/**
 * The application's sidebar: quick actions on top, followed by the always
 * visible list of folders of the file cabinet.
 *
 * Renders without the folder list if the configuration isn't available
 * (e.g. on some error pages).
 */
export function AppSidebar() {
  const context = useRequestContext()
  const path = context.req.path
  const config = context.var.config as Config | undefined
  const user = context.var.user as User | undefined

  return (
    <aside class="app-sidebar">
      <div class="app-sidebar__actions">
        <SidebarAction
          href="/"
          icon="user"
          label={t`Profile`}
          active={path === "/"}
        />
        <SidebarAction
          href="/search"
          icon="search"
          label={t`Search`}
          active={path.startsWith("/search")}
        />
        <SidebarAction
          href="/upload"
          icon="upload"
          label={t`Upload`}
          active={path.startsWith("/upload")}
        />
        <SidebarAction
          href="/inbox"
          icon="inbox"
          label={t`Inbox`}
          active={path.startsWith("/inbox")}
        >
          <span
            className="tag is-rounded inbox-counter"
            hx-get="/inbox/count"
            hx-trigger="load, every 10s"
          >
            -
          </span>
        </SidebarAction>
      </div>
      {config && (
        <FolderList
          config={config}
          roles={user?.roles ?? []}
          activePrefix={/^\/files\/([^/]+)/.exec(path)?.[1]}
          isCabinetActive={path === "/files" || path === "/files/"}
        />
      )}
    </aside>
  )
}
