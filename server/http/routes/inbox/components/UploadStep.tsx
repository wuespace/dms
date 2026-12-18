import { t } from "@wuespace/honolate"
import { FileUpload } from "../../../components/FileUpload.tsx"
import { StepSection } from "./StepSection.tsx"

/**
 * Step 2: upload files and show the htmx notice about unprocessed documents.
 */
export function UploadStep({ step }: { step: number }) {
  return (
    <StepSection step={step} title={t`Upload`}>
      <FileUpload />
      <div
        // Placeholder div to load unprocessed document notifications via htmx
        hx-get="/inbox/unprocessed"
        hx-trigger="load, every 2s"
        hx-vals='js:{known: document.getElementById("inbox-step")?.dataset.count}'
        hx-swap="innerHTML"
      />
    </StepSection>
  )
}
