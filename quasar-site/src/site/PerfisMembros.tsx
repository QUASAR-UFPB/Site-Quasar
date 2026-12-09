import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from '../components/ExternalLink'
import { membros, type Membro } from './navegacao'

function iniciais(nome: string) {
  const partes = nome.split(/\s+/).filter(Boolean)
  return `${partes[0]?.[0] ?? ''}${partes.at(-1)?.[0] ?? ''}`.toUpperCase()
}

export function PerfisMembros({ formato }: { formato: 'lista' | 'grade' }) {
  const [selecionado, selecionar] = useState<Membro | null>(null)
  const dialogo = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (selecionado) dialogo.current?.showModal()
  }, [selecionado])

  return (
    <>
      <div className="membros-lista" data-formato={formato}>
        {membros.map((membro) => (
          <article className="membro" key={membro.nome}>
            <div className="membro-cartao">
              <span className="membro-midia">
                {membro.foto ? (
                  <img
                    src={membro.foto.src}
                    width={membro.foto.largura}
                    height={membro.foto.altura}
                    alt={`Foto de ${membro.nome}`}
                    data-revelar-retrato={membro.revelarFoto || undefined}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="membro-iniciais" aria-hidden="true">
                    {iniciais(membro.nome)}
                  </span>
                )}
              </span>
              <div className="membro-texto">
                <h3 className="membro-nome">
                  <button type="button" className="membro-abrir" aria-haspopup="dialog" onClick={() => selecionar(membro)}>
                    {membro.nome}
                  </button>
                </h3>
                <span className="membro-cargo">{membro.cargo}</span>
                <footer className="membro-rodape">
                  <span className="membro-instituicao">UFPB</span>
                  {membro.lattes && <ExternalLink className="membro-lattes" href={membro.lattes}>Currículo Lattes</ExternalLink>}
                </footer>
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialogo}
        className="membro-detalhe"
        aria-labelledby="perfil-nome"
        onClose={() => selecionar(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      >
        {selecionado && (
          <div className="membro-detalhe-corpo">
            <button type="button" className="membro-fechar" aria-label="Fechar perfil" onClick={() => dialogo.current?.close()}>×</button>
            <span className="membro-midia">
              {selecionado.foto ? (
                <img src={selecionado.foto.src} alt={`Foto de ${selecionado.nome}`} width={selecionado.foto.largura} height={selecionado.foto.altura} />
              ) : (
                <span className="membro-iniciais" aria-hidden="true">
                  {iniciais(selecionado.nome)}
                </span>
              )}
            </span>
            <div className="membro-texto">
              <h3 className="membro-nome" id="perfil-nome">{selecionado.nome}</h3>
              <span className="membro-cargo">{selecionado.cargo}</span>
              {selecionado.lattes && <ExternalLink className="membro-lattes" href={selecionado.lattes}>Currículo Lattes</ExternalLink>}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
