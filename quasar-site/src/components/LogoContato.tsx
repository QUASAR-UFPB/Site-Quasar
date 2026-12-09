import { useId } from 'react'
import type { CanalContato } from '../site/navegacao'

export function LogoContato({ name }: { name: CanalContato['icone'] }) {
  const id = useId()

  if (name === 'instagram') {
    const gradQuente = `${id}-ig-quente`
    const gradFrio = `${id}-ig-frio`
    return (
      <svg className="contato-logo" data-logo={name} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={gradQuente} cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FFDD55" />
            <stop offset="10%" stopColor="#FFDD55" />
            <stop offset="50%" stopColor="#FF543E" />
            <stop offset="100%" stopColor="#C837AB" />
          </radialGradient>
          <radialGradient id={gradFrio} cx="10%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#3771C8" />
            <stop offset="12.8%" stopColor="#3771C8" />
            <stop offset="100%" stopColor="#6600FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradQuente})`} />
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradFrio})`} />
        <rect x="5.75" y="5.75" width="12.5" height="12.5" rx="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
        <circle cx="15.7" cy="8.3" r="0.95" fill="#FFFFFF" />
      </svg>
    )
  }

  if (name === 'youtube') {
    return (
      <svg className="contato-logo" data-logo={name} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0033" />
        <path fill="#FFFFFF" d="M10 8.5 16 12l-6 3.5Z" />
      </svg>
    )
  }

  if (name === 'linktree') {
    return (
      <svg className="contato-logo" data-logo={name} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#43E660" />
        <path
          fill="#1E2330"
          transform="translate(12 12) scale(0.62) translate(-12 -12)"
          d="M13.51 5.85 17.53 1.7l1.75 1.81-3.83 3.74h5.45v2.52h-5.48l3.86 3.75-1.75 1.77L12 9.75l-5.53 5.54-1.75-1.77 3.86-3.75H3.1V7.25h5.45L4.72 3.51 6.47 1.7l4.02 4.15V1h3.02v4.85ZM10.49 15.27h3.02V23h-3.02v-7.73Z"
        />
      </svg>
    )
  }

  return (
    <svg className="contato-logo" data-logo={name} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M7.5 18.5H5V10h2.5v8.5ZM6.25 8.9a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM19 18.5h-2.5v-4.14c0-.99-.02-2.26-1.38-2.26-1.38 0-1.59 1.08-1.59 2.19v4.21H11V10h2.4v1.16h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3.2 1.67 3.2 3.84v4.8Z"
      />
    </svg>
  )
}
