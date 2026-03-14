import type { ReactNode } from "react"
import { forwardRef } from 'react'

interface Props{
    children:ReactNode,
    className?:string
}
const Heading = forwardRef<HTMLHeadingElement, Props & React.HTMLAttributes<HTMLHeadingElement>>(
    ({ children, className, ...props }, ref) => {
    return (
    <h2 
    ref={ref}
            {...props}
            className={`text-4xl font-dancing font-bold ${className || ""}`}
            >{children}</h2>
  )
})

export default Heading