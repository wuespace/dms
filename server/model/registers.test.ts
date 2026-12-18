import { expect } from "@std/expect"
import { hasIdenticalRegisterLabels } from "./registers.ts"

Deno.test("hasIdenticalRegisterLabels is true for several identical labels", () => {
  expect(hasIdenticalRegisterLabels({ 0: "A", 1: "A", 2: "A" })).toBe(true)
})

Deno.test("hasIdenticalRegisterLabels is false for differing labels", () => {
  expect(hasIdenticalRegisterLabels({ 0: "A", 1: "B" })).toBe(false)
})

Deno.test("hasIdenticalRegisterLabels is false for zero or one register", () => {
  expect(hasIdenticalRegisterLabels({})).toBe(false)
  expect(hasIdenticalRegisterLabels({ 0: "A" })).toBe(false)
})
