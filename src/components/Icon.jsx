/*
  Icons as small inline SVGs (same shapes as Font Awesome, but only the ones this site uses
  get bundled, instead of downloading the whole icon font).

  Use: <Icon name="envelope" />   To add an icon: import it below and add it to ICONS.
  Sizing works like text: an icon is 1em tall, so font-size on the parent sets its size.
*/
import {
  faCheck,
  faCode,
  faDice,
  faDownload,
  faEnvelope,
  faGraduationCap,
  faHouseUser,
  faMoon,
  faPaperPlane,
  faQuoteLeft,
  faRankingStar,
  faSun,
} from '@fortawesome/free-solid-svg-icons'
import { faCopy } from '@fortawesome/free-regular-svg-icons'
import {
  faFacebookF,
  faGithub,
  faInstagram,
  faLinkedinIn,
  faTelegram,
} from '@fortawesome/free-brands-svg-icons'

const ICONS = {
  check: faCheck,
  code: faCode,
  copy: faCopy,
  dice: faDice,
  download: faDownload,
  envelope: faEnvelope,
  'facebook-f': faFacebookF,
  github: faGithub,
  'graduation-cap': faGraduationCap,
  'house-user': faHouseUser,
  instagram: faInstagram,
  'linkedin-in': faLinkedinIn,
  moon: faMoon,
  'paper-plane': faPaperPlane,
  'quote-left': faQuoteLeft,
  'ranking-star': faRankingStar,
  sun: faSun,
  telegram: faTelegram,
}

export default function Icon({ name, className = '' }) {
  const def = ICONS[name]
  if (!def) {
    if (import.meta.env.DEV) console.warn(`Icon "${name}" is not in Icon.jsx`)
    return null
  }
  const [width, height, , , path] = def.icon
  const paths = Array.isArray(path) ? path : [path]
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d) => (
        <path key={d.slice(0, 16)} d={d} />
      ))}
    </svg>
  )
}
