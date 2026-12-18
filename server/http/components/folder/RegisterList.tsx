import { hasIdenticalRegisterLabels } from "../../../model/registers.ts"
import { Icon } from "../Icon.tsx"

/**
 * Lists the registers of a folder, each linking to its documents.
 *
 * Folders with several identically labelled registers are shown as compact
 * chips followed by the shared label; all others as rows with number and label.
 */
export function RegisterList(
  { asnPrefix, folderPrefix, registers }: {
    asnPrefix: string
    folderPrefix: string
    registers: Record<string, string>
  },
) {
  const entries = Object.entries(registers)

  if (hasIdenticalRegisterLabels(registers)) {
    return (
      <div>
        <div class="register-chips">
          {entries.map(([key]) => (
            <a
              key={key}
              class="register-chips__chip"
              href={`/files/${folderPrefix}/${key}`}
              title={`${asnPrefix} ${folderPrefix}${key} XXX`}
            >
              {folderPrefix}
              {key}
            </a>
          ))}
        </div>
        <p class="register-chips__label">{entries[0][1]}</p>
      </div>
    )
  }

  return (
    <ul class="register-list">
      {entries.map(([key, label]) => (
        <li key={key}>
          <a
            class="register-list__item"
            href={`/files/${folderPrefix}/${key}`}
          >
            <span class="register-list__number">
              {asnPrefix} {folderPrefix}
              {key} XXX
            </span>
            <span class="register-list__label">{label}</span>
            <Icon name="chevron-right" />
          </a>
        </li>
      ))}
    </ul>
  )
}
