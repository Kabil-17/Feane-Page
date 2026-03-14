import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

const NavContext = createContext({isOpen:false, setIsOpen: (_:boolean)=>{}})

export function NavProvider({children}:{children:ReactNode}) {
    const [isOpen,setIsOpen] = useState(false)
  return (
    <NavContext.Provider value={{isOpen,setIsOpen}}>
        {children}
    </NavContext.Provider>
  )
}

export const useNav = () => useContext(NavContext)