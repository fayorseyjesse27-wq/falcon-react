import { useEffect, useState } from 'react'

export default function SplitFlapText({ text, className = '' }) {
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= text.length) {
        setDisplayText(text.substring(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 80)

    return () => clearInterval(interval)
  }, [text])

  return (
    <span className={className}>
      {displayText}
      {displayText.length < text.length && (
        <span className="inline-block w-2 h-6 bg-accent ml-1 animate-pulse" />
      )}
    </span>
  )
}
