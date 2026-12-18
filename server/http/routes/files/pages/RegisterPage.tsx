import type { Context } from "@hono/hono"
import type { WithConfigEnv } from "../../../middleware/with-config.ts"
import type { WithUserEnv } from "../../../middleware/with-user.tsx"
import type { WithDBEnv } from "../../../middleware/with-db.ts"
import type { WithFolderEnv } from "../middleware/with-folder.ts"
import type { WithRegisterEnv } from "../middleware/with-register.ts"
import { t } from "@wuespace/honolate"
import { AccessNotification } from "../../../components/AccessNotification.tsx"
import { asnPrefixQuery } from "../asn-prefix-query.ts"
import { fetchDocumentsError } from "../fetch-documents-error.ts"
import { ArchivedDocumentModel } from "../../../../model/documents/ArchivedDocument.ts"
import { FileCabinetLayout } from "../components/FileCabinetLayout.tsx"
import { DocumentSection } from "../components/DocumentSection.tsx"
import { SubpageHeader } from "../components/SubpageHeader.tsx"

/**
 * The documents of a register. Expects the `withDB`, `withFolder`, and
 * `withRegister` middleware.
 */
export async function RegisterPage(
  c: Context<
    WithConfigEnv & WithUserEnv & WithDBEnv & WithFolderEnv & WithRegisterEnv
  >,
) {
  const {
    config,
    folder,
    registerLabel,
    folderPrefix,
    hasReadAccess,
    hasReadWriteAccess,
  } = c.var
  const archivedDocsRepo = new ArchivedDocumentModel(
    c.var.db,
    c.var.user,
    config,
  )
  const [docs, getDocsError] = await archivedDocsRepo.get(
    asnPrefixQuery(folderPrefix, config, folder.prefix),
  )
  if (getDocsError) throw fetchDocumentsError(getDocsError)
  return c.render(
    <FileCabinetLayout>
      <title>{t`${registerLabel} - WüSpace DMS`}</title>
      <SubpageHeader
        folder={folder}
        title={registerLabel}
        number={`${config.asnPrefix} ${folderPrefix} XXX`}
      />
      {!hasReadAccess && !hasReadWriteAccess && (
        <AccessNotification
          hasReadAccess={hasReadAccess}
          hasReadWriteAccess={hasReadWriteAccess}
        />
      )}
      <DocumentSection
        docs={docs}
        asnPrefix={config.asnPrefix}
        emptyMessage={t`There are no documents in this register you have access to.`}
      />
    </FileCabinetLayout>,
  )
}
