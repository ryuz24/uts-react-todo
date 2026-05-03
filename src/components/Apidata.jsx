import React, { useState } from 'react'
import axios from 'axios'

function ApiData({ loading, setLoading }) {
  const [apiData, setApiData] = useState([])
  const [error, setError] = useState(null)
  const [hasFetched, setHasFetched] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    setHasFetched(true)
    
    try {
      // Mengambil data dari JSONPlaceholder API
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10')
      setApiData(response.data)
    } catch (err) {
      setError('Gagal mengambil data dari API. Silakan coba lagi.')
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="api-container fade-in">
      <div className="api-header">
        <h2>🌐 Data dari API Eksternal</h2>
        <button 
          className="fetch-btn" 
          onClick={fetchData}
          disabled={loading}
        >
          {loading ? 'Memuat...' : 'Ambil Data dari API'}
        </button>
      </div>
      
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Mengambil data dari server...</p>
        </div>
      )}
      
      {error && (
        <div className="error">
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}
      
      {!loading && !error && hasFetched && apiData.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📡</div>
          <h3>Belum ada data</h3>
          <p>Klik tombol di atas untuk mengambil data dari API</p>
        </div>
      )}
      
      {!loading && !error && apiData.length > 0 && (
        <>
          <div className="api-list">
            {apiData.map(item => (
              <div key={item.id} className="api-item">
                <h4>📄 {item.title}</h4>
                <p>{item.body}</p>
                <small style={{ color: '#999' }}>User ID: {item.userId} | Post ID: {item.id}</small>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1rem', textAlign: 'center', color: '#666', fontSize: '0.875rem' }}>
            Data diambil dari JSONPlaceholder API (https://jsonplaceholder.typicode.com)
          </p>
        </>
      )}
      
      {!loading && !hasFetched && (
        <div className="empty-state">
          <div className="empty-icon">🚀</div>
          <h3>API Data</h3>
          <p>Klik tombol "Ambil Data dari API" untuk melihat data dari server eksternal</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#666' }}>
            Contoh API: JSONPlaceholder - Posts
          </p>
        </div>
      )}
    </div>
  )
}

export default ApiData