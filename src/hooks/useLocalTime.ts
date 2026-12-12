import { useEffect, useState } from 'react'

/** Ocupa o mesmo espaço da hora (dígitos tabulares) enquanto ela não é calculada. */
export const TIME_PLACEHOLDER = '00:00'

/**
 * Hora local (HH:MM) num deslocamento fixo de UTC, atualizada a cada minuto.
 *
 * Sem `Intl.DateTimeFormat({ timeZone })`: carregar os dados de fuso custava ~60 ms
 * de CPU (celular médio) e virava tarefa longa no carregamento. Retorna `null` no
 * primeiro render (o componente reserva o espaço com TIME_PLACEHOLDER).
 */
export function useLocalTime(utcOffsetMinutes: number): string | null {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(format(utcOffsetMinutes))
    tick()
    let interval: number | undefined
    // Alinha a atualização à virada do minuto
    const timeout = window.setTimeout(
      () => {
        tick()
        interval = window.setInterval(tick, 60_000)
      },
      60_000 - (Date.now() % 60_000),
    )
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [utcOffsetMinutes])

  return time
}

function format(utcOffsetMinutes: number): string {
  const d = new Date(Date.now() + utcOffsetMinutes * 60_000)
  const hh = String(d.getUTCHours()).padStart(2, '0')
  const mm = String(d.getUTCMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}
