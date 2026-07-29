/**
 * The one backdrop on the page: a faint warm glow behind the hero, sitting on
 * top of the fixed grid painted by `body`. No animation, no scanlines.
 */
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -top-[28rem] left-1/2 h-[52rem] w-[80rem] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 68, 55, 0.10), rgba(255, 68, 55, 0.03) 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{ background: 'linear-gradient(to top, #080808, transparent)' }}
      />
    </div>
  )
}
