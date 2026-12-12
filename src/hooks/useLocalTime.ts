import { useEffect, useState } from 'react'

/** Hora local (HH:MM) num fuso, atualizada a cada minuto. */
export function useLocalTime(timeZone: string): string {
  const [time, setTime] = useState(() => format(timeZone))

  useEffect(() => {
    let interval: number | undefined
    const tick = () => setTime(format(timeZone))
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
  }, [timeZone])

  return time
}

function format(timeZone: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(new Date())
}
