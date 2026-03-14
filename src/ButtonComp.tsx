import { Button } from './components/ui/button'
import type {ReactNode} from 'react'
import { forwardRef } from 'react'

interface Props{
    children:ReactNode
    type?:"submit" | "button"
    to?: string
}
const ButtonComp = forwardRef<HTMLButtonElement, Props & React.ComponentProps<typeof Button>>(
    ({ children, className, ...props }, ref) => {
    return (
        <Button
            ref={ref}
            {...props}
            className={`w-40 bg-[#fbb725] hover:bg-amber-500 rounded-4xl p-6 px-25 text-lg ${className || ""}`}
            >{children}</Button>
    )
})

export default ButtonComp