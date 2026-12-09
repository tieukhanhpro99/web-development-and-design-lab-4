import { useState } from 'react'

export default function GitHubProfile() {
  const [username, setUsername] = useState('')
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(event) {
    event.preventDefault()
    const query = username.trim()
    if (!query || loading) return

    setLoading(true)
    setError('')
    setProfile(null)
    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(query)}`)
      if (response.status === 404) throw new Error('User not found.')
      if (response.status === 403 || response.status === 429) {
        throw new Error('Rate limit reached. Try again later.')
      }
      if (!response.ok) throw new Error(`GitHub service error (${response.status}). Try again.`)
      setProfile(await response.json())
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="card">
      <h1>GitHub Profile Lookup</h1>
      <form className="input-row" onSubmit={handleSearch}>
        <input
          type="text"
          aria-label="GitHub username"
          placeholder="Enter a GitHub username"
          value={username}
          onChange={event => setUsername(event.target.value)}
          autoCapitalize="none"
          spellCheck={false}
          required
        />
        <button type="submit" disabled={loading}>Search</button>
      </form>

      {loading && <p className="loading" role="status"><span className="spinner" aria-hidden="true" />Loading...</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {profile && (
        <section className="profile-result">
          <img src={profile.avatar_url} width="80" height="80" alt={`${profile.login} avatar`} />
          <div>
            <h2>{profile.name || profile.login}</h2>
            {profile.bio && <p>{profile.bio}</p>}
            <dl>
              <div><dt>Followers</dt><dd>{profile.followers}</dd></div>
              <div><dt>Public repos</dt><dd>{profile.public_repos}</dd></div>
            </dl>
          </div>
        </section>
      )}
    </main>
  )
}
