import type { Config } from "../getConfig.ts"

/**
 * The access level a user has to a folder based on the folder's configured roles.
 *
 * - `write`: the user may read and write documents in the folder
 * - `read`: the user may read documents in the folder
 * - `none`: the user may only see documents that are public or explicitly shared
 */
export type FolderAccess = "write" | "read" | "none"

/**
 * Determines the access level a user has to a folder.
 *
 * Write access implies read access (see `NOTES.md`). Per-document permissions
 * and public tags are not considered here, as they apply to single documents.
 *
 * @param folder the folder (its `read` and `write` roles)
 * @param roles the user's roles
 * @returns the user's access level for the folder
 */
export function getFolderAccess(
  folder: Pick<Config["folders"][number], "read" | "write">,
  roles: string[],
): FolderAccess {
  if (folder.write.some((role) => roles.includes(role))) {
    return "write"
  }
  if (folder.read.some((role) => roles.includes(role))) {
    return "read"
  }
  return "none"
}
