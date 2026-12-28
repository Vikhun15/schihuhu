import './App.css'
import { ConstructionTape } from './components/ConstructionTape'
import { SlotNumber } from './components/SlotNumber'

function App() {
  return (
    <div className="waiting">
      <header className="waiting-card">
        <h1>Schihuhu</h1>
        <h2>
          Csapat kollektív maradék agysejtjeinek száma: <SlotNumber />
        </h2>
      </header>
      <ConstructionTape />
    </div>
  )
}

export default App
