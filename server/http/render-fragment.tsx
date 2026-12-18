import type { Context } from "@hono/hono"
import type { Child } from "@hono/hono/jsx"
import { RequestContext } from "@hono/hono/jsx-renderer"

/**
 * Renders an HTML fragment (no page layout) while still providing the
 * request context to components using `useRequestContext()`.
 */
export function renderFragment(c: Context, node: Child) {
  return c.html(
    <RequestContext.Provider value={c}>{node}</RequestContext.Provider>,
  )
}
