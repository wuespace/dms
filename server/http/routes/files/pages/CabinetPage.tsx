import type { Context } from "@hono/hono"
import type { WithConfigEnv } from "../../../middleware/with-config.ts"
import type { WithUserEnv } from "../../../middleware/with-user.tsx"
import { t } from "@wuespace/honolate"
import { CabinetHeader } from "../components/CabinetHeader.tsx"
import { FileCabinetLayout } from "../components/FileCabinetLayout.tsx"

/**
 * The file cabinet index. The folders themselves are listed in the sidebar.
 */
export function CabinetPage(c: Context<WithConfigEnv & WithUserEnv>) {
  return c.render(
    <FileCabinetLayout>
      <title>{t`File Cabinet - WüSpace DMS`}</title>
      <CabinetHeader asnPrefix={c.var.config.asnPrefix} />
      <p class="has-text-grey">
        {t`Choose a folder on the left to see its registers.`}
      </p>
    </FileCabinetLayout>,
  )
}
