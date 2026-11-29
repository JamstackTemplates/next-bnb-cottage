import { asset } from '../../lib/paths';

/**
 * Editorial gouache-and-ink illustration of a stone cottage:
 * Cotswold honey-stone walls, stone-slate roof with two chimneys, arched ivy-green
 * stable door wreathed in climbing honeysuckle, glowing leaded casements, drystone
 * wall, hens on the flagstone path, an old dovecote and a river.
 * Crossfades seamlessly between morning light and dusk dark-mode illustrations.
 */
export function CottageHero({ className = 'w-full' }: { className?: string }) {
  return (
    <div className={`hero-illustration relative isolate ${className}`}>
      <img
        src={asset('/hero-light.webp')}
        alt="Gouache and ink illustration of a stone cottage with a green door, flowering honeysuckle and hens on the garden path."
        width={1600}
        height={1194}
        fetchPriority="high"
        decoding="async"
        className="hero-img-light block h-auto w-full select-none"
      />
      <img
        src={asset('/hero-dark.webp')}
        alt=""
        aria-hidden="true"
        width={1600}
        height={1194}
        decoding="async"
        className="hero-img-dark pointer-events-none absolute inset-0 block h-full w-full select-none object-cover"
      />
    </div>
  );
}
