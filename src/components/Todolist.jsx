import React, { useState } from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onEditTodo, onDeleteTodo, onToggleComplete }) {
  const [filter, setFilter] = useState('all')
  
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>Belum ada tugas</h3>
        <p>Silakan tambah tugas baru menggunakan form di atas</p>
      </div>
    )
  }

  return (
    <div className="todo-list-container">
      <div className="todo-stats">
        <div className="stats-info">
          <span className="stat-badge">📋 Total: {stats.total}</span>
          <span className="stat-badge">✅ Selesai: {stats.completed}</span>
          <span className="stat-badge">⏳ Aktif: {stats.active}</span>
        </div>
        
        <div className="filter-buttons">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="stat-badge">
            <option value="all">Semua</option>
            <option value="active">Aktif</option>
            <option value="completed">Selesai</option>
          </select>
        </div>
      </div>
      
      <div className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onEdit={onEditTodo}
            onDelete={onDeleteTodo}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>
    </div>
  )
}

export default TodoList