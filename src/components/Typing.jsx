import { useEffect, useState } from 'react'

// Types a word, pauses, deletes it, then moves to the next word
export default function Typing({ words }) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let delay = deleting ? 40 : 80
    if (!deleting && text === word) delay = 1500
    if (deleting && text === '') delay = 300

    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true)
      else if (deleting && text === '') { setDeleting(false); setIndex((n) => n + 1) }
      else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, index, words])

  return (
    <>
      <span>{text}</span>
      <span className="cursor" aria-hidden="true">|</span>
    </>
  )
}
