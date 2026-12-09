import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { gsap } from 'gsap'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('site da Quasar', () => {
  it('mostra o título principal', () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Quasar' }),
    ).toBeInTheDocument()
  })

  it.each(['/', '/publicacoes'])('mostra o nome da liga e o brasão da UFPB no cabeçalho de %s', (caminho) => {
    renderAt(caminho)
    const marca = screen.getByRole('link', { name: 'Quasar, voltar ao início' })
    expect(marca).toHaveAccessibleDescription('Quantum Software Applications Research League')
    const menu = within(screen.getByRole('navigation', { name: 'Menu principal' }))
    const brasao = menu.getByRole('img', { name: 'Brasão da UFPB' })
    expect(brasao).toHaveAttribute('src', '/assets/brasao-ufpb.png')
    expect(brasao.parentElement?.nextElementSibling).toBe(menu.getByRole('link', { name: 'Sobre' }))
  })

  it('omite Galeria e Recursos do menu e das seções da página', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: /menu principal/i })
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Sobre',
      'Membros',
      'Publicações',
      'Contato',
    ])
    expect(within(nav).getByRole('link', { name: 'Membros' })).toHaveAttribute('href', '#membros')
    expect(screen.queryByRole('region', { name: 'Galeria' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Recursos' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: 'Parceiros' })).not.toBeInTheDocument()
    expect(document.getElementById('recursos')).not.toBeInTheDocument()
    expect(document.getElementById('parceiros')).not.toBeInTheDocument()
  })

  it('mostra Publicações na página inicial e abre o catálogo com os links diretos', async () => {
    const usuario = userEvent.setup()
    renderAt('/fundo?membros=lista')
    const nav = within(screen.getByRole('navigation', { name: 'Menu principal' }))
    const linkMenu = nav.getByRole('link', { name: 'Publicações' })
    expect(linkMenu).toHaveAttribute('href', '#publicacoes')

    await usuario.click(linkMenu)
    const secao = within(screen.getByRole('main')).getByRole('region', { name: 'Publicações' })
    expect(secao).toHaveFocus()
    expect(linkMenu).toHaveAttribute('aria-current', 'true')
    expect(secao.previousElementSibling).toHaveAttribute('id', 'membros')
    expect(secao.nextElementSibling).toHaveAttribute('id', 'contato')
    expect(within(secao).getAllByRole('img')).toHaveLength(3)
    expect(secao.querySelector('img[src="/assets/palestra-sdc36.jpg"]')).toBeInTheDocument()
    expect(secao.querySelector('img[src="/assets/palestra-sdc33.jpg"]')).toBeInTheDocument()
    expect(secao.querySelector('img[src="/assets/minicurso-sdc33.jpg"]')).toBeInTheDocument()

    const selecao = within(within(secao).getByRole('region', { name: 'Artigos em destaque' }))
    const linksArtigos = within(selecao.getByRole('list')).getAllByRole('link')
    expect(linksArtigos.map((link) => link.getAttribute('href'))).toEqual([
      'https://sol.sbc.org.br/index.php/sbccq/article/view/43269',
      'https://www.sciencedirect.com/science/article/pii/S2212054826000469',
      'https://link.springer.com/article/10.1007/s11128-025-04998-x',
    ])
    const verMais = selecao.getByRole('link', { name: 'Veja mais artigos' })
    expect(verMais).toHaveAttribute('href', '/publicacoes?membros=lista')
    await usuario.click(verMais)
    expect(screen.getByRole('heading', { level: 1, name: 'Publicações' })).toBeInTheDocument()

    const lista = within(screen.getByRole('region', { name: /trabalhos relacionados à computação quântica/i }))

    const sbccq = lista.getByRole('link', { name: /Quantum State Preparation for Classical Data Encoding/i })
    expect(sbccq).toHaveAttribute('href', 'https://sol.sbc.org.br/index.php/sbccq/article/view/43269')
    expect(lista.getByText('MAA Lisboa, VHF Brasil, JVH Duarte, LC Souza')).toBeInTheDocument()
    expect(
      lista.getByText('Simpósio Brasileiro de Computação e Comunicação Quânticas (SBCCQ), 119-130, 2026'),
    ).toBeInTheDocument()

    const arqueologia = lista.getByRole('link', {
      name: 'Image classification of archaeological artifacts using quantum neural networks',
    })
    expect(arqueologia).toHaveAttribute('href', 'https://www.sciencedirect.com/science/article/pii/S2212054826000469')
    expect(lista.getByText('Digital Applications in Archaeology and Cultural Heritage 41, e00539, 2026')).toBeInTheDocument()

    const qudit = lista.getByRole('link', {
      name: /Single-qudit quantum neural networks for multiclass classification/i,
    })
    expect(qudit).toHaveAttribute('href', 'https://link.springer.com/article/10.1007/s11128-025-04998-x')
    expect(lista.getByText('LC Souza, R Portugal')).toBeInTheDocument()
    expect(lista.getByText('Quantum Information Processing 24 (12), 393, 2025')).toBeInTheDocument()

    const qga = lista.getByRole('link', {
      name: /A gate-based quantum genetic algorithm for real-valued global optimization/i,
    })
    expect(qga).toHaveAttribute('href', 'https://arxiv.org/abs/2511.05254')
    expect(lista.getByText('LC Souza, LE Dardenne, R Portugal')).toBeInTheDocument()
    expect(lista.getByText('arXiv preprint arXiv:2511.05254, 2025')).toBeInTheDocument()

    const qubitQnn = lista.getByRole('link', {
      name: /Regression and classification with single-qubit quantum neural networks/i,
    })
    expect(qubitQnn).toHaveAttribute('href', 'https://arxiv.org/abs/2412.09486')
    expect(lista.getByText('LC Souza, BC Guingo, G Giraldi, R Portugal')).toBeInTheDocument()
    expect(lista.getByText('arXiv preprint arXiv:2412.09486, 2024')).toBeInTheDocument()

    expect(lista.getAllByRole('link')).toEqual([
      lista.getByRole('link', { name: /voltar ao início/i }),
      sbccq,
      arqueologia,
      qudit,
      qga,
      qubitQnn,
    ])
  })

  it('aplica a suavização original à rolagem manual com movimento reduzido', () => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta === '(prefers-reduced-motion: reduce)',
    }))

    try {
      renderAt('/fundo')
      expect(ScrollSmoother.get()?.smooth()).toBe(1.2)
    } finally {
      cleanup()
      preferencia.mockRestore()
    }
  })

  it('mantém o novo destino ao navegar depois de abrir uma seção pelo endereço', async () => {
    const usuario = userEvent.setup()
    const enderecoAnterior = window.location.href
    const animar = vi.spyOn(gsap, 'to')
    try {
      renderAt('/fundo#sobre')
      const nav = within(screen.getByRole('navigation', { name: 'Menu principal' }))
      animar.mockClear()

      await usuario.click(nav.getByRole('link', { name: 'Contato' }))

      const rolagens = animar.mock.calls.filter(([alvo, opcoes]) => alvo === window && opcoes.scrollTo)
      expect(rolagens).toHaveLength(1)
      expect(nav.getByRole('link', { name: 'Contato' })).toHaveAttribute('aria-current', 'true')
    } finally {
      animar.mockRestore()
      window.history.replaceState(null, '', enderecoAnterior)
    }
  })

  it('apresenta os cargos e retratos em Membros na ordem da coordenação à vice-presidência', () => {
    renderAt('/')
    const membros = within(screen.getByRole('region', { name: 'Membros' }))

    for (const perfil of membros.getAllByRole('article')) {
      expect(within(perfil).getByText('UFPB', { exact: true })).toBeInTheDocument()
    }
    expect(membros.getAllByRole('heading', { level: 3 }).map((titulo) => titulo.textContent)).toEqual([
      'Prof. Dr. Leandro Carlos de Souza',
      'Prof. Dr. Derzu Omaia',
      'Miguel Lisboa',
      'João V. H. Duarte',
      'Victor Brasil',
      'José Alisson',
    ])
    expect(membros.getByText('Professor colaborador')).toBeInTheDocument()
    expect(membros.getByRole('img', { name: 'Foto de Prof. Dr. Derzu Omaia' })).toHaveAttribute(
      'src',
      '/assets/professores/derzu-omaia.jpg',
    )
    expect(membros.getByText('Diretor e líder de pesquisa em bioinformática quântica')).toBeInTheDocument()
    expect(membros.getByRole('img', { name: 'Foto de Victor Brasil' })).toHaveAttribute(
      'src',
      '/assets/professores/victor-brasil.png',
    )
    expect(membros.getByText('Presidente e líder de pesquisa em criptografia quântica')).toBeInTheDocument()
    expect(membros.getByRole('img', { name: 'Foto de Miguel Lisboa' })).toHaveAttribute(
      'src',
      '/assets/professores/miguel-lisboa.png',
    )
    expect(membros.getByText('Vice-presidente e líder de pesquisa em otimização quântica')).toBeInTheDocument()
    expect(membros.getByRole('img', { name: 'Foto de João V. H. Duarte' })).toHaveAttribute(
      'src',
      '/assets/professores/joao-v-h-duarte.png',
    )
    expect(membros.getByText('Líder de pesquisa em aprendizagem de máquina quântica')).toBeInTheDocument()
    expect(membros.queryByRole('img', { name: 'Foto de José Alisson' })).not.toBeInTheDocument()
  })

  it.each(['professores', 'galeria'])('abre Membros com a âncora antiga #%s', (ancora) => {
    renderAt(`/fundo#${ancora}`)
    const nav = within(screen.getByRole('navigation', { name: 'Menu principal' }))
    expect(nav.getByRole('link', { name: 'Membros' })).toHaveAttribute('aria-current', 'true')
  })

  it('apresenta o coordenador na seção Membros com link para o currículo Lattes', () => {
    renderAt('/fundo')
    const membros = within(screen.getByRole('region', { name: 'Membros' }))
    expect(membros.getByRole('heading', { level: 3, name: 'Prof. Dr. Leandro Carlos de Souza' })).toBeInTheDocument()
    expect(membros.getByText('Coordenador')).toBeInTheDocument()
    expect(membros.getByRole('img', { name: /Leandro Carlos de Souza/i })).toHaveAttribute(
      'src',
      '/assets/professores/leandro-carlos-de-souza.jpg',
    )
    const linksLattes = membros.getAllByRole('link', { name: /Currículo Lattes/i })
    expect(linksLattes[0]).toHaveAttribute(
      'href',
      'https://busca-cv-lattes.cnpq.br/curriculo/7894153744845649',
    )
    expect(linksLattes[1]).toHaveAttribute(
      'href',
      'https://busca-cv-lattes.cnpq.br/curriculo/9344107485273463',
    )
  })

  it('alterna entre lista e grade na seção Membros preservando a ordem dos perfis', async () => {
    const usuario = userEvent.setup()
    renderAt('/fundo?fundo=arco#membros')
    const secao = within(screen.getByRole('region', { name: 'Membros' }))
    const seletor = screen.getByRole('navigation', { name: 'Visualização dos membros' })
    expect(seletor.closest('#smooth-content')).toBeNull()
    const formatos = within(seletor)
    const lista = formatos.getByRole('link', { name: 'Lista' })
    const grade = formatos.getByRole('link', { name: 'Grade' })
    const nomes = () => secao.getAllByRole('heading', { level: 3 }).map((titulo) => titulo.textContent)
    const ordemOriginal = nomes()

    expect(grade).toHaveAttribute('aria-current', 'true')
    expect(lista).toHaveAttribute('href', '/fundo?fundo=arco&membros=lista#membros')
    await usuario.click(lista)
    expect(lista).toHaveAttribute('aria-current', 'true')
    expect(nomes()).toEqual(ordemOriginal)
    await usuario.click(grade)
    expect(grade).toHaveAttribute('aria-current', 'true')
  })

  it('abre a seção Membros diretamente em grade pelo endereço', () => {
    renderAt('/fundo?membros=grade#membros')
    const formatos = within(screen.getByRole('navigation', { name: 'Visualização dos membros' }))

    expect(formatos.getByRole('link', { name: 'Grade' })).toHaveAttribute('aria-current', 'true')
  })

  it.each([
    { formato: 'lista', movimentoReduzido: false },
    { formato: 'grade', movimentoReduzido: false },
    { formato: 'lista', movimentoReduzido: true },
  ])('eleva o cartão e amplia o retrato sob o mouse em $formato com movimento reduzido $movimentoReduzido', async ({ formato, movimentoReduzido }) => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta.includes('prefers-reduced-motion: no-preference') ? !movimentoReduzido
        : consulta.includes('any-hover: hover') || consulta === '(prefers-reduced-motion: reduce)' && movimentoReduzido,
    }))

    try {
      const usuario = userEvent.setup()
      renderAt(`/fundo?membros=${formato}`)
      const perfil = screen.getByRole('heading', { name: 'Victor Brasil' })
      const retrato = screen.getByRole('img', { name: 'Foto de Victor Brasil' }).parentElement!
      const vizinho = screen.getByRole('img', { name: 'Foto de Miguel Lisboa' }).parentElement!
      const cartao = retrato.parentElement!

      await usuario.hover(perfil)
      await vi.waitFor(() => {
        expect(gsap.getProperty(cartao, 'y')).toBe(-8)
        expect(Number(retrato.style.getPropertyValue('--escala-hover-retrato') || 1)).toBe(1.1)
        expect(Number(retrato.style.getPropertyValue('--realce-hover-retrato'))).toBe(1)
      })
      expect(Number(vizinho.style.getPropertyValue('--escala-hover-retrato') || 1)).toBe(1)
      await usuario.unhover(perfil)
      await vi.waitFor(() => {
        expect(gsap.getProperty(cartao, 'y')).toBe(0)
        expect(Number(retrato.style.getPropertyValue('--escala-hover-retrato') || 1)).toBe(1)
        expect(Number(retrato.style.getPropertyValue('--realce-hover-retrato'))).toBe(0)
      })
    } finally {
      cleanup()
      preferencia.mockRestore()
    }
  })

  it('revela cada perfil de Membros com opacidade ao entrar na área de rolagem', () => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta === 'all' || consulta === '(prefers-reduced-motion: no-preference)',
    }))

    try {
      renderAt('/fundo')
      const secao = within(screen.getByRole('region', { name: 'Membros' }))
      for (const perfil of secao.getAllByRole('article')) {
        const entrada = gsap.getTweensOf(perfil).find((animacao) => animacao.scrollTrigger)

        expect(perfil.style.opacity).toBe('0.2')
        expect(entrada?.scrollTrigger?.trigger).toBe(perfil)
        entrada?.progress(1)
        expect(perfil.style.opacity).toBe('')
      }
    } finally {
      preferencia.mockRestore()
    }
  })

  it.each(['lista', 'grade'])('amplia os retratos progressivamente ao revelar os perfis na versão %s', (formato) => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta === '(prefers-reduced-motion: no-preference)',
    }))

    try {
      renderAt(`/fundo?membros=${formato}`)
      const secao = within(screen.getByRole('region', { name: 'Membros' }))
      for (const retrato of secao.getAllByRole<HTMLImageElement>('img', { name: /^Foto de / })) {
        const entrada = gsap.getTweensOf(retrato).find((animacao) => animacao.scrollTrigger)
        const escalaInicial = Number(retrato.style.getPropertyValue('--escala-entrada-retrato'))

        expect(entrada?.scrollTrigger?.trigger).toBe(retrato.parentElement)
        expect(escalaInicial).toBeGreaterThan(0)
        expect(escalaInicial).toBeLessThan(1)
        if (retrato.hasAttribute('data-revelar-retrato')) {
          expect(retrato.style.clipPath).toBe('inset(0% 0% 100% 0%)')
        }
        entrada?.progress(0.5)
        const escalaIntermediaria = Number(retrato.style.getPropertyValue('--escala-entrada-retrato'))
        expect(escalaIntermediaria).toBeGreaterThan(escalaInicial)
        expect(escalaIntermediaria).toBeLessThan(1)
        entrada?.progress(1)
        expect(retrato.style.clipPath).toBe('')
        expect(retrato.style.getPropertyValue('--escala-entrada-retrato')).toBe('')
      }
    } finally {
      cleanup()
      preferencia.mockRestore()
    }
  })

  it('abre Sobre a Quasar sem foto e permite alternar preservando o formato dos membros', async () => {
    const usuario = userEvent.setup()
    renderAt('/?membros=lista#sobre')
    const sobre = screen.getByRole('region', { name: 'Sobre a Quasar' })
    const opcoes = within(sobre).getByRole('navigation', { name: 'Fundo de Sobre a Quasar' })
    const semFoto = within(opcoes).getByRole('link', { name: 'Sem foto' })
    const comFoto = within(opcoes).getByRole('link', { name: 'Com foto' })

    expect(within(opcoes).getAllByRole('link')).toEqual([semFoto, comFoto])
    expect(semFoto).toHaveAttribute('aria-current', 'true')
    expect(sobre.querySelector('[data-sobre-foto]')).not.toBeInTheDocument()
    expect(comFoto).toHaveAttribute('href', '/?membros=lista&sobre=foto#sobre')
    const destaques = Array.from(sobre.querySelectorAll('mark'))
    expect(destaques.map((trecho) => trecho.textContent)).toEqual([
      'aproximar a comunidade acadêmica do estudo das tecnologias quânticas',
      'pesquisa, extensão e desenvolvimento de projetos',
      'ampliar o acesso ao conhecimento quântico',
    ])
    for (const trecho of destaques) {
      expect(gsap.getTweensOf(trecho).some((tween) => tween.scrollTrigger?.trigger === trecho)).toBe(true)
    }

    await usuario.click(comFoto)
    expect(comFoto).toHaveAttribute('aria-current', 'true')
    const foto = sobre.querySelector<HTMLImageElement>('[data-sobre-foto]')
    expect(foto).toHaveAttribute('src', '/assets/sobre-quasar.jpg')
    expect(gsap.getTweensOf(foto!).some((tween) => tween.scrollTrigger?.trigger === sobre)).toBe(true)

    await usuario.click(semFoto)
    expect(semFoto).toHaveAttribute('aria-current', 'true')
    expect(sobre.querySelector('[data-sobre-foto]')).not.toBeInTheDocument()
    expect(gsap.getTweensOf(foto!)).toHaveLength(0)
    expect(document.querySelector('.membros-lista')).toHaveAttribute('data-formato', 'lista')
  })

  it('desativa a paralaxe da foto de Sobre a Quasar com movimento reduzido e mantém o marca-texto na rolagem', () => {
    const matchMediaOriginal = window.matchMedia
    const semRestricao = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta === '(prefers-reduced-motion: no-preference)',
    }))

    try {
      renderAt('/fundo?sobre=foto')
      const sobre = screen.getByRole('region', { name: 'Sobre a Quasar' })
      const foto = sobre.querySelector<HTMLImageElement>('.sobre-fundo img[src="/assets/sobre-quasar.jpg"]')
      expect(foto).toBeInTheDocument()
      expect(foto).toHaveAttribute('width', '1280')
      expect(foto).toHaveAttribute('height', '960')
      expect(gsap.getTweensOf(foto!).some((t) => t.scrollTrigger?.trigger === sobre)).toBe(true)

      const tituloSobre = document.getElementById('sobre-titulo')!
      expect(gsap.getTweensOf(tituloSobre).length).toBeGreaterThanOrEqual(2)
    } finally {
      cleanup()
      semRestricao.mockRestore()
    }

    const reduzido = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta === '(prefers-reduced-motion: reduce)',
    }))

    try {
      renderAt('/fundo?sobre=foto')
      const sobre = screen.getByRole('region', { name: 'Sobre a Quasar' })
      const foto = sobre.querySelector<HTMLImageElement>('.sobre-fundo img')!
      expect(gsap.getTweensOf(foto)).toHaveLength(0)
      const destaque = sobre.querySelector('mark')!
      expect(destaque).toBeInTheDocument()
      expect(gsap.getTweensOf(destaque).some((tween) => tween.scrollTrigger?.trigger === destaque)).toBe(true)
    } finally {
      cleanup()
      reduzido.mockRestore()
    }
  })

  it('mantém a abertura centrada na Quasar', () => {
    renderAt('/')
    const abertura = document.getElementById('inicio')
    expect(abertura).not.toHaveTextContent(/encontro|palestrante/i)
    expect(abertura?.querySelector('.quasar-wordmark')).toBeInTheDocument()
  })

  it.each(['/', '/fundo?logo=corpta&fundo=arco'])('exibe a abertura única com a marca Quasar em %s', (caminho) => {
    renderAt(caminho)

    const marcas = screen.getAllByRole('img', { name: 'Quasar' })
    expect(marcas).toHaveLength(3)
    for (const marca of marcas) {
      expect(marca.querySelector('.quasar-wordmark')).toBeInTheDocument()
    }
    expect(screen.queryByRole('navigation', { name: 'Versões do protótipo' })).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Versões do logotipo' })).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'Fundos da abertura' })).not.toBeInTheDocument()
    expect(document.querySelector('#inicio canvas, .qubit-art, .arte-atomo')).not.toBeInTheDocument()
    expect(document.querySelector('.site')).not.toHaveAttribute('data-fundo')
  })

  it('usa a marca Quasar em Publicações sem aplicar parâmetros antigos do protótipo', () => {
    renderAt('/publicacoes?logo=audex&fundo=diagonal')

    const marcas = screen.getAllByRole('img', { name: 'Quasar' })
    expect(marcas).toHaveLength(2)
    expect(marcas.every((marca) => marca.querySelector('.quasar-wordmark'))).toBe(true)
    expect(document.querySelector('.site')).not.toHaveAttribute('data-fundo')
  })

  it('abre links externos com rel noopener e exibe logos e siglas dos parceiros no rodapé', () => {
    renderAt('/')
    const externos = document.querySelectorAll('a[target="_blank"]')
    expect(externos.length).toBeGreaterThanOrEqual(3)
    externos.forEach((a) => expect(a.getAttribute('rel')).toContain('noopener'))

    expect(screen.queryByRole('region', { name: 'Parceiros' })).not.toBeInTheDocument()
    const rodape = document.querySelector<HTMLElement>('footer.footer')!

    const marcas = [
      ['UFPB', 'https://www.ufpb.br/', 'brasao-ufpb.png'],
      ['PET', 'https://www.petccufpb.com.br/', 'logo-pet-computacao.svg'],
      ['CI/UFPB', 'https://www.ci.ufpb.br/', 'logo-ci.png'],
      ['UNESCO', 'https://www.unesco.org/pt', 'logo-unesco.svg'],
      ['INOVATEC-JP', 'https://inovatecjp.com/', 'logo-inovatec-jp.png'],
      ['SECITEC-JP', 'https://www.joaopessoa.pb.gov.br/secretaria/secitec/', 'logo-secitec-jp.jpg'],
    ] as const
    for (const [sigla, href, arquivo] of marcas) {
      const link = within(rodape).getByRole('link', { name: sigla })
      expect(link).toHaveAttribute('href', href)
      expect(link.textContent).toBe(sigla)
      expect(link.querySelector(`img[src="/assets/${arquivo}"]`)).toBeInTheDocument()
    }

    expect(within(rodape).queryByText('LATEQ')).not.toBeInTheDocument()
    expect(rodape.querySelector('img[src="/assets/logo-quasar.png"]')).not.toBeInTheDocument()
  })

  it.each([
    { movimentoReduzido: false },
    { movimentoReduzido: true },
  ])('amplia e reverte o logotipo com GSAP com movimento reduzido $movimentoReduzido', async ({ movimentoReduzido }) => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta.includes('prefers-reduced-motion: no-preference') ? !movimentoReduzido
        : consulta.includes('any-hover: hover') || consulta === '(prefers-reduced-motion: reduce)' && movimentoReduzido,
    }))

    try {
      renderAt('/')
      const usuario = userEvent.setup()
      const rodape = within(document.querySelector<HTMLElement>('footer.footer')!)
      const link = rodape.getByRole('link', { name: 'UNESCO' })
      const logo = link.querySelector('img')!
      const vizinho = rodape.getByRole('link', { name: 'INOVATEC-JP' }).querySelector('img')!
      const [ampliacao] = gsap.getTweensOf(logo)

      expect(ampliacao).toBeDefined()
      await usuario.hover(link)
      expect(ampliacao.paused()).toBe(false)
      ampliacao.progress(0.5)
      expect(gsap.getProperty(logo, 'scale')).toBeGreaterThan(1)
      expect(gsap.getProperty(logo, 'scale')).toBeLessThan(1.08)
      expect(gsap.getProperty(vizinho, 'scale')).toBe(1)

      await usuario.unhover(link)
      expect(ampliacao.reversed()).toBe(true)
      await vi.waitFor(() => expect(gsap.getProperty(logo, 'scale')).toBe(1))
    } finally {
      cleanup()
      preferencia.mockRestore()
    }
  })

  it('o menu leva à seção e move o foco para ela', async () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: /menu principal/i })
    await userEvent.click(within(nav).getByRole('link', { name: 'Membros' }))
    expect(document.getElementById('membros')).toHaveFocus()
    expect(within(nav).getByRole('link', { name: 'Membros' })).toHaveAttribute('aria-current', 'true')
  })

  it('leva a Contato e mostra os canais sociais, incluindo o YouTube', async () => {
    renderAt('/')
    const menu = within(screen.getByRole('navigation', { name: 'Menu principal' }))
    const itemContato = menu.getByRole('link', { name: 'Contato' })
    expect(itemContato).toHaveAttribute('href', '#contato')
    await userEvent.click(itemContato)

    const secao = screen.getByRole('region', { name: 'Nos acompanhe nas redes sociais!' })
    expect(secao).toHaveFocus()
    expect(itemContato).toHaveAttribute('aria-current', 'true')

    const contatos = within(secao)
    const links = contatos.getAllByRole('link')
    expect(links).toHaveLength(4)
    for (const link of links) {
      expect(link.querySelector('svg.contato-logo[aria-hidden="true"]')).toBeInTheDocument()
    }
    const instagram = contatos.getByRole('link', { name: /Instagram/i })
    expect(instagram).toHaveAttribute('href', 'https://instagram.com/ufpbquantum')
    expect(instagram).toHaveAttribute('target', '_blank')
    expect(instagram).toHaveTextContent('Instagram')
    expect(instagram.querySelector('svg[data-logo="instagram"] radialGradient')).toBeInTheDocument()

    const linkedin = contatos.getByRole('link', { name: /LinkedIn/i })
    expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/company/quasar-ufpb')
    expect(linkedin).toHaveAttribute('target', '_blank')
    expect(linkedin).toHaveTextContent('LinkedIn')
    expect(linkedin.querySelector('svg[data-logo="linkedin"] rect[fill="#0A66C2"]')).toBeInTheDocument()

    const youtube = contatos.getByRole('link', { name: /^YouTube\s*@quasarleague$/ })
    expect(youtube).toHaveAttribute('href', 'https://youtube.com/@quasarleague?si=8i7HYcKWbBYHNTbQ')
    expect(youtube).toHaveAttribute('target', '_blank')
    expect(youtube.querySelector('svg[data-logo="youtube"]')).toBeInTheDocument()

    const linktree = contatos.getByRole('link', { name: /Linktree/i })
    expect(linktree).toHaveAttribute('href', 'https://linktr.ee/ufpbquantum')
    expect(linktree).toHaveAttribute('target', '_blank')
    expect(linktree).toHaveTextContent('Linktree')
    expect(linktree.querySelector('svg[data-logo="linktree"] rect[fill="#43E660"]')).toBeInTheDocument()
  })

  it('amplia suavemente a logo de Contato com GSAP ao passar o mouse e reverte ao sair', async () => {
    const matchMediaOriginal = window.matchMedia
    const preferencia = vi.spyOn(window, 'matchMedia').mockImplementation((consulta) => ({
      ...matchMediaOriginal(consulta),
      matches: consulta.includes('any-hover: hover'),
    }))

    try {
      renderAt('/')
      const usuario = userEvent.setup()
      const contatos = within(screen.getByRole('region', { name: 'Nos acompanhe nas redes sociais!' }))
      const instagram = contatos.getByRole('link', { name: /Instagram/i })
      const logoInstagram = instagram.querySelector('svg.contato-logo')!
      const logoLinkedin = contatos.getByRole('link', { name: /LinkedIn/i }).querySelector('svg.contato-logo')!
      const [ampliacao] = gsap.getTweensOf(logoInstagram)

      expect(ampliacao).toBeDefined()
      await usuario.hover(instagram)
      expect(ampliacao.paused()).toBe(false)
      ampliacao.progress(0.5)
      expect(Number(gsap.getProperty(logoInstagram, 'scale'))).toBeGreaterThan(1)
      expect(Number(gsap.getProperty(logoInstagram, 'scale'))).toBeLessThan(1.16)
      expect(Number(gsap.getProperty(logoLinkedin, 'scale'))).toBe(1)

      await usuario.unhover(instagram)
      expect(ampliacao.reversed()).toBe(true)
      await vi.waitFor(() => expect(Number(gsap.getProperty(logoInstagram, 'scale'))).toBe(1))
    } finally {
      cleanup()
      preferencia.mockRestore()
    }
  })

  it.each(['/atomo', '/qubit'])('redireciona %s para a abertura preservando a seção e o formato', async (caminho) => {
    renderAt(caminho + '?membros=lista#membros')

    await vi.waitFor(() => {
      const menu = within(screen.getByRole('navigation', { name: 'Menu principal' }))
      expect(menu.getByRole('link', { name: 'Membros' })).toHaveAttribute('aria-current', 'true')
      const formatos = within(screen.getByRole('navigation', { name: 'Visualização dos membros' }))
      expect(formatos.getByRole('link', { name: 'Lista' })).toHaveAttribute('aria-current', 'true')
      expect(formatos.getByRole('link', { name: 'Grade' })).toHaveAttribute('href', '/?membros=grade#membros')
    })
    expect(document.querySelector('#inicio canvas, .qubit-art, .arte-atomo')).not.toBeInTheDocument()
  })

  it('rotas desconhecidas voltam para a página única', () => {
    renderAt('/qualquer-coisa')
    expect(document.querySelector('.site')).toBeInTheDocument()
  })
})
