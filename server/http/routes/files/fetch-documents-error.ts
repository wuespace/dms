import { LocalizedHttpException, lt } from "@wuespace/honolate"

/** The exception thrown by the file pages when documents can't be loaded. */
export function fetchDocumentsError(cause: unknown) {
  return new LocalizedHttpException({
    status: 500,
    technicalMessage: "Error fetching documents",
    localizedTitle: lt`Error fetching documents`,
    localizedMessage:
      lt`An error occurred while fetching the documents. Please try again later or contact support.`,
    cause,
  })
}
