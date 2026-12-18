import { t } from "@wuespace/honolate"
import type { ArchivedDocument } from "../../../../model/documents/ArchivedDocument.ts"
import { INLINE_DOCUMENT_LIMIT } from "../inline-documents.ts"
import { DocumentSection } from "./DocumentSection.tsx"

/**
 * The documents part of a folder page: nothing for an empty folder, the
 * documents themselves for small folders, otherwise a link to all of them.
 * `docs` is only needed when `count` is within {@link INLINE_DOCUMENT_LIMIT}.
 */
export function FolderInlineDocuments(
  { count, docs, folderPrefix, asnPrefix }: {
    count: number
    docs: ArchivedDocument[]
    folderPrefix: string
    asnPrefix: string
  },
) {
  if (count === 0) return null
  if (count > INLINE_DOCUMENT_LIMIT) {
    return (
      <p class="folder-documents__summary">
        {t`${count} documents`}{" "}
        <a href={`/files/${folderPrefix}/all`}>{t`Show all documents`}</a>
      </p>
    )
  }
  return (
    <section class="folder-documents">
      <h3 class="heading">{t`Documents`} ({count})</h3>
      <DocumentSection
        docs={docs}
        asnPrefix={asnPrefix}
        emptyMessage={t`No documents found.`}
      />
    </section>
  )
}
