import { Outlet } from 'react-router-dom'
import { Toaster } from './components/ui/sonner'
import Navbar from './Navbar'
import Footer from './Footer'
import { NavProvider } from './context/NavContext'

function App() {
  return (
    <>
      <NavProvider>
        <Navbar />
        <Toaster />
        <Outlet />
        <Footer />
      </NavProvider>
    </>
  )
}

export default App