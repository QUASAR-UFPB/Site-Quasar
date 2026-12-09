export function Logo({ className }: { className: string }) {
  return (
    <span
      className={`lateq ${className}`}
      role="img"
      aria-label="Quasar"
    >
      <span className="quasar-wordmark" aria-hidden="true" />
    </span>
  )
}

export function MarcaTopo() {
  return (
    <>
      <Logo className="lateq--topo" />
      <span className="brand-nome" id="nome-completo-quasar">
        Quantum Software Applications<br />{' '}
        Research League
      </span>
    </>
  )
}

export function BrasaoUfpb() {
  return (
    <span className="menu-brasao">
      <img src="/assets/brasao-ufpb.png" alt="Brasão da UFPB" width={802} height={1080} />
    </span>
  )
}
