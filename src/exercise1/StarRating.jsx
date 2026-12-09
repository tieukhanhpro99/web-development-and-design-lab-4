import { useState } from 'react'

const scores = [1, 2, 3, 4, 5]

export default function StarRating() {
  const [rating, setRating] = useState(0)

  return (
    <section className="card warmup-card">
      <h2>Star Rating</h2>
      <div className="stars" role="group" aria-label="Rate from 1 to 5 stars">
        {scores.map(score => (
          <button
            key={score}
            type="button"
            className={score <= rating ? 'star filled' : 'star'}
            aria-label={`Rate ${score} out of 5`}
            aria-pressed={score === rating}
            onClick={() => setRating(score)}
          >
            <span aria-hidden="true">{score <= rating ? '★' : '☆'}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite">{rating ? `You rated: ${rating}/5` : 'Click a star to rate'}</p>
    </section>
  )
}
