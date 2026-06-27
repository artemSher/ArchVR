export function Logo({ className = 'h-8 w-8', variant = 'square' }: { className?: string; variant?: 'square' | 'long' }) {
  return (
    <img
      src={variant === 'long' ? '/assets/logo long.svg' : '/assets/logo square.svg'}
      alt="ArchVR"
      className={className}
    />
  )
}
