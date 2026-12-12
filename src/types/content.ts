/**
 * Tipos do conteúdo do site. Todo texto e todo dado pessoal vivem em `src/content/`;
 * os componentes só leem estes tipos. Campo opcional vazio = não renderiza.
 */

/* ------------------------------------------------------------------ */
/* Mídia                                                               */
/* ------------------------------------------------------------------ */

/** Imagem responsiva em /public. AVIF/WebP recomendados; `fallback` é obrigatório. */
export type ImageSource = {
  avif?: string
  webp?: string
  fallback: string
  /** Versões menores para telas estreitas (opcional) */
  avifSmall?: string
  webpSmall?: string
}

/** Tratamento visual aplicado a fotos (filtros CSS + luz). */
export type PortraitTreatment = 'mono' | 'warm-mono' | 'color'

export type Portrait = {
  /** Deixe `undefined` para exibir o placeholder neutro. */
  src?: ImageSource
  width: number
  height: number
  alt: string
  /** Ponto focal em % (0–100). Ex.: rosto no terço superior → { x: 50, y: 28 } */
  focus: { x: number; y: number }
  /** Zoom de enquadramento (1 = sem zoom, até ~1.3) */
  zoom: number
  treatment: PortraitTreatment
  /** Intensidade da luz tungstênio sobre a foto (0–1) */
  light: number
}

/** Captura real de um projeto (nunca mockup fictício). */
export type Shot = {
  src: ImageSource
  width: number
  height: number
  alt: string
}

/* ------------------------------------------------------------------ */
/* Navegação                                                           */
/* ------------------------------------------------------------------ */

export type Chapter = {
  /** id da âncora (#id) */
  id: string
  /** Número exibido: os capítulos são de fato uma sequência */
  number: string
  title: string
  /** false enquanto o capítulo ainda não foi construído */
  available: boolean
}

/* ------------------------------------------------------------------ */
/* 01 · Perfil                                                         */
/* ------------------------------------------------------------------ */

export type Profile = {
  name: { first: string; last: string }
  /** Posicionamento profissional (em inglês, renderizado com lang="en") */
  role: string
  location: string
  /** Deslocamento de UTC em minutos para o relógio do header (São Paulo = -180) */
  utcOffsetMinutes: number
  /**
   * Domínio definitivo, sem barra final (ex.: 'https://victorgabriel.dev').
   * Vazio = canonical, og:url, og:image absoluta e sitemap não são gerados.
   */
  url: string
  /** Descrição curta para buscadores e prévias de compartilhamento (até ~155 caracteres) */
  description: string
  hero: {
    statement: string
    /** Botão de ação da primeira tela: leva a um capítulo (id da âncora) */
    cta: { label: string; target: string }
  }
  portrait: Portrait
}

/* ------------------------------------------------------------------ */
/* 02 · Apresentação                                                   */
/* ------------------------------------------------------------------ */

/** Um fato da ficha do capítulo 02 (lista de definição). */
export type Fact = { term: string; detail: string }

/** Uma das frentes de atuação (Engenharia, Automação, Negócio). */
export type Front = { title: string; text: string }

export type Presentation = {
  /** Manifesto em duas frases: a primeira se apaga, a segunda acende com o scroll. */
  manifesto: { quiet: string; loud: string }
  intro: string
  facts: Fact[]
  fronts: Front[]
  /** Segunda fotografia (opcional), vertical 4:5 */
  portrait: Portrait
}

/* ------------------------------------------------------------------ */
/* 03 · Trajetória                                                     */
/* ------------------------------------------------------------------ */

export type ExperienceRole = {
  title: string
  /** Período legível (ex.: 'mar. 2022 — mar. 2024'). Omita se não confirmado. */
  period?: string
}

/** Cliente atendido numa experiência (nome + o que foi feito) */
export type Client = {
  name: string
  work: string
  /** slug do projeto em projects.ts: o nome vira atalho para o card */
  project?: string
}

export type Experience = {
  /** Âncora da cena (#exp-<id>) */
  id: string
  company: string
  /** Área de atuação: usada enquanto o cargo exato não estiver confirmado */
  area: string
  /** Cargos confirmados, em ordem. Vazio = não exibe a lista. */
  roles: ExperienceRole[]
  period: {
    /** Elemento gráfico oversized (ex.: '2022'). Curto: até ~6 caracteres. */
    display: string
    /** Detalhe legível ao lado (opcional) */
    detail?: string
  }
  summary: string
  /** O desafio central, numa frase */
  challenge?: string
  responsibilities: string[]
  skills: string[]
  technologies: string[]
  /** Transformação tecnológica em tipografia, ilustrando o desafio (ex.: COBOL → Java) */
  shift?: { from: string; to: string }
  /** Clientes atendidos (exibidos como lista na cena) */
  clients?: Client[]
}

