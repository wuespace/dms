import { expect } from "@std/expect"
import { getFolderEntries, getShadowingPrefixes } from "./asn-configuration.ts"

const folder = (prefix: string) => ({
  prefix,
  label: `Folder ${prefix}`,
  read: [],
  write: [],
  registers: { "0": "Register" },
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
