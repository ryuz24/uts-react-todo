import React from 'react'

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">✅</span>
          <span>TaskMaster Pro</span>
        </div>
        <ul className="nav-menu">
          <li 
            className={`nav-item ${activeTab === 'todos' ? 'active' : ''}`}
            onClick={() => setActiveTab('todos')}
          >
            📋 My Tasks
          </li>
          <li 
            className={`nav-item ${activeTab === 'api' ? 'active' : ''}`}
            onClick={() => setActiveTab('api')}
          >
            🌐 API Data
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar