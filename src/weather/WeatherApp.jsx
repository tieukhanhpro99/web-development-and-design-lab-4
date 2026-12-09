import { useState } from 'react'

const apiKey = import.meta.env.VITE_WEATHER_KEY?.trim()
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })

export default function WeatherApp() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(event) {
    event.preventDefault()
    const query = city.trim()
    if (!query || loading || !apiKey) return

    setLoading(true)
    setError('')
    setWeather(null)
    try {
      const params = new URLSearchParams({ q: query, units: 'metric', appid: apiKey })
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?${params}`)
      if (response.status === 404) throw new Error('City not found. Try a different spelling.')
      if (response.status === 401) throw new Error('Weather service error (401). Check your API key.')
      if (!response.ok) throw new Error(`Weather service error (${response.status}). Try again.`)
      setWeather(await response.json())
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="card">
      <h1>Weather Lookup</h1>
      <form className="input-row" onSubmit={handleSearch}>
        <input
          type="text"
          aria-label="City name"
          placeholder="Enter a city name"
          value={city}
          onChange={event => setCity(event.target.value)}
          required
        />
        <button type="submit" disabled={loading || !apiKey}>Search</button>
      </form>

      {!apiKey && <p className="muted">Add <code>VITE_WEATHER_KEY</code> to <code>.env</code> and restart Vite to enable search.</p>}
      {loading && <p role="status">Loading...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {weather && (
        <section className="weather-result">
          <h2>{weather.name}, {regionNames.of(weather.sys.country)}</h2>
          <p className="temperature">{Math.round(weather.main.temp)}°C</p>
          <p className="weather-description">{weather.weather[0].description}</p>
          <p className="muted">Feels like {Math.round(weather.main.feels_like)}°C · Humidity {weather.main.humidity}%</p>
        </section>
      )}
    </main>
  )
}
