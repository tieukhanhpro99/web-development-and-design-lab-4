import { useEffect, useState } from 'react'
import TodoForm from './TodoForm.jsx'
import TodoList from './TodoList.jsx'

const storageKey = 'lab4-todo-app-items'

const sampleTodos = [
  { id: 'jsx', text: 'Learn JSX', completed: true },
  { id: 'components', text: 'Build a component tree', completed: false },
  { id: 'state', text: 'Meet useState next lab', completed: false },
]

function readTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(saved)) return saved
  } catch {
    // Start with the sample tasks if storage is unavailable or invalid.
  }
  return sampleTodos
}

export default function TodoApp({ persist = false }) {
  const [todos, setTodos] = useState(() => (persist ? readTodos() : sampleTodos))

  useEffect(() => {
    if (persist) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(todos))
      } catch {
        // Keep the current list usable even when the browser blocks storage.
      }
    }
  }, [persist, todos])

  function addTodo(text) {
    const todo = { id: crypto.randomUUID(), text, completed: false }
    setTodos(previous => [...previous, todo])
  }

  function toggleTodo(id) {
    setTodos(previous => previous.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  function deleteTodo(id) {
    setTodos(previous => previous.filter(todo => todo.id !== id))
  }

  return (
    <main className="card todo-app">
      <h1>{persist ? 'Persistent Todo List' : 'My Tasks'}</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </main>
  )
}
