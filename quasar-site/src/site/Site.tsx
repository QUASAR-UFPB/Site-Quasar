import { useEffect, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ExternalLink, Icon } from '../components/ExternalLink'
import { BrasaoUfpb, Logo, MarcaTopo } from '../components/Logo'
import { LogoContato } from '../components/LogoContato'
import { canaisContato, menuSecoes, parceiros } from './navegacao'
import { PerfisMembros } from './PerfisMembros'
import { PublicacoesInicio } from './PublicacoesInicio'
import { useScrollMotion } from './useScrollMotion'

const idsSecoes = menuSecoes.map(({ id }) => id)
const formatosMembros = [
  { id: 'grade', rotulo: 'Grade' },
  { id: 'lista', rotulo: 'Lista' },
] as const

export function Site() {
  const { pathname, search, hash } = useLocation()
  const parametros = new URLSearchParams(search)
  const formatoMembros = parametros.get('membros') === 'lista' ? 'lista' : 'grade'
  const sobreComFoto = parametros.get('sobre') === 'foto'
  const { raiz, ativa, setAtiva, irPara } = useScrollMotion(idsSecoes, formatoMembros, sobreComFoto)

  useEffect(() => {
    const idAlvo = hash === '#professores' || hash === '#galeria' ? 'membros' : hash.slice(1)
    if (!idAlvo) return
    setAtiva(idAlvo)
    irPara(idAlvo, false)
  }, [hash, irPara, setAtiva])

  const comOpcao = (secao: 'membros' | 'sobre', valor?: 'grade' | 'lista' | 'foto') => {
    const p = new URLSearchParams(search)
    if (valor) p.set(secao, valor)
    else p.delete(secao)
    return { pathname, search: p.toString(), hash: `#${secao}` }
  }

  const ir = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setAtiva(id)
    irPara(id)
  }

  const textoAbertura = (
    <div className="hero-copy">
      <h1 id="titulo" data-intro>
        <Logo className="lateq--hero" />
      </h1>
      <p className="hero-lead" data-intro>
        Quantum Software Applications Research League
      </p>
      <div className="actions" data-intro>
        <a className="hero-cta" href="#sobre" onClick={ir('sobre')}>
          <span className="hero-cta-rotulo">Conhecer a liga</span>
          <Icon name="arrow-down" />
          <span className="hero-cta-linha" aria-hidden="true" />
        </a>
      </div>
    </div>
  )

  return (
    <div className="site" ref={raiz}>
      <a className="skip" href="#conteudo" onClick={ir('conteudo')}>
        Pular para o conteúdo
      </a>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#inicio" onClick={ir('inicio')} aria-label="Quasar, voltar ao início" aria-describedby="nome-completo-quasar">
            <MarcaTopo />
          </a>
          <nav className="menu" aria-label="Menu principal">
            <BrasaoUfpb />
            {menuSecoes.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                onClick={ir(m.id)}
                aria-current={ativa === m.id ? 'true' : undefined}
              >
                {m.rotulo}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="conteudo" tabIndex={-1}>
            <section
              className="hero"
              id="inicio"
              tabIndex={-1}
              aria-labelledby="titulo"
            >
              {textoAbertura}
            </section>

            <section className="liga liga-sobre" id="sobre" tabIndex={-1} aria-labelledby="sobre-titulo" data-foto={sobreComFoto ? '' : undefined}>
              {sobreComFoto && (
                <div className="sobre-fundo" aria-hidden="true">
                  <img
                    src="/assets/sobre-quasar.jpg"
                    width="1280"
                    height="960"
                    alt=""
                    data-sobre-foto
                    decoding="async"
                  />
                </div>
              )}
              <div className="wrap">
                <nav className="opcoes-visualizacao sobre-formatos" aria-label="Fundo de Sobre a Quasar">
                  <Link to={comOpcao('sobre')} aria-current={sobreComFoto ? undefined : 'true'}>Sem foto</Link>
                  <Link to={comOpcao('sobre', 'foto')} aria-current={sobreComFoto ? 'true' : undefined}>Com foto</Link>
                </nav>
                <div className="sobre-grade">
                  <div className="sobre-lateral">
                    <h2 id="sobre-titulo">Sobre a Quasar</h2>
                  </div>
                  <div className="sobre-texto" data-reveal>
                    <p>
                      A QUASAR (Quantum Software Applications Research League) surgiu a partir da iniciativa de
                      estudantes do Centro de Informática da Universidade Federal da Paraíba (UFPB), com o propósito de{' '}
                      <mark className="sobre-destaque">aproximar a comunidade acadêmica do estudo das tecnologias quânticas</mark>. A liga reúne estudantes
                      e orientadores em atividades de{' '}
                      <mark className="sobre-destaque">pesquisa, extensão e desenvolvimento de projetos</mark>, explorando as
                      conexões entre computação, física e matemática.
                    </p>
                    <p>
                      Em 2025, a QUASAR realizou seu primeiro encontro sobre tecnologias quânticas, reunindo
                      pesquisadores, estudantes e profissionais de diferentes instituições para discutir aplicações e
                      desafios da área. Desde então, a liga busca{' '}
                      <mark className="sobre-destaque">ampliar o acesso ao conhecimento quântico</mark> e
                      incentivar a formação científica, a autonomia intelectual e o desenvolvimento de novas
                      pesquisas.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="liga liga-membros" id="membros" tabIndex={-1} aria-labelledby="membros-titulo">
              <div className="wrap">
                <h2 id="membros-titulo">Membros</h2>
                <PerfisMembros formato={formatoMembros} />
              </div>
            </section>

            <PublicacoesInicio search={search} />

            <section className="liga liga-contato" id="contato" tabIndex={-1} aria-labelledby="contato-titulo">
              <div className="wrap">
                <h2 id="contato-titulo">Nos acompanhe nas redes sociais!</h2>
                <ul className="contato-canais" role="list">
                  {canaisContato.map(({ rotulo, valor, url, icone }) => (
                    <li key={url} data-reveal>
                      <ExternalLink href={url} hideIcon>
                        <span className="contato-icone">
                          <LogoContato name={icone} />
                        </span>
                        <span className="contato-nome">{rotulo}</span>
                        <span className="contato-valor">{valor}</span>
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </main>

          <footer className="footer">
            <div className="wrap footer-grade">
              <div className="footer-marca">
                <Logo className="lateq--rodape" />
                <p>
                  Universidade Federal da Paraíba
                  <br />
                  Centro de Informática · João Pessoa (PB)
                </p>
              </div>

              <div className="footer-parceiros" aria-label="Parceiros">
                <p className="footer-parceiros-titulo">Parceiros</p>
                <ul className="assinatura" role="list">
                  {parceiros.map(({ nome, sigla, href, logo, largura, altura }) => (
                    <li key={sigla}>
                      <ExternalLink href={href} hideIcon title={nome}>
                        <span className="assinatura-logo">
                          <img src={`/assets/${logo}`} width={largura} height={altura} alt="" />
                        </span>
                        <span className="assinatura-sigla">{sigla}</span>
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </div>

              <button type="button" className="to-top" aria-label="Voltar ao topo" onClick={() => irPara('inicio')}>
                <Icon name="arrow-up" />
              </button>
            </div>
          </footer>
        </div>
      </div>

      <nav className="opcoes-visualizacao membros-formatos" aria-label="Visualização dos membros" aria-controls="membros">
        {formatosMembros.map(({ id, rotulo }) => (
          <Link key={id} to={comOpcao('membros', id)} aria-current={formatoMembros === id ? 'true' : undefined}>
            {rotulo}
          </Link>
        ))}
      </nav>
    </div>
  )
}
