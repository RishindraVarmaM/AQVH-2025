import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Education from './pages/Education.jsx'
import Visualizer from './pages/Visualizer.jsx'
import BlochSphereDemoPage from './pages/BlochSphereDemoPage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'visualizer', element: <Visualizer /> },
      { path: 'education', element: <Education /> },
      { path: 'trydemo', element: <BlochSphereDemoPage /> },
      { path: 'demo', element: <BlochSphereDemoPage /> }
    ],
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
