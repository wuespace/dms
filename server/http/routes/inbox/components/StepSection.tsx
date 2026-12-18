/**
 * A numbered section of the "New document" page.
 */
export function StepSection(
  { step, title, badge, children, id, attrs }: {
    id?: string
    attrs?: Record<string, string | number>
    step: number
    title: string
    badge?: unknown
    children?: unknown
  },
) {
  return (
    <section class="new-document__step" id={id} {...attrs}>
      <h3 class="heading new-document__heading">
        <span>{step}. {title}</span>
        {badge}
      </h3>
      {children}
    </section>
  )
}
