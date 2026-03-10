import { useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/dist/style.css'

function App() {
  const [selected, setSelected] = useState()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Calendar</h1>
      <DayPicker 
        mode="single" 
        selected={selected} 
        onSelect={setSelected}
      />
      {selected && <p>Selected: {selected.toLocaleDateString()}</p>}
    </div>
  )
}

export default App
