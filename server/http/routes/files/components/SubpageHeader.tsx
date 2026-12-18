import type { FolderEntry } from "../../../../model/asn-configuration.ts"
import { Icon } from "../../../components/Icon.tsx"

/**
 * Header of a page below a folder: a back link to the folder, followed by
 * the page title and its number as a tag.
 */
export function SubpageHeader(
  { folder, title, number }: {
    folder: FolderEntry
    title: string
    number: string
  },
) {
  return (
    <header class="subpage-header">
      <a class="subpage-header__back" href={`/files/${folder.prefix}`}>
        <span class="icon is-small">
          <Icon name="chevron-left" />
        </span>
        <span class="icon is-small">
          <Icon name={folder.icon} />
        </span>
        <span>{folder.label}</span>
      </a>
      <div class="subpage-header__title">
        <h2 class="title is-3">{title}</h2>
        <span class="tag is-medium">{number}</span>
      </div>
    </header>
  )
}
