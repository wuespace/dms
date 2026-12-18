import type { Config } from "../../../getConfig.ts"

/**
 * The step number of the inbox section: step 3 when the number generator
 * step is shown, otherwise step 2.
 */
export function inboxStepNumber(config: Pick<Config, "asnGeneratorUrl">) {
  return config.asnGeneratorUrl ? 3 : 2
}
