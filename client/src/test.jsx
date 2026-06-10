import React from 'react'
import { createRoot } from 'react-dom/client'

// Simple debug render
createRoot(document.getElementById('root')).render(
  <div style={{ padding: '20px', backgroundColor: '#1f2937', color: 'white' }}>
    <h1>Coffee Shop - Test Render</h1>
    <p>If you see this, React is working!</p>
  </div>
)

console.log('React debug test mounted');
