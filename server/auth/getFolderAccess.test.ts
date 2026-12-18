import { expect } from "@std/expect"
import { getFolderAccess } from "./getFolderAccess.ts"

const folder = { read: ["kassenprueferli"], write: ["vorstand"] }

Deno.test("getFolderAccess returns write for write roles", () => {
  expect(getFolderAccess(folder, ["mitglied", "vorstand"])).toBe("write")
})

Deno.test("getFolderAccess returns read for read-only roles", () => {
  expect(getFolderAccess(folder, ["kassenprueferli"])).toBe("read")
})

Deno.test("getFolderAccess returns none without matching roles", () => {
  expect(getFolderAccess(folder, ["mitglied"])).toBe("none")
})
