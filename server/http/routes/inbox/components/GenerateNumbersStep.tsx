import { t } from "@wuespace/honolate"
import { Icon } from "../../../components/Icon.tsx"
import { StepSection } from "./StepSection.tsx"

/**
 * Step 1: link to the external document number generator.
 */
export function GenerateNumbersStep(
  { asnPrefix, generatorUrl }: { asnPrefix: string; generatorUrl: string },
) {
  return (
    <StepSection step={1} title={t`Generate ${asnPrefix} numbers`}>
      <div class="new-document__box">
        <p class="block">
          {t`Before you can archive documents using the DMS, you need to generate unique document numbers for them. Follow this link to generate some.`}
        </p>
        <a class="button" href={generatorUrl} target="_blank" rel="noopener">
          <span class="icon">
            <Icon name="external-link" />
          </span>
          <span>{t`Generate numbers`}</span>
        </a>
      </div>
    </StepSection>
  )
}
