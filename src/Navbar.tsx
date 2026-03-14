import { Link } from 'react-router-dom'
import Heading from './Heading'
import { Button } from './components/ui/button'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNav } from './context/NavContext'


function Navbar() {
  const {isOpen, setIsOpen} = useNav()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-md bg-black/30" : "bg-[url(src/assets/images/hero-bg.jpg)] bg-cover"}`}>
      <nav className="flex flex-wrap justify-between mx-8 md:mx-25 lg:mx-48 text-white py-5">
        <Heading>Feane</Heading>

        <i
          className={`bi ${isOpen ? "bi-x" : "bi-list"} text-4xl cursor-pointer lg:hidden`}
          onClick={() => setIsOpen(!isOpen)}
        />

        {/* Mobile — animated */}
        <motion.span
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden flex flex-col items-center gap-6 w-full overflow-hidden"
        >
          <ul className="flex flex-col items-center gap-4 list-none">
            <li><Link to='/' onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to='/menu' onClick={() => setIsOpen(false)}>Menu</Link></li>
            <li><Link to='/about' onClick={() => setIsOpen(false)}>About</Link></li>
            <li><Link to='/booktable' onClick={() => setIsOpen(false)}>Book Table</Link></li>
          </ul>
          <span className="flex items-center gap-3 pb-4">
            <i className="bi bi-person-fill"></i>
            <i className="bi bi-cart2"></i>
            <i className="bi bi-search"></i>
            <Button className="bg-amber-400 hover:bg-amber-500 rounded-2xl p-5">Order Online</Button>
          </span>
        </motion.span>

        {/* Desktop — always visible */}
        <span className="hidden lg:flex items-center gap-10">
          <ul className="flex gap-6 list-none">
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/menu'>Menu</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/booktable'>Book Table</Link></li>
          </ul>
          <span className="flex items-center gap-3">
            <i className="bi bi-person-fill"></i>
            <i className="bi bi-cart2"></i>
            <i className="bi bi-search"></i>
            <Button className="bg-amber-400 hover:bg-amber-500 rounded-2xl p-5">Order Online</Button>
          </span>
        </span>

      </nav>
    </div>
  )
}

export default Navbar