import { useState, useEffect } from "react"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"

const API = import.meta.env.VITE_API_URL

export default function App() {
  const [tasks, setTasks]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    fetch(`${API}/tasks`)
      .then(res => res.json())
      .then(data => { setTasks(data); setLoading(false) })
      .catch(() => { setError("Error al cargar las tareas"); setLoading(false) })
  }, [])

  function handleTaskCreated(newTask) {
    setTasks(prev => [...prev, newTask])
  }

  async function handleToggle(task) {
    const res = await fetch(`${API}/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completada: !task.completada }),
    })
    if (res.ok) {
      const updated = await res.json()
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
    }
  }

  async function handleDelete(id) {
    const confirm = window.confirm("¿Seguro que quieres eliminar esta tarea?")
    if (!confirm) return

    const res = await fetch(`${API}/tasks/${id}`, { method: "DELETE" })
    if (res.ok) {
      setTasks(prev => prev.filter(t => t.id !== id))
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Lista de Tareas</h1>

        <TaskForm onTaskCreated={handleTaskCreated} />

        {loading && <p className="text-center text-gray-400">Cargando...</p>}
        {error   && <p className="text-center text-red-400">{error}</p>}

        {!loading && !error && (
          <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}