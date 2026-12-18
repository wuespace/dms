import { classNames } from "../classNames.ts"
import { t } from "@wuespace/honolate"
import { getFolderAccess } from "../../../auth/getFolderAccess.ts"
import type { Config } from "../../../getConfig.ts"
import { getFolderEntries } from "../../../model/asn-configuration.ts"
import { Icon } from "../Icon.tsx"

/**
 * The list of all folders of the file cabinet with their icon, number, and label.
 * Folders the user has no access to are visually muted.
 */
export function FolderList(
  { config, roles, activePrefix, isCabinetActive }: {
    config: Config
    roles: string[]
    activePrefix?: string
    isCabinetActive: boolean
  },
) {
  return (
    <nav aria-label={t`File Cabinet`}>
      <a
        href="/files"
        class={classNames(
          "app-sidebar__heading",
          isCabinetActive && "is-active",
        )}
        aria-current={isCabinetActive ? "page" : undefined}
      >
        {t`File Cabinet`}
      </a>
      <ul class="folder-list">
        {getFolderEntries(config).map((folder) => {
          const active = folder.prefix === activePrefix
          const access = getFolderAccess(folder, roles)
          return (
            <li key={folder.prefix}>
              <a
                href={`/files/${folder.prefix}`}
                title={folder.label}
                class={classNames(
                  "folder-list__item",
                  active && "is-active",
                  access === "none" && "has-no-access",
                )}
                aria-current={active ? "page" : undefined}
              >
                <span class="folder-list__icon">
                  <Icon name={folder.icon} />
                </span>
                <span class="folder-list__text">
                  <span class="folder-list__number">
                    {config.asnPrefix} {folder.prefix}X XXX
                  </span>
                  <span class="folder-list__label">{folder.label}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
