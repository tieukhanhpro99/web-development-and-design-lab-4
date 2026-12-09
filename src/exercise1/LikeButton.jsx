import { useState } from 'react'

export default function LikeButton() {
  const [liked, setLiked] = useState(false)

  return (
    <section className="card warmup-card">
      <h2>Like Button</h2>
      <div className="like-row">
        <button
          className={liked ? 'heart filled' : 'heart'}
          type="button"
          aria-label={liked ? 'Unlike' : 'Like'}
          aria-pressed={liked}
          onClick={() => setLiked(previous => !previous)}
        >
          <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
        </button>
        <span aria-live="polite">{liked ? '1 like' : '0 likes'}</span>
      </div>
    </section>
  )
}
