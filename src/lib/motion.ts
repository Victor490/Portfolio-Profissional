/**
 * Features do Motion carregadas sob demanda via <LazyMotion>.
 *
 * Uso (apenas em componentes que precisam de layout/gestos, ex.: projeto expansível):
 *
 *   import { LazyMotion, m } from 'motion/react'
 *   import { loadMotionFeatures } from '@/lib/motion'
 *
 *   <LazyMotion features={loadMotionFeatures} strict>
 *     <m.article layout>…</m.article>
 *   </LazyMotion>
 *
 * Nunca use o componente `motion.*` completo: ele inclui todas as features no bundle.
 */
export const loadMotionFeatures = () => import('motion/react').then((mod) => mod.domMax)
