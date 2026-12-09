export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? 'completed' : ''}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button
        type="button"
        className="delete-task"
        aria-label={`Delete ${todo.text}`}
        onClick={() => onDelete(todo.id)}
      >
        ✕
      </button>
    </li>
  )
}
