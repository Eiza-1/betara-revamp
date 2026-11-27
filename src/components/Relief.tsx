import { useId } from 'react';

/**
 * A carved relief band, after the incised geometric friezes on
 * Northern Nigerian plaster facades. Drawn as line: one shadow stroke,
 * one highlight stroke, so it reads as cut into the wall, not printed on it.
 */
export function Frieze({
  tone = 'earth',
  size = 48,
  className = '',
}: {
  tone?: 'earth' | 'indigo' | 'basalt';
  /** band height in px; the motif scales with it */
  size?: number;
  className?: string;
}) {
  const k = size / 24;
  const id = useId().replace(/:/g, '');
  const motif = (
    <>
      <path d="M0 1.2H32M0 22.8H32" />
      <path d="M16 4.5 27 12 16 19.5 5 12Z" />
      <path d="M16 8.6 21 12 16 15.4 11 12Z" />
      <path d="M0 4.5 5 12 0 19.5M32 4.5 27 12 32 19.5" />
    </>
  );
  return (
    <div className={`frieze frieze--${tone} ${className}`} style={{ height: size }} aria-hidden="true">
      <svg width="100%" height={size} preserveAspectRatio="none">
        <defs>
          <pattern id={`f${id}`} width={32 * k} height={size} patternUnits="userSpaceOnUse">
            <g transform={`scale(${k})`}>
            <g fill="none" strokeWidth="1.6" strokeLinejoin="miter">
              <g className="frieze__shadow" transform="translate(0.9 1.1)">{motif}</g>
              <g className="frieze__light" transform="translate(-0.5 -0.6)">{motif}</g>
              <g className="frieze__cut">{motif}</g>
            </g>
            </g>
          </pattern>
        </defs>
        <rect width="100%" height={size} fill={`url(#f${id})`} />
      </svg>
    </div>
  );
}

/** Small carved lozenge used as a list mark and separator. */
export function Lozenge({ className = '' }: { className?: string }) {
  return (
    <svg className={`lozenge ${className}`} viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <path d="M6 1 11 6 6 11 1 6Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 4 8 6 6 8 4 6Z" fill="currentColor" />
    </svg>
  );
}
