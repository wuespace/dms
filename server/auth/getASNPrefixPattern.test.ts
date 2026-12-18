import { expect } from "@std/expect"
import { describe } from "@std/testing/bdd"
import { it } from "node:test"
import { getASNPrefixPattern } from "./getASNPrefixPattern.ts"

describe("getASNPrefixPattern", () => {
  it("should create correct regex patterns", () => {
    const pattern1 = getASNPrefixPattern("1", ["1", "2"])
    expect(pattern1.test("111")).toBe(true)
    expect(pattern1.test("121")).toBe(true)
    expect(pattern1.test("13")).toBe(false)
    expect(pattern1.test("21")).toBe(false)

    const pattern2 = getASNPrefixPattern("2", ["1"])
    expect(pattern2.test("211")).toBe(true)
    expect(pattern2.test("212222")).toBe(true)
    expect(pattern2.test("22")).toBe(false)
    expect(pattern2.test("31")).toBe(false)
  })

  it("should reject ASNs without a document number", () => {
    const pattern = getASNPrefixPattern("3", ["4", "5"])
    expect(pattern.test("34")).toBe(false)
    expect(pattern.test("35")).toBe(false)
    expect(pattern.test("341")).toBe(true)
    expect(pattern.test("35222")).toBe(true)
  })

  it("should exclude numbers owned by longer prefixes", () => {
    const pattern = getASNPrefixPattern("9", ["1", "2"], ["91"])
    expect(pattern.test("91134")).toBe(false)
    expect(pattern.test("92134")).toBe(true)
  })

  it("should keep the plain pattern without excluded prefixes", () => {
    expect(getASNPrefixPattern("9", ["1", "2"]).source).toBe(
      "^9[12]\\d+$",
    )
    expect(getASNPrefixPattern("9", ["1", "2"], []).source).toBe(
      "^9[12]\\d+$",
    )
  })
})
