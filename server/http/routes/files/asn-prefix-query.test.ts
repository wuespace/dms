import { expect } from "@std/expect"
import { asnPrefixQuery } from "./asn-prefix-query.ts"

const folder = (prefix: string) => ({
  prefix,
  label: prefix,
  read: [] as string[],
  write: [] as string[],
  registers: { "1": "R" } as Record<string, string>,
})

Deno.test("asnPrefixQuery is a plain prefix query without overlapping folders", () => {
  const config = { folders: [folder("[1-4]"), folder("91")] }
  expect(asnPrefixQuery("2", config)).toEqual({ asn: { $regex: "^2" } })
  expect(asnPrefixQuery("91", config)).toEqual({ asn: { $regex: "^91" } })
})

Deno.test("asnPrefixQuery excludes longer sibling folders", () => {
  const config = { folders: [folder("9"), folder("91"), folder("[1-4]")] }
  expect(asnPrefixQuery("9", config)).toEqual({
    $and: [{ asn: { $regex: "^9" } }, { asn: { $not: /^91/ } }],
  })
  // register 1 of folder 9 is "91", which belongs to folder 91
  expect(asnPrefixQuery("91", config, "9")).toEqual({
    $and: [{ asn: { $regex: "^91" } }, { asn: { $not: /^91/ } }],
  })
  // other registers of folder 9 are unaffected
  expect(asnPrefixQuery("92", config, "9")).toEqual({ asn: { $regex: "^92" } })
  // the sibling itself is unaffected
  expect(asnPrefixQuery("91", config)).toEqual({ asn: { $regex: "^91" } })
})
