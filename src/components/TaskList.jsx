import TaskItem from "./TaskItem"

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <p className="text-gray-400 text-center mt-4">No hay tareas aún.</p>
  }

  return (
    <div className="flex flex-col gap-2">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  )
}