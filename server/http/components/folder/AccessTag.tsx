import { classNames } from "../classNames.ts"
import { t } from "@wuespace/honolate"
import type { FolderAccess } from "../../../auth/getFolderAccess.ts"
import { AccessList } from "../AccessList.tsx"
import { Icon } from "../Icon.tsx"

/**
 * A tag showing the user's access level to a folder. It doubles as the
 * trigger of a popover listing the roles granting access, which opens on
 * hover and keyboard focus (CSS only).
 */
export function AccessTag(
  { access, readRoles, writeRoles, userRoles, popoverId }: {
    popoverId: string
    access: FolderAccess
    readRoles: string[]
    writeRoles: string[]
    userRoles: string[]
  },
) {
  return (
    <div class="access-tag">
      <button
        type="button"
        class={classNames(
          "tag",
          "access-tag__trigger",
          `access-tag__trigger--${access}`,
        )}
        aria-describedby={popoverId}
        title={t`Show access roles`}
      >
        <span class="icon is-small">
          <Icon name={access === "none" ? "lock" : "key"} />
        </span>
        <span>
          {access === "write"
            ? t`Read and write access`
            : access === "read"
            ? t`Read access`
            : t`No access`}
        </span>
      </button>
      <div id={popoverId} class="access-tag__popover" role="tooltip">
        <AccessList
          readOnlyRoles={readRoles}
          readWriteRoles={writeRoles}
          ownRoles={userRoles}
        />
      </div>
    </div>
  )
}
