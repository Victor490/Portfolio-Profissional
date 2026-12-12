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
  hero: { statement: string }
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

/** Trecho de código de exemplo (nunca código de cliente ou de sistema real). */
export type CodeSample = {
  /** Nome exibido (ex.: 'COBOL', 'Java') */
  language: string
  /** Usado no realce de sintaxe */
  syntax: 'cobol' | 'java'
  lines: string[]
}

/** Antes → depois, transformado com o scroll (capítulo 03) */
export type CodeShowcase = {
  /** Legenda obrigatória: deixa claro que é um exemplo ilustrativo */
  caption: string
  from: CodeSample
  to: CodeSample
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
  /** Exemplo de código ilustrando o desafio (opcional) */
  showcase?: CodeShowcase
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
export type ProjectStatus = 'no-ar' | 'em-desenvolvimento' | 'uso-interno'

export type Project = {
  slug: string
  title: string
  /** Categoria curta (ex.: 'Site institucional', 'Automação RPA') */
  kind: string
  year?: number
  status?: ProjectStatus
  /** Uma frase: o que é */
  summary: string
  context?: string
  problem?: string
  solution?: string
  /** Minha participação */
  role?: string
  /** Só resultados comprovados */
  results?: string[]
  stack: string[]
  links?: { live?: string; repo?: string }
  cover?: Shot
  /**
   * Imagem que segue o cursor ao passar sobre o título (só desktop). Sem ela, o
   * preview é tipográfico. Ignorada em projetos confidenciais.
   */
  preview?: Shot
  gallery?: Shot[]
  /**
   * Projeto sob confidencialidade: nunca exibe imagens, links, nomes de clientes
   * ou sistemas; só a natureza do trabalho.
   */
  confidential?: boolean
}

/* ------------------------------------------------------------------ */
/* 05 · Empreendedorismo                                               */
/* ------------------------------------------------------------------ */

export type Service = { title: string; text: string }

export type Business = {
  name: string
  /** Frase de abertura da cena */
  statement: string
  /** Papel do Victor na empresa. Vazio = não exibe (a confirmar). */
  role?: string
  intro: string
  services: Service[]
  /** Site oficial. Vazio = o link "Conhecer a empresa" não aparece. */
  url: string
  photo?: Portrait
}

/* ------------------------------------------------------------------ */
/* 06 · Competências                                                   */
/* ------------------------------------------------------------------ */

export type Capability = {
  name: string
  /**
   * Onde a competência aparece na trajetória ou nos projetos (nomes exibidos).
   * Vazio = item não interativo.
   */
  usedIn?: string[]
}

export type CapabilityArea = {
  id: string
  title: string
  /** Como a área aparece na prática, numa frase factual */
  practice: string
  items: Capability[]
}

/* ------------------------------------------------------------------ */
/* 07 · Contato                                                        */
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
export type PendingItem = { field: string; note: string }
