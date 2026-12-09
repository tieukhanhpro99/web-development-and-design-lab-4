import { createRoot } from 'react-dom/client'
import LikeButton from './exercise1/LikeButton.jsx'
import StarRating from './exercise1/StarRating.jsx'
import TodoApp from './todos/TodoApp.jsx'
import RandomAdvice from './random/RandomAdvice.jsx'
import RandomQuote from './random/RandomQuote.jsx'
import WeatherApp from './weather/WeatherApp.jsx'
import GitHubProfile from './github/GitHubProfile.jsx'
import './style.css'

const pages = {
  warmup: (
    <main className="warmup-page">
      <h1>Like Button & Star Rating</h1>
      <LikeButton />
      <StarRating />
    </main>
  ),
  todos: <TodoApp />,
  'persistent-todos': <TodoApp persist />,
  advice: <RandomAdvice />,
  quotes: <RandomQuote />,
  weather: <WeatherApp />,
  github: <GitHubProfile />,
}

const root = document.getElementById('root')
createRoot(root).render(pages[root.dataset.page])
