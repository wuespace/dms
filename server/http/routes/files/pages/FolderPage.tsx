import type { Context } from "@hono/hono"
import type { WithConfigEnv } from "../../../middleware/with-config.ts"
import type { WithUserEnv } from "../../../middleware/with-user.tsx"
import type { WithDBEnv } from "../../../middleware/with-db.ts"
import type { WithFolderEnv } from "../middleware/with-folder.ts"
import { t } from "@wuespace/honolate"
import { AccessNotification } from "../../../components/AccessNotification.tsx"
import { FolderHeader } from "../../../components/folder/FolderHeader.tsx"
import { RegisterList } from "../../../components/folder/RegisterList.tsx"
import {
  type ArchivedDocument,
  ArchivedDocumentModel,
} from "../../../../model/documents/ArchivedDocument.ts"
import { asnPrefixQuery } from "../asn-prefix-query.ts"
import { fetchDocumentsError } from "../fetch-documents-error.ts"
import { INLINE_DOCUMENT_LIMIT } from "../inline-documents.ts"
import { FolderInlineDocuments } from "../components/FolderInlineDocuments.tsx"
import { FileCabinetLayout } from "../components/FileCabinetLayout.tsx"

/**
 * A folder: header with access information and the list of its registers.
 * Expects the `withDB` and `withFolder` middleware.
 */
export async function FolderPage(
  c: Context<WithConfigEnv & WithUserEnv & WithDBEnv & WithFolderEnv>,
) {
  const { config, folder, user, hasReadAccess, hasReadWriteAccess } = c.var
  const docsRepo = new ArchivedDocumentModel(c.var.db, user, config)
  const query = asnPrefixQuery(folder.prefix, config)
  const [count, countError] = await docsRepo.count(query)
  if (countError) throw fetchDocumentsError(countError)
  let docs: ArchivedDocument[] = []
  if (count > 0 && count <= INLINE_DOCUMENT_LIMIT) {
    const [found, getError] = await docsRepo.get(query)
    if (getError) throw fetchDocumentsError(getError)
    docs = found
  }
  return c.render(
    <FileCabinetLayout>
      <title>{t`${folder.label} - WüSpace DMS`}</title>
      <FolderHeader
        folder={folder}
        asnPrefix={config.asnPrefix}
        roles={user.roles}
      />
      {!hasReadAccess && !hasReadWriteAccess && (
        <AccessNotification
          hasReadAccess={hasReadAccess}
          hasReadWriteAccess={hasReadWriteAccess}
        />
      )}
      <h3 class="heading">{t`Registers`}</h3>
      <RegisterList
        asnPrefix={config.asnPrefix}
        folderPrefix={folder.prefix}
        registers={folder.registers}
      />
      <FolderInlineDocuments
        count={count}
        docs={docs}
        folderPrefix={folder.prefix}
        asnPrefix={config.asnPrefix}
      />
    </FileCabinetLayout>,
  )
}
