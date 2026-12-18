import { Config } from "../getConfig.ts"

/**
 * Returns a flattened array of register entries derived from the provided configuration.
 *
 * Traverses each folder (folder) in `config.folders` and, for every child entry in the folder's
 * `registers` object, produces a record that combines the folder prefix with the child key and preserves
 * references to the original folder and child register description.
 *
 * @param config - Configuration object containing a `folders` array. Each folder (folder) is expected
 *                 to have a `prefix: string` and `registers: Record<string, any>` (child value represents the
 *                 register description).
 *
 * @returns An array of objects with the following shape:
 * - prefix: string — concatenation of the folder `prefix` and the child key (`${folder.prefix}${childKey}`)
 * - register: any — the original child value from `folder.registers` (register description)
 * - folderPrefix: string — the folder's `prefix`
 * - registerPrefix: string — the child key (suffix used to build `prefix`)
 * - folder: any — the original folder object from `config.folders`
 *
 * @remarks
 * - The returned array preserves the iteration order of `config.folders` and the enumeration order of each
 *   folder's `registers`.
 */
export function getAllRegisters(config: Pick<Config, "folders">) {
  const result = []

  for (const folder of config.folders) {
    const { prefix, registers } = folder
    for (
      const [childPrefix, registerDescription] of Object.entries(registers)
    ) {
      result.push({
        prefix: `${prefix}${childPrefix}`,
        register: registerDescription,
        folderPrefix: prefix,
        registerPrefix: childPrefix,
        folder,
      })
    }
  }

  return result
}

/**
 * Retrieves register metadata that matches a given ASN.
 *
 * Searches the registers provided by the given configuration and returns the first register
 * whose `prefix` (interpreted as a regular expression anchored to the entire string) matches
 * the supplied `asn`.
 *
 * @param asn - The ASN to match. The register `prefix` is treated as a regex pattern and is tested
 *              against the entire ASN (anchors `^` and `$` are applied). Matching is case-sensitive.
 * @param config - Configuration used to obtain the list of registers (via `getAllRegisters`).
 *
 * @returns An object with the shape `{ prefix, register, folderPrefix, registerPrefix, folder }`
 *          for the first matching register, or `undefined` if no match is found.
 *
 * @remarks
 * - The function stops at the first successful match.
 * - Because `prefix` values are interpreted as regular expressions, ensure they are safe and
 *   properly escaped if they originate from untrusted input.
 */
export function getRegisterInformation(
  asn: string,
  config: Pick<Config, "folders">,
) {
  // Only registers of the folder the ASN belongs to (longest folder match).
  const matchedFolder = getFolderInformation(asn, config)
  if (!matchedFolder) return

  for (
    const { prefix, register, folderPrefix, registerPrefix, folder }
      of getAllRegisters(config)
  ) {
    if (folder === matchedFolder && new RegExp(`^${prefix}`).test(asn)) {
      return { prefix, register, folderPrefix, registerPrefix, folder }
    }
  }
}

/**
 * Returns the folder object (longest matching prefix wins) from the provided configuration whose prefix matches the start of the given ASN.
 *
 * The function iterates through `config.folders`,
 * testing each folder's `prefix` against `asn` using a regular expression anchored at the beginning (`new RegExp(\`^${prefix}\`)`).
 * It returns the folder with the longest match, or `undefined` if none match.
 *
 * @param asn - The ASN string to test (e.g. "12345"). Matching is performed against the start of this string.
 * @param config - A configuration object that contains a `folders` array. Each folder is expected to have a `prefix` string property.
 * @returns The first matching folder object, or `undefined` if no folder prefix matches `asn`.
 *
 * @remarks
 * - Prefixes are interpolated directly into a `RegExp`.
 *   If a prefix contains regular expression metacharacters, matching behavior may be unexpected.
 *   Escape prefixes if you require literal matching.
 * - The longest match wins (`91` before `9`); on equal length the first in `config.folders` wins.
 * - If `config.folders` is empty or not provided, the function will return `undefined`.
 *
 * @example
 * // Given config.folders = [{ prefix: "1", ... }, { prefix: "2" }]
 * getFolderInformation("123", config) // -> returns the folder with prefix "1"
 */
