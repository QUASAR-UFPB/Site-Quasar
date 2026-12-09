import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ExternalLink, Icon } from '../components/ExternalLink'
import { BrasaoUfpb, Logo, MarcaTopo } from '../components/Logo'
import { menuSecoes, publicacoesQuanticas, type Publicacao } from './navegacao'

export function ListaPublicacoes({
  trabalhos,
  nivelTitulo: Titulo = 'h2',
}: {
  trabalhos: readonly Publicacao[]
  nivelTitulo?: 'h2' | 'h4'
}) {
  return (
    <ul className="publicacoes-lista" role="list">
      {trabalhos.map((pub) => {
        const ano = pub.veiculo.match(/(\d{4})\s*$/)?.[1]
        return (
          <li key={pub.url} className="publicacao-item">
            {ano && (
              <span className="publicacao-ano" aria-hidden="true">
                {ano}
              </span>
            )}
            <Titulo className="publicacao-titulo">
              <ExternalLink className="publicacao-link" href={pub.url}>
                {pub.titulo}
              </ExternalLink>
            </Titulo>
            <p className="publicacao-autores">{pub.autores}</p>
            <p className="publicacao-veiculo">{pub.veiculo}</p>
          </li>
        )
      })}
    </ul>
  )
}

export function Publicacoes() {
  const { search } = useLocation()
  const [rolado, setRolado] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    const aoRolar = () => setRolado(window.scrollY > 120)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <div className="site pagina-publicacoes">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="topbar" data-rolado={rolado ? '' : undefined}>
        <div className="topbar-inner">
          <Link className="brand" to={{ pathname: '/', search }} aria-label="Quasar, voltar ao início" aria-describedby="nome-completo-quasar">
            <MarcaTopo />
          </Link>
          <nav className="menu" aria-label="Menu principal">
            <BrasaoUfpb />
            {menuSecoes.map((m) =>
              m.id === 'publicacoes' ? (
                <Link key={m.id} to={{ pathname: '/publicacoes', search }} aria-current="true">
                  {m.rotulo}
                </Link>
              ) : (
                <Link key={m.id} to={{ pathname: '/', search, hash: `#${m.id}` }}>
                  {m.rotulo}
                </Link>
              ),
            )}
          </nav>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero hero-publicacoes" aria-labelledby="publicacoes-pagina-titulo">
          <div className="hero-copy">
            <h1 id="publicacoes-pagina-titulo">Publicações</h1>
            <p className="hero-lead">Artigos e preprints de Leandro Carlos de Souza sobre computação quântica</p>
          </div>
        </section>

        <section className="section secao-lista-publicacoes" aria-label="Trabalhos relacionados à computação quântica">
          <div className="wrap publicacoes-wrap">
            <div className="publicacoes-voltar">
              <Link className="link-voltar" to={{ pathname: '/', search }}>
                <Icon name="arrow-left" /> Voltar ao início
              </Link>
            </div>

            <ListaPublicacoes trabalhos={publicacoesQuanticas} />
          </div>
        </section>
      </main>

      <footer className="footer footer-compacto">
        <div className="wrap footer-inner">
          <Logo className="lateq--rodape" />
          <p>
            Universidade Federal da Paraíba
            <br />
            Centro de Informática · João Pessoa (PB)
          </p>
          <button
            type="button"
            className="to-top"
            aria-label="Voltar ao topo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Icon name="arrow-up" />
          </button>
        </div>
      </footer>
    </div>
  )
}
