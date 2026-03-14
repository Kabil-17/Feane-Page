import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Home from './Home.tsx'
import Menu from './Menu.tsx'
import About from './About.tsx'
import BookTable from './BookTable.tsx'
import Navbar from './Navbar.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    children:[
      {index:true,path:'/',element:<Home/>},
      {path:'/menu',element:<Menu/>},
      {path:'/About',element:<About/>},
      {path:'/booktable',element:<BookTable/>},

    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
