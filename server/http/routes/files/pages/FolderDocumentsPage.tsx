import type { Context } from "@hono/hono"
import type { WithConfigEnv } from "../../../middleware/with-config.ts"
import type { WithUserEnv } from "../../../middleware/with-user.tsx"
import type { WithDBEnv } from "../../../middleware/with-db.ts"
import type { WithFolderEnv } from "../middleware/with-folder.ts"
import { t } from "@wuespace/honolate"
import { AccessNotification } from "../../../components/AccessNotification.tsx"
import { asnPrefixQuery } from "../asn-prefix-query.ts"
import { fetchDocumentsError } from "../fetch-documents-error.ts"
import { ArchivedDocumentModel } from "../../../../model/documents/ArchivedDocument.ts"
import { FileCabinetLayout } from "../components/FileCabinetLayout.tsx"
import { DocumentSection } from "../components/DocumentSection.tsx"
import { SubpageHeader } from "../components/SubpageHeader.tsx"

/**
 * All documents of a folder across all of its registers.
 * Expects the `withDB` and `withFolder` middleware.
 */
export async function FolderDocumentsPage(
  c: Context<WithConfigEnv & WithUserEnv & WithDBEnv & WithFolderEnv>,
) {
  const { config, folder, hasReadAccess, hasReadWriteAccess } = c.var
  const archivedDocsRepo = new ArchivedDocumentModel(
    c.var.db,
    c.var.user,
    config,
  )
  const [docs, getDocsError] = await archivedDocsRepo.get(
    asnPrefixQuery(folder.prefix, config),
  )
  if (getDocsError) throw fetchDocumentsError(getDocsError)
  return c.render(
    <FileCabinetLayout>
      <title>{t`All documents - ${folder.label} - WüSpace DMS`}</title>
      <SubpageHeader
        folder={folder}
        title={t`All documents`}
        number={`${config.asnPrefix} ${folder.prefix}X XXX`}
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
        emptyMessage={t`There are no documents in this folder you have access to.`}
      />
    </FileCabinetLayout>,
  )
}
