/**
 * Whether the client's known inbox count is outdated.
 * Never triggers if the client did not send a (valid) count.
 */
export function shouldTriggerInboxChanged(
  known: string | undefined | null,
  current: number,
): boolean {
  if (known === undefined || known === null || known.trim() === "") return false
  const knownCount = Number(known)
  if (!Number.isInteger(knownCount)) return false
  return knownCount !== current
}
