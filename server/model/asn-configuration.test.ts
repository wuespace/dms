import { expect } from "@std/expect"
import { getFolderEntries } from "./asn-configuration.ts"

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
