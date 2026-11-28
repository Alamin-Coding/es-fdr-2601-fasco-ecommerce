import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import RandomPasswordGenerator from './RandomPasswordGenerator.jsx'
import ExpenseCalculator from './ExpenseCalculator.jsx'
import { store } from './store.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
