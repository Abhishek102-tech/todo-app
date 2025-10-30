import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/navbar.jsx'
import Todo from './components/todo.jsx'
import AddTask from './components/addtask.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <Navbar />
      <AddTask />
      <ul>
        <Todo name="Sample Task" completed />
        <Todo name="Another Task" />
      </ul>
    </div>
  </StrictMode>
)
