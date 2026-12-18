/**
 * Checks whether a folder's registers should be displayed in a compact form:
 * the folder has more than one register and all registers share the same label
 * (as in the generic folders).
 *
 * @param registers the registers of a folder (register key => label)
 */
export function hasIdenticalRegisterLabels(
  registers: Record<string, string>,
): boolean {
  const labels = Object.values(registers)
  return labels.length > 1 && labels.every((label) => label === labels[0])
}
