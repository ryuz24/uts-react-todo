import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import ApiData from './components/ApiData'
import './styles/App.css'

function App() {
  // State untuk menyimpan data todos
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })
  
  const [activeTab, setActiveTab] = useState('todos')
  const [loading, setLoading] = useState(false)

  // Simpan ke localStorage setiap todos berubah
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // CREATE - Tambah todo baru
  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      title: todoData.title,
      description: todoData.description,
      priority: todoData.priority,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([newTodo, ...todos])
  }

  // UPDATE - Edit todo
  const editTodo = (id, updatedData) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, ...updatedData }
        : todo
    ))
  }

  // DELETE - Hapus todo
  const deleteTodo = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
      setTodos(todos.filter(todo => todo.id !== id))
    }
  }

  // Toggle completed status
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ))
  }

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container">
        {activeTab === 'todos' ? (
          <>
            <TodoForm onAddTodo={addTodo} />
            <TodoList 
              todos={todos}
              onEditTodo={editTodo}
              onDeleteTodo={deleteTodo}
              onToggleComplete={toggleComplete}
            />
          </>
        ) : (
          <ApiData loading={loading} setLoading={setLoading} />
        )}
      </main>
    </div>
  )
}

export default App