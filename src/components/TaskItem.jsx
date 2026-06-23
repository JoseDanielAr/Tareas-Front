export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-200 rounded px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completada}
          onChange={() => onToggle(task)}
          className="w-4 h-4 cursor-pointer"
        />
        <span className={task.completada ? "line-through text-gray-400" : "text-gray-800"}>
          {task.titulo}
        </span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-400 hover:text-red-600 text-sm"
      >
        Eliminar
      </button>
    </div>
  )
}