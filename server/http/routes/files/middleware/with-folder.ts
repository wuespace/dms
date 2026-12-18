import { createMiddleware } from "@hono/hono/factory"
import { routePath } from "@hono/hono/route"
import { LocalizedHttpException, lt } from "@wuespace/honolate"
import type { Config } from "../../../../getConfig.ts"

/** Context variables set by {@link withFolder}. */
export type WithFolderEnv = {
  Variables: {
    readonly folder: Config["folders"][number]
    readonly hasReadAccess: boolean
    readonly hasReadWriteAccess: boolean
  }
}

/**
 * Resolves the `:folder` route parameter to a configured folder and
 * determines the user's access to it.
 */
export const withFolder = createMiddleware<
  WithFolderEnv & {
    Variables: {
      readonly config?: Config
      readonly user?: { roles: string[] }
    }
  }
>(async (c, next) => {
  if (!c.var.config) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "Configuration not loaded, but required for withFolder middleware",
    })
  }

  if (!c.var.user) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "User not loaded, but required for withFolder middleware",
    })
  }

  const folders = c.var.config.folders
  const folderId = c.req.param("folder")

  if (!folderId) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "No :folder parameter is present in the route, but required in withFolder middleware.",
      cause: { routePath: routePath(c) },
    })
  }
  const folder = folders.find(
    (n) => (new RegExp(`^${n.prefix}$`).test(folderId)),
  )

  if (!folder) {
    throw new LocalizedHttpException({
      status: 404,
      technicalMessage: "Folder not found",
      localizedTitle: lt`Folder not found`,
      localizedMessage:
        lt`The requested folder ${folderId} could not be found.`,
      cause: { folder, folders },
    })
  }
  c.set("folder", { ...folder, prefix: folderId })
  const userRoles = c.var.user.roles
  c.set(
    "hasReadAccess",
    folder.read.some((role) => userRoles.includes(role)),
  )
  c.set(
    "hasReadWriteAccess",
    folder.write.some((role) => userRoles.includes(role)),
  )

  await next()
})
