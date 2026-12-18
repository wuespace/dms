import { t } from "@wuespace/honolate"
import type { FolderEntry } from "../../../model/asn-configuration.ts"
import { Icon } from "../Icon.tsx"
import { FolderMeta } from "./FolderMeta.tsx"

/**
 * Header of a folder page: icon, title and meta tags on the left, folder
 * actions on the right.
 */
export function FolderHeader(
  { folder, asnPrefix, roles }: {
    folder: FolderEntry
    asnPrefix: string
    roles: string[]
  },
) {
  return (
    <header class="folder-header">
      <span class="folder-header__icon">
        <Icon name={folder.icon} />
      </span>
      <div class="folder-header__text">
        <h2 class="title is-3">{folder.label}</h2>
        <FolderMeta folder={folder} asnPrefix={asnPrefix} roles={roles} />
      </div>
      <div class="folder-header__actions">
        <a class="button" href={`/files/${folder.prefix}/all`}>
          <span class="icon">
            <Icon name="files" />
          </span>
          <span>{t`Show all documents`}</span>
        </a>
      </div>
    </header>
  )
}