export type Trajectory = {
  /** Frase do conceito, abaixo do título do capítulo */
  lead: string
  experiences: Experience[]
  /** Encerramento: a última palavra se "constrói" com o scroll */
  closing: { lead: string; build: string }
}

/* ------------------------------------------------------------------ */
/* 04 · Projetos                                                       */
/* ------------------------------------------------------------------ */

/** `undefined` = status não confirmado (não é exibido). */
export type ProjectStatus = 'em-producao' | 'concluido' | 'em-desenvolvimento' | 'em-validacao'

/** Número em destaque no card (ex.: { value: '4 h', label: 'por filial' }) */
export type ProjectMetric = { value: string; label: string }

/** Uma parte dos detalhes técnicos: texto, lista ou os dois */
export type DetailSection = { term: string; text?: string; list?: string[] }

export type Project = {
  slug: string
  title: string
  /** Categoria curta (ex.: 'Site institucional', 'Automação RPA') */
  kind: string
  year?: number
  status?: ProjectStatus
  /** Uma frase: o que é */
  summary: string
  /** Objetivo empresarial, numa frase */
  objective?: string
  context?: string
  problem?: string
  solution?: string
  /** Minha participação */
  role?: string
  /** Só resultados comprovados */
  results?: string[]
  /** Outras partes dos detalhes técnicos (ex.: arquitetura, módulos), na ordem dada */
  sections?: DetailSection[]
  stack: string[]
  /** "Ver ao vivo" (live) e "Código" (repo): só URLs verificadas */
  links?: { live?: string; repo?: string }
  /**
   * Texto alternativo da imagem do card. A imagem em si é o arquivo
   * public/projects/<slug>.webp: aparece sozinha quando existe no build.
   */
  imageAlt?: string
  /** Números em destaque no card (número grande + legenda). Só com fonte. */
  metrics?: ProjectMetric[]
  /** Observação logo abaixo dos números (ex.: "estimativa do esforço manual") */
  metricsNote?: string
  /** Uma linha de resultado ou impacto, só com comprovação. Ex.: 'Reduziu 20 h/mês de conferência' */
  impact?: string
  /**
   * Imagem que segue o cursor ao passar sobre o título (só desktop). Sem ela, o
   * preview é tipográfico. Ignorada em projetos confidenciais.
   */
  preview?: Shot
  /**
   * Projeto sob confidencialidade: nunca exibe imagens, links, nomes de clientes
   * ou sistemas; só a natureza do trabalho.
   */
  confidential?: boolean
}

/* ------------------------------------------------------------------ */
/* Rote Solution                                                       */
/* ------------------------------------------------------------------ */

export type Business = {
  name: string
  /** Site oficial. Vazio = não aparece no contato. */
  url: string
}

/* ------------------------------------------------------------------ */
/* 05 · Stack tecnológica                                             */
/* ------------------------------------------------------------------ */

export type StackCategory = {
  id: string
  /** Nome da categoria (em inglês, como no mercado) */
  title: string
  items: string[]
}

export type Stack = {
  /** Frase curta abaixo do título do capítulo */
  lead: string
  categories: StackCategory[]
}

/* ------------------------------------------------------------------ */
/* 06 · Contato                                                        */
/* ------------------------------------------------------------------ */

export type Contact = {
  statement: { lead: string; key: string }
  /**
   * Linha de terminal acima da frase (decorativa). Com e-mail preenchido, o site
   * acrescenta `--email` ao comando.
   */
  terminal: { prompt: string; command: string }
  /** Endereço de e-mail profissional. Vazio = não exibe. */
  email: string
  /** WhatsApp: número só com dígitos (DDI + DDD) e mensagem pré-preenchida. Vazio = não exibe. */
  whatsapp: { number: string; message: string }
  /** URLs completas. Vazio = não exibe. */
  linkedin: string
  github: string
  instagram: string
  /** Caminho do PDF em /public (ex.: '/cv/victor-gabriel.pdf'). Vazio = não exibe. */
  resume: string
}

/* ------------------------------------------------------------------ */
/* Publicação                                                          */
/* ------------------------------------------------------------------ */

/** Item que precisa de confirmação do Victor antes da publicação. */
/**
 * Pendência de conteúdo. `required: true` bloqueia a publicação; as demais são
 * informações opcionais, omitidas da versão pública até serem confirmadas.
 */
export type PendingItem = { field: string; note: string; required?: boolean }