export function getFolderInformation(
  asn: string,
  config: Pick<Config, "folders">,
) {
  return matchFolder(asn, config)?.folder
}

/**
 * Finds the folder with the longest matching prefix and the matched text.
 * Shared by `getFolderInformation` and `resolveAsnLocation`.
 */
function matchFolder(asn: string, config: Pick<Config, "folders">) {
  let best: { folder: Config["folders"][number]; matched: string } | undefined
  for (const folder of config.folders) {
    const matched = new RegExp(`^${folder.prefix}`).exec(asn)?.[0]
    if (
      matched !== undefined && matched.length > (best?.matched.length ?? -1)
    ) {
      best = { folder, matched }
    }
  }
  return best
}

/**
 * A folder as it gets displayed in the UI.
 *
 * Range prefixes like `[1-4]` in the configuration are expanded into one
 * entry per number, so `prefix` is always a concrete prefix (e.g. `"3"`).
 */
export type FolderEntry = Config["folders"][number]

/**
 * Returns the folders from the configuration as they get displayed in the UI.
 *
 * Folders with a range prefix (e.g. `[1-4]`, inclusive) are expanded into one
 * folder per number in the range. All other folders are returned unchanged.
 * The order of the configuration is preserved.
 *
 * @param config the application configuration
 * @returns the expanded list of folders
 */
export function getFolderEntries(
  config: Pick<Config, "folders">,
): FolderEntry[] {
  return config.folders.flatMap((folder) => {
    const range = /^\[(\d+)-(\d+)\]$/.exec(folder.prefix)
    if (!range) {
      return [folder]
    }
    const start = parseInt(range[1])
    const end = parseInt(range[2])
    return Array.from(
      { length: Math.max(0, end - start + 1) },
      (_, i) => ({ ...folder, prefix: `${start + i}` }),
    )
  })
}

/**
 * Literal prefixes of other configured folders that take numbers away from
 * `folder` by longest-prefix matching (folder `9` next to folder `91`: `91`).
 *
 * @param folder the folder (an object from `config.folders`)
 * @param config the application configuration
 * @returns the shadowing prefixes, deduplicated, in config order
 */
export function getShadowingPrefixes(
  folder: Config["folders"][number],
  config: Pick<Config, "folders">,
): string[] {
  const own = getFolderEntries({ folders: [folder] }).map((f) => f.prefix)
  const shadowing = config.folders
    .filter((g) => g !== folder)
    .flatMap((g) => getFolderEntries({ folders: [g] }))
    .map((g) => g.prefix)
    .filter((p) => own.some((o) => p.length > o.length && p.startsWith(o)))
  return [...new Set(shadowing)]
}

/**
 * The folder and (if already determined) register a possibly partial
 * document number belongs to.
 */
export type AsnLocation = {
  folder: FolderEntry
  register?: { prefix: string; label: string }
}

/**
 * Resolves the folder and register a (possibly partial) document number
 * belongs to, using the same resolution as `getFolderInformation`.
 *
 * The longest matching folder prefix wins (`91` before `9`). The register is
 * only returned once the number covers the register's full prefix.
 *
 * @param asn the number typed so far, without the `asnPrefix`
 * @param config the application configuration
 * @returns the location, or `undefined` for empty or unknown numbers
 */
export function resolveAsnLocation(
  asn: string,
  config: Pick<Config, "folders">,
): AsnLocation | undefined {
  const value = asn.trim()
  if (!value) {
    return undefined
  }
  const match = matchFolder(value, config)
  if (!match) {
    return undefined
  }
  // The literal prefix (`[1-4]` + "2…" -> "2") for display.
  const folder = { ...match.folder, prefix: match.matched }
  const register = Object.entries(folder.registers)
    .map(([key, label]) => ({ prefix: `${folder.prefix}${key}`, label }))
    .filter((entry) => value.startsWith(entry.prefix))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0]
  return { folder, register }
}
