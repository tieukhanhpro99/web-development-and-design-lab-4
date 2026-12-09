import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const task = text.trim()
    if (task) {
      onAdd(task)
      setText('')
    }
  }

  return (
    <form className="input-row" onSubmit={handleSubmit}>
      <input
        type="text"
        aria-label="New task"
        placeholder="What needs to be done?"
        value={text}
        onChange={event => setText(event.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}
