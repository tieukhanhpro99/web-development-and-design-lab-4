import { useEffect, useEffectEvent, useState } from 'react'

export default function RandomText({ title, buttonLabel, getText, errorMessage }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load(signal) {
    setLoading(true)
    setError('')
    try {
      setResult(await getText(signal))
    } catch {
      if (!signal?.aborted) setError(errorMessage)
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }

  const loadOnMount = useEffectEvent(load)
  useEffect(() => {
    const controller = new AbortController()
    loadOnMount(controller.signal)
    return () => controller.abort()
  }, [])

  return (
    <main className="card random-app">
      <h1>{title}</h1>
      <div className="random-result" aria-busy={loading}>
        {result && (
          <figure className={loading || error ? 'placeholder' : undefined}>
            <blockquote>{result.text}</blockquote>
            {result.author && <figcaption>{result.author}</figcaption>}
          </figure>
        )}
        {loading && <p className="result-status" role="status">Loading...</p>}
        {error && <p className="result-status error" role="alert">{error}</p>}
      </div>
      <button type="button" disabled={loading} onClick={() => load()}>{buttonLabel}</button>
    </main>
  )
}
