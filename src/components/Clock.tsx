import { useEffect, useState } from 'react'
import { dateLineOf, weekdayOf } from '../lib/date'

interface ClockProps {
  showSeconds: boolean
}

export function Clock({ showSeconds }: ClockProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const ss = String(now.getSeconds()).padStart(2, '0')

  return (
    <div className="clock-main">
      <p className="date-line">
        <span className="youbi">{weekdayOf(now)},</span>
        <span>{dateLineOf(now)}</span>
      </p>
      <h1 className="clock-time">
        {hh}:{mm}
        {showSeconds && <span className="clock-seconds">{ss}</span>}
      </h1>
    </div>
  )
}
