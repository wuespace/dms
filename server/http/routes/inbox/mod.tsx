import { Hono } from "@hono/hono"
import { LocalizedHttpException, lt, t } from "@wuespace/honolate"
import { dismissInboxDocument } from "../../../document-lifecycle/inbox-dismiss.ts"
import { inboxToArchive } from "../../../document-lifecycle/inbox-to-archived.ts"
import { InboxDocumentModel } from "../../../model/documents/InboxDocument.ts"
import { ActionButton } from "../../components/ActionButton.tsx"
import { DocumentMetadataForm } from "../../components/DocumentMetadataForm.tsx"
import { WithPDFPreview } from "../../components/WithPDFPreview.tsx"
import { renderFragment } from "../../render-fragment.tsx"
import { withConfig } from "../../middleware/with-config.ts"
import { withDB } from "../../middleware/with-db.ts"
import { withUser } from "../../middleware/with-user.tsx"
import { archivedDocumentValidator } from "../../validators/archived-document.ts"
import { InboxStep } from "./components/InboxStep.tsx"
import { inboxStepNumber } from "./inbox-step.ts"
import { shouldTriggerInboxChanged } from "./inbox-changed.ts"
import { NewDocumentPage } from "./pages/NewDocumentPage.tsx"
import { UnprocessedDocumentModel } from "../../../model/documents/UnprocessedDocument.ts"

export const inboxRouter = new Hono()
  .use(withConfig, withDB, withUser)

inboxRouter.get("/", async (c) => {
  const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
  const [inboxDocuments, getInboxDocsError] = await inboxCollection.get()

  if (getInboxDocsError) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage: "Failed to get inbox documents",
      localizedTitle: lt`Failed to get inbox documents`,
      localizedMessage:
        lt`An error occurred while fetching the inbox documents. Please try again later or contact support.`,
      cause: getInboxDocsError,
    })
  }

  return c.render(
    <NewDocumentPage
      asnPrefix={c.var.config.asnPrefix}
      asnGeneratorUrl={c.var.config.asnGeneratorUrl}
      inboxDocuments={inboxDocuments}
    />,
  )
})

inboxRouter.get("/list", async (c) => {
  const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
  const [inboxDocuments, getInboxDocsError] = await inboxCollection.get()

  if (getInboxDocsError) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage: "Failed to get inbox documents",
      localizedTitle: lt`Failed to get inbox documents`,
      localizedMessage:
        lt`An error occurred while fetching the inbox documents. Please try again later or contact support.`,
      cause: getInboxDocsError,
    })
  }

  return renderFragment(
    c,
    <InboxStep
      step={inboxStepNumber(c.var.config)}
      documents={inboxDocuments}
      asnPrefix={c.var.config.asnPrefix}
    />,
  )
})

inboxRouter.get("/unprocessed", async (c) => {
  const unprocessedDocsCollection = new UnprocessedDocumentModel(
    c.var.db,
    c.var.user,
  )
  const [unprocessedDocuments, getUnprocessedDocsError] =
    await unprocessedDocsCollection.get({})

  if (getUnprocessedDocsError) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage: "Failed to get unprocessed documents",
      localizedTitle: lt`Failed to get unprocessed documents`,
      localizedMessage:
        lt`An error occurred while fetching the unprocessed documents. Please try again later or contact support.`,
      cause: getUnprocessedDocsError,
    })
  }

  const known = c.req.query("known")
  if (known !== undefined) {
    const [inboxCount] = await new InboxDocumentModel(c.var.db, c.var.user)
      .count()
    if (inboxCount !== null && shouldTriggerInboxChanged(known, inboxCount)) {
      c.header("HX-Trigger", "inbox-changed")
    }
  }

  if (unprocessedDocuments.length === 0) {
    return c.html("")
  }

  return renderFragment(
    c,
    <article class="notification mb-4 is-warning">
      <p>
        {t`${unprocessedDocuments.length} documents have been uploaded but not yet processed. They will be processed automatically in the background.`}
      </p>
    </article>,
  )
})

