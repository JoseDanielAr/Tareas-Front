export default function TaskForm({ onTaskCreated }) {
  async function handleSubmit(e) {
    e.preventDefault()
    const titulo = e.target.titulo.value.trim()

    if (!titulo) return

    const res = await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo }),
    })

    if (res.ok) {
      const newTask = await res.json()
      onTaskCreated(newTask)
      e.target.reset()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        name="titulo"
        placeholder="Nueva tarea..."
        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Agregar
      </button>
    </form>
  )
}