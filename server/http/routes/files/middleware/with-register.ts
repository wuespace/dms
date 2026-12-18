import { createMiddleware } from "@hono/hono/factory"
import { routePath } from "@hono/hono/route"
import { LocalizedHttpException, lt } from "@wuespace/honolate"
import type { Config } from "../../../../getConfig.ts"

/** Context variables set by {@link withRegister}. */
export type WithRegisterEnv = {
  Variables: {
    readonly registerLabel: string
    readonly registerPrefix: string
    readonly folderPrefix: string
  }
}

/**
 * Resolves the `:register` route parameter to a register of the current folder.
 */
export const withRegister = createMiddleware<
  WithRegisterEnv & {
    Variables: {
      readonly config?: Config
      readonly folder?: Config["folders"][number]
    }
  }
>(async (c, next) => {
  if (!c.var.config) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "Configuration not loaded, but required for withRegister middleware",
    })
  }

  if (!c.var.folder) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "Folder not loaded, but required for withRegister middleware",
    })
  }

  const registerPrefix = c.req.param("register")

  if (!registerPrefix) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage:
        "No :register parameter is present in the route, but required in withRegister middleware.",
      cause: { routePath: routePath(c) },
    })
  }

  const register = c.var.folder.registers[registerPrefix]

  if (!register) {
    throw new LocalizedHttpException({
      status: 404,
      technicalMessage: "Register not found",
      localizedTitle: lt`Register not found`,
      localizedMessage:
        lt`The requested register ${registerPrefix} could not be found in the folder.`,
      cause: { registerPrefix, folder: c.var.folder },
    })
  }

  c.set("registerLabel", register)
  c.set("registerPrefix", registerPrefix)
  c.set("folderPrefix", c.var.folder.prefix + registerPrefix)

  await next()
})
