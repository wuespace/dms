import { expect } from "@std/expect"
import { DEFAULT_ICON, Icon, isKnownIcon } from "./Icon.tsx"

Deno.test("isKnownIcon knows the icons used in the default config", () => {
  for (
    const name of [
      DEFAULT_ICON,
      "gavel",
      "coins",
      "id-badge-2",
      "briefcase",
      "heart-handshake",
    ]
  ) {
    expect(isKnownIcon(name)).toBe(true)
  }
  expect(isKnownIcon("definitely-not-an-icon")).toBe(false)
})

Deno.test("Icon renders an inline SVG", async () => {
  const html = await (<Icon name="coins" />).toString()
  expect(html).toContain("<svg")
  expect(html).toContain("<path")
  expect(html).toContain('aria-hidden="true"')
})

Deno.test("Icon falls back to the default icon for unknown names", async () => {
  const fallback = await (<Icon name="definitely-not-an-icon" />).toString()
  const folder = await (<Icon name={DEFAULT_ICON} />).toString()
  expect(String(fallback)).toBe(String(folder))
})
