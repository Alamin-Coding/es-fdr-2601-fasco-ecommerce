import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RandomPasswordGenerator from './RandomPasswordGenerator.jsx'
import ExpenseCalculator from './ExpenseCalculator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <RandomPasswordGenerator/> */}
    <ExpenseCalculator/>
  </StrictMode>,
)
