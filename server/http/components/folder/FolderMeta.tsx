import { getFolderAccess } from "../../../auth/getFolderAccess.ts"
import type { FolderEntry } from "../../../model/asn-configuration.ts"
import { AccessTag } from "./AccessTag.tsx"

/**
 * The folder number and the user's access level as one tag group.
 */
export function FolderMeta(
  { folder, asnPrefix, roles }: {
    folder: FolderEntry
    asnPrefix: string
    roles: string[]
  },
) {
  return (
    <div class="tags has-addons are-medium folder-meta">
      <span class="tag">{asnPrefix} {folder.prefix}X XXX</span>
      <AccessTag
        access={getFolderAccess(folder, roles)}
        readRoles={folder.read}
        writeRoles={folder.write}
        userRoles={roles}
        popoverId={`access-roles-${folder.prefix}`}
      />
    </div>
  )
}
