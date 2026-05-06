import { useEffect, useState } from 'react'
import './App.css'

const CAT_API = 'https://api.freeapi.app/api/v1/public/cats/cat/random'

function App() {
  const [imageUrl, setImageUrl] = useState(null)
  const [breedInfo, setBreedInfo] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  const fetchCat = async () => {
    setStatus('loading')
    setError(null)

    try {
      const response = await fetch(CAT_API)
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`)
      }

      const data = await response.json()
      const image = data?.data?.image
      const metadata = data?.data

      if (!image) {
        throw new Error('No cat image returned by the API')
      }

      setImageUrl(image)
      setBreedInfo({
        name: metadata?.name || 'Unknown breed',
        origin: metadata?.origin || 'Unknown origin',
        temperament: metadata?.temperament || 'Unknown temperament',
        lifeSpan: metadata?.life_span || 'Unknown life span',
      })
      setStatus('loaded')
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Unable to load cat')
      setStatus('error')
    }
  }

  useEffect(() => {
    fetchCat()
  }, [])

  return (
    <main className="app-shell">
      <section className="viewer-card">
        <div className="hero-panel">
          <div>
            <p className="eyebrow">Random Cat Viewer</p>
            <h1>Discover a new cat every time</h1>
            <p className="lead">
              Fetch a fresh cat image from FreeAPI and watch the viewer update automatically.
            </p>
          </div>
          <button
            type="button"
            className="fetch-button"
            onClick={fetchCat}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Loading cat…' : 'Show another cat'}
          </button>
        </div>

        <div className="cat-frame" aria-live="polite">
          {status === 'loading' && <div className="placeholder">Fetching a playful cat…</div>}
          {status === 'error' && <div className="placeholder error">{error}</div>}
          {status === 'loaded' && imageUrl && (
            <img src={imageUrl} alt="A random cat" className="cat-image" />
          )}
        </div>

        <div className="meta-panel">
          {status === 'loaded' && breedInfo ? (
            <div className="meta-grid">
              <div>
                <span className="meta-label">Breed</span>
                <p>{breedInfo.name}</p>
              </div>
              <div>
                <span className="meta-label">Origin</span>
                <p>{breedInfo.origin}</p>
              </div>
              <div>
                <span className="meta-label">Temperament</span>
                <p>{breedInfo.temperament}</p>
              </div>
              <div>
                <span className="meta-label">Life span</span>
                <p>{breedInfo.lifeSpan}</p>
              </div>
            </div>
          ) : (
            <p className="small-note">Tap the button to see a random cat image.</p>
          )}
        </div>
      </section>

      <footer className="app-footer">
        Powered by <a href="https://api.freeapi.app" target="_blank" rel="noreferrer">FreeAPI Cat API</a>
      </footer>
    </main>
  )
}

export default App
