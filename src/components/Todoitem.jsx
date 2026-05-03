import React, { useState } from 'react'

function TodoItem({ todo, onEdit, onDelete, onToggleComplete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description,
    priority: todo.priority
  })

  const priorityLabels = {
    high: { text: 'Tinggi', class: 'priority-high' },
    medium: { text: 'Sedang', class: 'priority-medium' },
    low: { text: 'Rendah', class: 'priority-low' }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    if (!editData.title.trim()) {
      alert('Judul tidak boleh kosong!')
      return
    }
    onEdit(todo.id, editData)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <h3>✏️ Edit Tugas</h3>
            <button className="close-modal" onClick={() => setIsEditing(false)}>✕</button>
          </div>
          <form onSubmit={handleEditSubmit}>
            <div className="form-group">
              <label>Judul Tugas</label>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Deskripsi</label>
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({...editData, description: e.target.value})}
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Prioritas</label>
              <select 
                value={editData.priority}
                onChange={(e) => setEditData({...editData, priority: e.target.value})}
              >
                <option value="high">Tinggi</option>
                <option value="medium">Sedang</option>
                <option value="low">Rendah</option>
              </select>
            </div>
            <button type="submit" className="btn-submit">Simpan Perubahan</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo.id)}
      />
      
      <div className="todo-content">
        <h3 className="todo-title">{todo.title}</h3>
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        <div className="todo-meta">
          <span className={`priority-badge ${priorityLabels[todo.priority].class}`}>
            {priorityLabels[todo.priority].text}
          </span>
          <span className="date-badge">
            📅 {formatDate(todo.createdAt)}
          </span>
        </div>
      </div>
      
      <div className="todo-actions">
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          ✏️
        </button>
        <button className="delete-btn" onClick={() => onDelete(todo.id)}>
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TodoItem