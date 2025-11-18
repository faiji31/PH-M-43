import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from 'react-router';

const router = createBrowserRouter([
  {
    path:'/',
    element:<div>Welcome to my pages</div>
  },
  {
    path:'/app',
    element:<App></App>
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
