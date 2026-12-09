import { Link } from 'react-router-dom'
import { ExternalLink, Icon } from '../components/ExternalLink'
import { publicacoesQuanticas } from './navegacao'
import { ListaPublicacoes } from './Publicacoes'

const artigosEmDestaque = publicacoesQuanticas.slice(0, 3)

export function PublicacoesInicio({ search }: { search: string }) {
  return (
    <section className="liga liga-publicacoes" id="publicacoes" tabIndex={-1} aria-labelledby="publicacoes-titulo">
      <div className="wrap">
        <div className="publicacoes-abertura">
          <div className="publicacoes-abertura-fotos">
            <img
              src="/assets/palestra-sdc36.jpg"
              width="804"
              height="536"
              alt="Integrantes da Quasar apresentam palestra sobre computação quântica na SDC36 do PET Computação da UFPB"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/assets/palestra-sdc33.jpg"
              width="906"
              height="604"
              alt="Integrantes da Quasar apresentam a palestra institucional na SDC XXXIII em parceria com o PET Computação da UFPB"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/assets/minicurso-sdc33.jpg"
              width="906"
              height="604"
              alt="Palestrante da Quasar apresenta o Minicurso de Aprendizagem de Máquina Quântico na SDC XXXIII"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="publicacoes-chamada">
            <h2 id="publicacoes-titulo">Publicações</h2>
            <p>Acompanhe os artigos publicados e as palestras da Quasar.</p>
          </div>
          <ExternalLink className="publicacoes-registro" href="https://www.instagram.com/p/DdmmjdTjy6a/?img_index=4">
            Palestras na SDC · PET Computação
          </ExternalLink>
        </div>
        <div className="publicacoes-destaques">
          <section className="publicacoes-selecao" aria-labelledby="destaques-artigos-titulo">
            <h3 id="destaques-artigos-titulo">Artigos em destaque</h3>
            <ListaPublicacoes trabalhos={artigosEmDestaque} nivelTitulo="h4" />
            <Link className="publicacoes-mais" to={{ pathname: '/publicacoes', search }}>
              Veja mais artigos <Icon name="arrow-right" />
            </Link>
          </section>
        </div>
      </div>
    </section>
  )
}
