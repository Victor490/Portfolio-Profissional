import { useRef } from 'react'
import { site } from '@/content/site'
import { DotGrid } from '@/components/motion/DotGrid'
import { ScrambleText } from '@/components/motion/ScrambleText'
import { HeroCta } from './HeroCta'
import { HeroName } from './HeroName'
import { Portrait } from './Portrait'
import { ScrollCue } from './ScrollCue'
import { useHeroMotion } from './useHeroMotion'
import './hero.css'

/**
 * Capítulo 01 — Hero.
 *
 * Mobile: retrato em sangria no topo, nome ocupando a largura inteira sobre a base da foto.
 * Desktop: retrato à direita em altura total; o nome atravessa da margem esquerda para
 * dentro da foto. Texto sempre alinhado à esquerda.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const next = site.chapters[1]
  useHeroMotion(ref)

  return (
    <section
      ref={ref}
      id="inicio"
      data-chapter
      aria-label={site.chapters[0]?.title}
      className="hero relative isolate h-svh min-h-[40rem] overflow-hidden lg:min-h-[45rem]"
    >
      {/* Grade de pontos atrás do retrato: aparece na área livre (esquerda / base) */}
      <DotGrid className="hero-fade absolute inset-0" />

      <Portrait
        portrait={site.portrait}
        className="absolute inset-x-0 top-0 h-[74%] md:inset-y-0 md:left-[42%] md:h-auto lg:left-[47%]"
      />

      <div
        data-hero-content
        className="relative z-10 flex h-full flex-col justify-end px-margin pb-[max(1.5rem,env(safe-area-inset-bottom))] md:pb-10 lg:pb-12"
      >
        {/* Nome + frase. No desktop a frase se encaixa ao lado de "Gabriel" (estreito),
            alinhada à base do nome: um bloco editorial único. */}
        <div className="@container relative md:w-[88%] lg:w-[80%]">
          <HeroName first={site.name.first} last={site.name.last} />
          <div
            data-hero-statement
            className="hero-fade mt-5 flex max-w-[34ch] flex-col gap-2 md:mt-8 lg:absolute lg:bottom-[0.4cqw] lg:left-[60cqw] lg:mt-0 lg:max-w-[min(25rem,36cqw)]"
          >
            <p className="text-lead text-paper">
              {/* Decodifica junto com o fade-in da frase (950 ms, hero.css) */}
              <ScrambleText text={site.hero.statement} notBefore={950} duration={1.4} />
            </p>
            <p className="text-caption text-silver">
              <span lang="en" className="block text-paper/90">
                {site.role}
              </span>
              <span className="block">{site.location}</span>
            </p>
            <HeroCta
              label={site.hero.cta.label}
              target={site.hero.cta.target}
              className="mt-3 self-start"
            />
          </div>
        </div>
      </div>

      {next && (
        <ScrollCue
          targetId={next.id}
          className="hero-fade absolute right-margin bottom-4 z-10 md:bottom-8 lg:bottom-10"
        />
      )}
    </section>
  )
}
