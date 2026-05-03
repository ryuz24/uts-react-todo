import React, { useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert('Judul tugas tidak boleh kosong!')
      return
    }

    onAddTodo(formData)
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      priority: 'medium'
    })
  }

  return (
    <div className="form-container fade-in">
      <h2 className="form-title">➕ Tambah Tugas Baru</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Judul Tugas *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Contoh: Mengerjakan UTS Pemrograman Web"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Deskripsi</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Deskripsikan tugas secara detail..."
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Prioritas</label>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="high">🔴 Tinggi</option>
              <option value="medium">🟡 Sedang</option>
              <option value="low">🟢 Rendah</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>&nbsp;</label>
            <button type="submit" className="btn-submit">
              + Tambah Tugas
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default TodoForm