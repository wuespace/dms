import { t } from "@wuespace/honolate"
import type { InboxDocument } from "../../../../model/documents/InboxDocument.ts"
import { DocumentCard } from "../../../components/DocumentCard.tsx"
import { DocumentGrid } from "../../../components/DocumentGrid.tsx"
import { DocumentGridLayoutSelector } from "../../../components/DocumentGridLayoutSelector.tsx"
import { StepSection } from "./StepSection.tsx"

/**
 * Step 3: the documents waiting in the inbox to be archived.
 */
export function InboxStep(
  { step, documents, asnPrefix }: {
    step: number
    documents: InboxDocument[]
    asnPrefix: string
  },
) {
  return (
    <StepSection
      id="inbox-step"
      attrs={{
        "data-count": documents.length,
        "hx-get": "/inbox/list",
        "hx-trigger": "inbox-changed from:body",
        "hx-swap": "outerHTML",
      }}
      step={step}
      title={t`Inbox`}
      badge={<span class="tag is-rounded">{documents.length}</span>}
    >
      <DocumentGrid
        noDocumentsFoundMessage={t`There are no documents in your inbox. Upload some files to get started or wait for uploaded files to finish processing.`}
      >
        {documents.map((doc) => (
          <DocumentCard
            doc={doc}
            asnPrefix={asnPrefix}
            href={`/inbox/${doc.id}`}
          />
        ))}
      </DocumentGrid>
      {!!documents.length && <DocumentGridLayoutSelector />}
    </StepSection>
  )
}
