import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Polyfill window.storage using localStorage for deployed version
window.storage = {
  get: async (key) => {
    try {
      const val = localStorage.getItem('arete_' + key)
      if (val === null) throw new Error('Key not found')
      return { key, value: val }
    } catch (e) { throw e }
  },
  set: async (key, value) => {
    try {
      localStorage.setItem('arete_' + key, value)
      return { key, value }
    } catch (e) { return null }
  },
  delete: async (key) => {
    localStorage.removeItem('arete_' + key)
    return { key, deleted: true }
  },
  list: async (prefix) => {
    const keys = Object.keys(localStorage)
      .filter(k => k.startsWith('arete_' + (prefix || '')))
      .map(k => k.replace('arete_', ''))
    return { keys }
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
