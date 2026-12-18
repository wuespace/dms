/**
 * Creates the pattern matching ASNs of a folder: prefix, one of the registers,
 * then the document number.
 *
 * @param prefix the literal folder prefix
 * @param registers the register keys of the folder
 * @param excludedPrefixes literal prefixes of other folders that own their
 * numbers by longest match (e.g. `91` for folder `9`). ASNs starting with one
 * of them are not matched.
 */
export function getASNPrefixPattern(
  prefix: string,
  registers: string[] = [],
  excludedPrefixes: string[] = [],
): RegExp {
  const exclusion = excludedPrefixes.length > 0
    ? `(?!(?:${excludedPrefixes.join("|")}))`
    : ""
  return new RegExp(`^${exclusion}${prefix}[${registers.join("")}]\\d+$`)
}
