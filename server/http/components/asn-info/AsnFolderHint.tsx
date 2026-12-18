import { getFolderAccess } from "../../../auth/getFolderAccess.ts"
import type { AsnLocation } from "../../../model/asn-configuration.ts"
import { AccessTag } from "../folder/AccessTag.tsx"
import { Icon } from "../Icon.tsx"

/**
 * A compact two-line hint showing the folder (and register) a document
 * number belongs to, plus the user's access to that folder.
 */
export function AsnFolderHint(
  { location, asnPrefix, roles }: {
    location: AsnLocation
    asnPrefix: string
    roles: string[]
  },
) {
  const { folder, register } = location
  const registerText = register &&
    `${asnPrefix} ${register.prefix} XXX · ${register.label}`
  return (
    <div class="asn-folder-hint">
      <div class="asn-folder-hint__folder">
        <span class="icon is-small">
          <Icon name={folder.icon} />
        </span>
        <span>{asnPrefix} {folder.prefix}X XXX · {folder.label}</span>
        <AccessTag
          access={getFolderAccess(folder, roles)}
          readRoles={folder.read}
          writeRoles={folder.write}
          userRoles={roles}
          popoverId={`asn-hint-access-roles-${folder.prefix}`}
        />
      </div>
      {registerText && (
        <div class="asn-folder-hint__register" title={registerText}>
          {registerText}
        </div>
      )}
    </div>
  )
}
