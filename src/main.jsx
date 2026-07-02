import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import theme from './theme/theme.jsx'
import DesignSystemShowcase from './component/DesignSystemShowcase.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
        {/* <DesignSystemShowcase /> */}
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
