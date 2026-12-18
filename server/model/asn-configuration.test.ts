import { expect } from "@std/expect"
import {
  getFolderEntries,
  getFolderInformation,
  getRegisterInformation,
  getShadowingPrefixes,
  resolveAsnLocation,
} from "./asn-configuration.ts"

const folder = (prefix: string) => ({
  prefix,
  label: `Folder ${prefix}`,
  read: [] as string[],
  write: [] as string[],
  registers: { "0": "Register" } as Record<string, string>,
})

Deno.test("getFolderEntries expands range prefixes inclusively", () => {
  const entries = getFolderEntries({ folders: [folder("[1-3]")] })
  expect(entries.map((f) => f.prefix)).toEqual(["1", "2", "3"])
  expect(entries[0].label).toBe("Folder [1-3]")
})

Deno.test("getFolderEntries keeps other prefixes and order", () => {
  const entries = getFolderEntries({
    folders: [folder("[1-2]"), folder("5"), folder("91")],
  })
  expect(entries.map((f) => f.prefix)).toEqual(["1", "2", "5", "91"])
})

Deno.test("resolveAsnLocation resolves folder and register from partial input", () => {
  const config = {
    folders: [
      { ...folder("6"), registers: { "1": "Rechnungen" } },
      folder("9"),
      folder("91"),
    ],
  }
  const six = resolveAsnLocation("6", config)
  expect(six?.folder.prefix).toBe("6")
  expect(six?.register).toBeUndefined()
  expect(resolveAsnLocation("61", config)?.register?.label).toBe("Rechnungen")
  expect(resolveAsnLocation("912", config)?.folder.prefix).toBe("91")
  expect(resolveAsnLocation("92", config)?.folder.prefix).toBe("9")
})

Deno.test("resolveAsnLocation ignores empty and unknown numbers", () => {
  const config = { folders: [folder("6")] }
  expect(resolveAsnLocation("", config)).toBeUndefined()
  expect(resolveAsnLocation("7", config)).toBeUndefined()
})

const overlapping = {
  folders: [
    { ...folder("9"), registers: { "1": "Nine one", "2": "Nine two" } },
    { ...folder("91"), registers: { "3": "Ninety-one three" } },
    folder("[1-4]"),
  ],
}

Deno.test("getFolderInformation prefers the longest matching prefix", () => {
  expect(getFolderInformation("91234", overlapping)?.prefix).toBe("91")
  expect(getFolderInformation("92234", overlapping)?.prefix).toBe("9")
  expect(getFolderInformation("21234", overlapping)?.prefix).toBe("[1-4]")
  expect(getFolderInformation("71234", overlapping)).toBeUndefined()
})

Deno.test("getRegisterInformation only looks at the resolved folder", () => {
  expect(getRegisterInformation("91334", overlapping)?.register).toBe(
    "Ninety-one three",
  )
  expect(getRegisterInformation("92234", overlapping)?.register).toBe(
    "Nine two",
  )
  // "91" + "1" would be register 1 of folder 9, but 91 owns these numbers
  expect(getRegisterInformation("91134", overlapping)).toBeUndefined()
})

Deno.test("resolveAsnLocation uses longest folder and literal prefix", () => {
  expect(resolveAsnLocation("912", overlapping)?.folder.prefix).toBe("91")
  expect(resolveAsnLocation("92", overlapping)?.folder.prefix).toBe("9")
  expect(resolveAsnLocation("2", overlapping)?.folder.prefix).toBe("2")
})

Deno.test("getShadowingPrefixes returns longer prefixes of other folders", () => {
  const nine = folder("9")
  const ninetyOne = folder("91")
  const config = { folders: [nine, ninetyOne] }
  expect(getShadowingPrefixes(nine, config)).toEqual(["91"])
  expect(getShadowingPrefixes(ninetyOne, config)).toEqual([])
})

Deno.test("getShadowingPrefixes handles range folders", () => {
  const range = folder("[1-4]")
  const config = { folders: [range, folder("21")] }
  expect(getShadowingPrefixes(range, config)).toEqual(["21"])
})

Deno.test("getShadowingPrefixes returns nothing without overlap", () => {
  const a = folder("1")
  expect(getShadowingPrefixes(a, { folders: [a, folder("2")] })).toEqual([])
})
