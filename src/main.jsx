import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

// Igual que la referencia: habilita la portada solo si hay JS.
document.documentElement.className = 'js'

createRoot(document.getElementById('root')).render(<App />)
