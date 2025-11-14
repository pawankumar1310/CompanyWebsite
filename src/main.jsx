import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Body from './components/Body'
import Popup from './components/Popup'
import Error from './components/Error'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './components/AppLayout'


const appStore = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: '/',
          element: <Body />
        },
        {
          path: "/company",
          element: <Popup />
        }
      ],
      errorElement:<Error/>
    }
  ]
)

createRoot(document.getElementById('root')).render(

  <RouterProvider router={appStore}/>
)
