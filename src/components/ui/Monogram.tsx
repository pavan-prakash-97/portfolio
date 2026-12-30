import logoMark from '../../assets/logo-mark.webp'
import logoTile from '../../assets/logo-tile.webp'

/**
 * "PK" logo. `mark` is the transparent version for crimson surfaces;
 * `tile` keeps the red badge so it still reads on dark (jet) surfaces.
 */
export function Monogram({ className = 'h-10 w-10', variant = 'mark' }: { className?: string; variant?: 'mark' | 'tile' }) {
  return (
    <img
      src={variant === 'tile' ? logoTile : logoMark}
      alt="Pavan Kumar P"
      width={variant === 'tile' ? 160 : 360}
      height={variant === 'tile' ? 160 : 321}
      decoding="async"
      draggable={false}
      className={`select-none object-contain ${className}`}
    />
  )
}
