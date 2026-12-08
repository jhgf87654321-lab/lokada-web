/**
 * Full-page embed of a lokada.xyz HTML mirror.
 * Scroll happens inside the iframe so their fixed header stays correct.
 */
export default function MirrorFrame({ src, title }) {
  return <iframe className="page-mirror" src={src} title={title} />
}
