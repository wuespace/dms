import type { Config } from "../../../getConfig.ts"
import { getFolderEntries } from "../../../model/asn-configuration.ts"

/**
 * Mongo query matching all documents whose ASN starts with `prefix`, except
 * those belonging to another folder with a longer prefix (folder `9` next to
 * folder `91`).
 *
 * @param prefix the folder prefix, or folder + register prefix
 * @param config the application configuration
 * @param folderPrefix the (literal) prefix of the folder `prefix` belongs to
 */
export function asnPrefixQuery(
  prefix: string,
  config: Pick<Config, "folders">,
  folderPrefix = prefix,
) {
  const base = { asn: { $regex: `^${prefix}` } }
  const siblings = getFolderEntries(config)
    .map((f) => f.prefix)
    .filter((p) =>
      p !== folderPrefix && p.startsWith(folderPrefix) &&
      (p.startsWith(prefix) || prefix.startsWith(p))
    )
  if (siblings.length === 0) return base
  return {
    $and: [
      base,
      ...siblings.map((p) => ({ asn: { $not: new RegExp(`^${p}`) } })),
    ],
  }
}
