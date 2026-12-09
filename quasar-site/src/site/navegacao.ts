export const menuSecoes = [
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'membros', rotulo: 'Membros' },
  { id: 'publicacoes', rotulo: 'Publicações' },
  { id: 'contato', rotulo: 'Contato' },
] as const

export type Membro = {
  nome: string
  cargo: string
  foto?: { src: string; largura: number; altura: number }
  lattes?: string
  revelarFoto?: boolean
}

export const membros: readonly Membro[] = [
  {
    nome: 'Prof. Dr. Leandro Carlos de Souza',
    cargo: 'Coordenador',
    foto: { src: '/assets/professores/leandro-carlos-de-souza.jpg', largura: 569, altura: 570 },
    lattes: 'https://busca-cv-lattes.cnpq.br/curriculo/7894153744845649',
  },
  {
    nome: 'Prof. Dr. Derzu Omaia',
    cargo: 'Professor colaborador',
    foto: { src: '/assets/professores/derzu-omaia.jpg', largura: 640, altura: 640 },
    lattes: 'https://busca-cv-lattes.cnpq.br/curriculo/9344107485273463',
  },
  {
    nome: 'Miguel Lisboa',
    cargo: 'Presidente e líder de pesquisa em criptografia quântica',
    foto: { src: '/assets/professores/miguel-lisboa.png', largura: 400, altura: 400 },
    revelarFoto: true,
  },
  {
    nome: 'João V. H. Duarte',
    cargo: 'Vice-presidente e líder de pesquisa em otimização quântica',
    foto: { src: '/assets/professores/joao-v-h-duarte.png', largura: 640, altura: 640 },
    revelarFoto: true,
  },
  {
    nome: 'Victor Brasil',
    cargo: 'Diretor e líder de pesquisa em bioinformática quântica',
    foto: { src: '/assets/professores/victor-brasil.png', largura: 400, altura: 400 },
    revelarFoto: true,
  },
  {
    nome: 'José Alisson',
    cargo: 'Líder de pesquisa em aprendizagem de máquina quântica',
  },
]

export type Parceiro = {
  nome: string
  sigla: string
  href: string
  logo: string
  largura: number
  altura: number
  fundoEscuro?: boolean
}

export const parceiros: readonly Parceiro[] = [
  {
    nome: 'Universidade Federal da Paraíba (UFPB)',
    sigla: 'UFPB',
    href: 'https://www.ufpb.br/',
    logo: 'brasao-ufpb.png',
    largura: 802,
    altura: 1080,
  },
  {
    nome: 'PET Computação (UFPB)',
    sigla: 'PET',
    href: 'https://www.petccufpb.com.br/',
    logo: 'logo-pet-computacao.svg',
    largura: 582,
    altura: 304,
    fundoEscuro: true,
  },
  {
    nome: 'Centro de Informática (CI/UFPB)',
    sigla: 'CI/UFPB',
    href: 'https://www.ci.ufpb.br/',
    logo: 'logo-ci.png',
    largura: 114,
    altura: 114,
  },
  {
    nome: 'UNESCO',
    sigla: 'UNESCO',
    href: 'https://www.unesco.org/pt',
    logo: 'logo-unesco.svg',
    largura: 400,
    altura: 100,
  },
  {
    nome: 'INOVATEC-JP',
    sigla: 'INOVATEC-JP',
    href: 'https://inovatecjp.com/',
    logo: 'logo-inovatec-jp.png',
    largura: 425,
    altura: 121,
  },
  {
    nome: 'SECITEC-JP',
    sigla: 'SECITEC-JP',
    href: 'https://www.joaopessoa.pb.gov.br/secretaria/secitec/',
    logo: 'logo-secitec-jp.jpg',
    largura: 320,
    altura: 157,
  },
]

export type CanalContato = {
  rotulo: string
  valor: string
  url: string
  icone: 'instagram' | 'youtube' | 'linkedin' | 'linktree'
}

export const canaisContato: readonly CanalContato[] = [
  { rotulo: 'Instagram', valor: '@ufpbquantum', url: 'https://instagram.com/ufpbquantum', icone: 'instagram' },
  { rotulo: 'YouTube', valor: '@quasarleague', url: 'https://youtube.com/@quasarleague?si=8i7HYcKWbBYHNTbQ', icone: 'youtube' },
  { rotulo: 'LinkedIn', valor: 'Quasar UFPB', url: 'https://www.linkedin.com/company/quasar-ufpb', icone: 'linkedin' },
  { rotulo: 'Linktree', valor: 'linktr.ee/ufpbquantum', url: 'https://linktr.ee/ufpbquantum', icone: 'linktree' },
]

export type Publicacao = {
  titulo: string
  autores: string
  veiculo: string
  url: string
}

export const publicacoesQuanticas: readonly Publicacao[] = [
  {
    titulo: 'Quantum State Preparation for Classical Data Encoding',
    autores: 'MAA Lisboa, VHF Brasil, JVH Duarte, LC Souza',
    veiculo: 'Simpósio Brasileiro de Computação e Comunicação Quânticas (SBCCQ), 119-130, 2026',
    url: 'https://sol.sbc.org.br/index.php/sbccq/article/view/43269',
  },
  {
    titulo: 'Image classification of archaeological artifacts using quantum neural networks',
    autores: 'BC Guingo, LC Souza, EK da Silva, D Cisneiros, R Portugal',
    veiculo: 'Digital Applications in Archaeology and Cultural Heritage 41, e00539, 2026',
    url: 'https://www.sciencedirect.com/science/article/pii/S2212054826000469',
  },
  {
    titulo: 'Single-qudit quantum neural networks for multiclass classification',
    autores: 'LC Souza, R Portugal',
    veiculo: 'Quantum Information Processing 24 (12), 393, 2025',
    url: 'https://link.springer.com/article/10.1007/s11128-025-04998-x',
  },
  {
    titulo: 'A gate-based quantum genetic algorithm for real-valued global optimization',
    autores: 'LC Souza, LE Dardenne, R Portugal',
    veiculo: 'arXiv preprint arXiv:2511.05254, 2025',
    url: 'https://arxiv.org/abs/2511.05254',
  },
  {
    titulo: 'Regression and classification with single-qubit quantum neural networks',
    autores: 'LC Souza, BC Guingo, G Giraldi, R Portugal',
    veiculo: 'arXiv preprint arXiv:2412.09486, 2024',
    url: 'https://arxiv.org/abs/2412.09486',
  },
]
