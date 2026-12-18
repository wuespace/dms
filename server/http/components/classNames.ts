/**
 * Joins class names, skipping falsy parts. Unlike `cx` from
 * `@hono/hono/css` it injects no scripts or generated classes.
 */
export function classNames(
  ...parts: (string | false | null | undefined)[]
): string {
  return parts.filter(Boolean).join(" ")
}
