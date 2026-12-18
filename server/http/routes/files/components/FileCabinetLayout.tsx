import type { PropsWithChildren } from "@hono/hono/jsx"

/**
 * Outer wrapper shared by all File Cabinet pages.
 */
export function FileCabinetLayout({ children }: PropsWithChildren) {
  return <section class="section">{children}</section>
}
