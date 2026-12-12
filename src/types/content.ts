export type SocialLinks = {
  github?: string
  linkedin?: string
  instagram?: string
  email?: string
}

export type Project = {
  slug: string
  title: string
  category: string
  year: number
  summary: string
  /** Caminho em /public, preferencialmente .avif/.webp */
  cover?: string
  /** Vídeo curto de preview (mp4/webm, sem áudio, < 2 MB) */
  preview?: string
  links?: { live?: string; repo?: string }
}

export type StackGroup = { label: string; items: string[] }

export type Chapter = {
  /** id da âncora (#id) */
  id: string
  /** Número exibido — os capítulos são de fato uma sequência */
  number: string
  title: string
  /** false enquanto o capítulo ainda não foi construído */
  available: boolean
}

/** Tratamento visual aplicado ao retrato (filtros CSS + luz). */
export type PortraitTreatment = 'mono' | 'warm-mono' | 'color'

export type Portrait = {
  /**
   * Arquivos do retrato em /public. Deixe `undefined` para exibir o placeholder.
   * Recomendado: AVIF + WebP, 1600×2000 (4:5), e uma versão 800×1000 para mobile.
   */
  src?: {
    avif?: string
    webp?: string
    fallback: string
    /** Versões menores para telas estreitas (opcional) */
    avifSmall?: string
    webpSmall?: string
  }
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

/** Item que precisa de confirmação do Victor antes da publicação. */
export type PendingItem = { field: string; note: string }

export type SiteContent = {
  name: { first: string; last: string }
  /** Posicionamento profissional (em inglês, renderizado com lang="en") */
  role: string
  location: string
  /** Fuso para o relógio local exibido no site */
  utcOffsetMinutes: number
  url: string
  hero: {
    /** Frase de posicionamento — RASCUNHO até confirmação */
    statement: string
  }
  portrait: Portrait
  presentation: Presentation
  chapters: Chapter[]
  social: SocialLinks
  projects: Project[]
  stack: StackGroup[]
  /** Bloqueia a publicação enquanto não estiver vazio (npm run check:publish) */
  pending: PendingItem[]
}
