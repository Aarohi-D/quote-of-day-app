import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:8000/quote'

export default function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchQuote() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      const data = await res.json()
      setQuote(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to fetch quote')
      setQuote(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <div className="badge">Quote of the Day</div>
        </header>

        <main className="content">
          {loading && <p className="muted">Loading…</p>}
          {!loading && error && (
            <div className="error" role="alert">
              <div className="errorTitle">Couldn’t load a quote</div>
              <div className="errorBody">{error}</div>
            </div>
          )}
          {!loading && !error && quote && (
            <>
              <blockquote className="quote">“{quote.text}”</blockquote>
              <p className="author">— {quote.author}</p>
            </>
          )}
        </main>

        <footer className="footer">
          <button className="button" onClick={fetchQuote} disabled={loading}>
            {loading ? 'Fetching…' : 'New Quote'}
          </button>
        </footer>
      </div>
    </div>
  )
}

