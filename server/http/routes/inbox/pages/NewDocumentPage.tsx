import { t } from "@wuespace/honolate"
import type { InboxDocument } from "../../../../model/documents/InboxDocument.ts"
import { GenerateNumbersStep } from "../components/GenerateNumbersStep.tsx"
import { InboxStep } from "../components/InboxStep.tsx"
import { inboxStepNumber } from "../inbox-step.ts"
import { UploadStep } from "../components/UploadStep.tsx"

/**
 * The "New document" page: generate numbers, upload files, process the inbox.
 */
export function NewDocumentPage(
  { asnPrefix, asnGeneratorUrl, inboxDocuments }: {
    asnPrefix: string
    asnGeneratorUrl?: string
    inboxDocuments: InboxDocument[]
  },
) {
  const inboxStep = inboxStepNumber({ asnGeneratorUrl })
  const uploadStep = inboxStep - 1
  return (
    <div class="section new-document">
      <title>{t`New document - WüSpace DMS`}</title>
      <h1 class="title is-3">{t`New document`}</h1>
      {asnGeneratorUrl && (
        <GenerateNumbersStep
          asnPrefix={asnPrefix}
          generatorUrl={asnGeneratorUrl}
        />
      )}
      <UploadStep step={uploadStep} />
      <InboxStep
        step={inboxStep}
        documents={inboxDocuments}
        asnPrefix={asnPrefix}
      />
    </div>
  )
}
