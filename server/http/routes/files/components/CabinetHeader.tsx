import { t } from "@wuespace/honolate"

/**
 * The introduction at the top of the File Cabinet index.
 */
export function CabinetHeader({ asnPrefix }: { asnPrefix: string }) {
  return (
    <header>
      <h1 class="title is-2">{t`File Cabinet`}</h1>
      <p class="subtitle is-4">
        {t`Documents sorted by their ${asnPrefix} number`}
      </p>
      <p class="block">
        {t`Here you can see all your archived documents, sorted by their ${asnPrefix} number.`}
      </p>
    </header>
  )
}
