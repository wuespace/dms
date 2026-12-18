import { DocumentCard } from "../../../components/DocumentCard.tsx"
import { DocumentGrid } from "../../../components/DocumentGrid.tsx"
import { DocumentGridLayoutSelector } from "../../../components/DocumentGridLayoutSelector.tsx"
import type { ArchivedDocument } from "../../../../model/documents/ArchivedDocument.ts"

/** A grid of document cards with the layout selector. */
export function DocumentSection(
  { docs, asnPrefix, emptyMessage }: {
    docs: ArchivedDocument[]
    asnPrefix: string
    emptyMessage: string
  },
) {
  return (
    <>
      <DocumentGrid noDocumentsFoundMessage={emptyMessage}>
        {/* DocumentGrid shows the empty message only for falsy children */}
        {docs.length
          ? docs.map((doc) => (
            <DocumentCard
              doc={doc}
              asnPrefix={asnPrefix}
              href="/archived/:asn"
            />
          ))
          : undefined}
      </DocumentGrid>
      {!!docs.length && <DocumentGridLayoutSelector />}
    </>
  )
}
