import { assertEquals } from "@std/assert"
import { shouldTriggerInboxChanged } from "./inbox-changed.ts"

Deno.test("shouldTriggerInboxChanged", () => {
  assertEquals(shouldTriggerInboxChanged(undefined, 3), false)
  assertEquals(shouldTriggerInboxChanged("", 3), false)
  assertEquals(shouldTriggerInboxChanged("abc", 3), false)
  assertEquals(shouldTriggerInboxChanged("3", 3), false)
  assertEquals(shouldTriggerInboxChanged("2", 3), true)
  assertEquals(shouldTriggerInboxChanged("0", 1), true)
})