inboxRouter.get("/count", async (c) => {
  const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
  const [inboxCount, inboxCountError] = await inboxCollection.count()

  if (inboxCountError) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage: "Failed to get inbox count",
      localizedTitle: lt`Failed to get inbox count`,
      localizedMessage:
        lt`An error occurred while fetching the inbox count. Please try again later or contact support.`,
      cause: inboxCountError,
    })
  }

  return c.html(inboxCount.toString() || "-")
})

inboxRouter.get("/:id", async (c) => {
  const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
  const [inboxDocument, getInboxDocError] = await inboxCollection.getOne(
    c.req.param("id"),
  )
  if (getInboxDocError) {
    throw new LocalizedHttpException({
      status: 404,
      technicalMessage: "Failed to get inbox document",
      localizedTitle: lt`Failed to get inbox document`,
      localizedMessage:
        lt`The inbox document you are looking for does not exist or could not be found.`,
      cause: getInboxDocError,
    })
  }

  return c.render(
    <WithPDFPreview pdfSrc={inboxDocument.processedFilePath.substring(4)}>
      <title>{t`Inbox: ${inboxDocument.suggestedTitle} - WüSpace DMS`}</title>
      <div className="field">
        <ActionButton
          method="post"
          action={`/inbox/${inboxDocument.id}/discard`}
          color="danger"
          title={t`Discard this document and remove it from the inbox`}
          confirm={t`Are you sure you want to discard this document? This action cannot be undone.`}
        >
          {t`Discard this document`}
        </ActionButton>
      </div>
      <DocumentMetadataForm
        title={inboxDocument.suggestedTitle}
        asn={inboxDocument.suggestedASN}
        tags={inboxDocument.suggestedTags}
        content={inboxDocument.content}
        date={inboxDocument.date.toISOString().substring(0, 10)}
        action={`/inbox/${inboxDocument.id}`}
        asnGeneratorUrl={c.var.config.asnGeneratorUrl}
      />
    </WithPDFPreview>,
  )
})

inboxRouter.post(
  "/:id",
  archivedDocumentValidator,
  async (c) => {
    const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
    const [inboxDoc, getInboxDocError] = await inboxCollection.getOne(
      c.req.param("id") ?? "",
    )
    if (getInboxDocError) {
      throw new LocalizedHttpException({
        status: 404,
        technicalMessage: "Failed to get inbox document",
        localizedTitle: lt`Failed to get inbox document`,
        localizedMessage:
          lt`The inbox document you are looking for does not exist or could not be found.`,
        cause: getInboxDocError,
      })
    }

    const [archivedDocument, inboxToArchiveError] = await inboxToArchive(
      c.var.db,
      inboxDoc.id,
      c.req.valid("form"),
      c.var.user,
      c.var.config,
    )

    if (inboxToArchiveError) {
      throw new LocalizedHttpException({
        status: 500,
        technicalMessage: "Failed to archive document",
        localizedTitle: lt`Failed to archive document`,
        localizedMessage:
          lt`An error occurred while archiving the document. Please try again later or contact support.`,
        cause: inboxToArchiveError,
      })
    }

    return c.redirect(`/archived/${archivedDocument.asn}`)
  },
)

inboxRouter.post("/:id/discard", async (c) => {
  const inboxCollection = new InboxDocumentModel(c.var.db, c.var.user)
  const [inboxDoc, getInboxDocError] = await inboxCollection.getOne(
    c.req.param("id") ?? "",
  )
  if (getInboxDocError) {
    throw new LocalizedHttpException({
      status: 404,
      technicalMessage: "Failed to get inbox document to discard",
      localizedTitle: lt`Failed to discard inbox document`,
      localizedMessage:
        lt`The inbox document you are trying to discard does not exist or could not be found.`,
      cause: getInboxDocError,
    })
  }

  const [_, deleteError] = await dismissInboxDocument(
    c.var.db,
    inboxDoc.id,
    c.var.user,
  )
  if (deleteError) {
    throw new LocalizedHttpException({
      status: 500,
      technicalMessage: "Failed to discard inbox document",
      localizedTitle: lt`Failed to discard inbox document`,
      localizedMessage:
        lt`An error occurred while discarding the inbox document. Please try again later or contact support.`,
      cause: deleteError,
    })
  }

  return c.redirect("/inbox")
})
