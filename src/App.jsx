import Dropdown from './Dropdown'
import ButtonDemo from './ButtonDemo'
import './App.css'

function App() {
  return (
    <div className="app">
      <h1>React Components Demo</h1>
      
      <div style={{ marginBottom: '60px' }}>
        <h2>Dropdown Performance POC</h2>
        <p>Test opening, typing to filter, and selecting items from 5000 items.</p>
        <Dropdown />
      </div>

      <div style={{ borderTop: '2px solid #e0e0e0', paddingTop: '40px' }}>
        <ButtonDemo />
      </div>
    </div>
  )
}

export default App
