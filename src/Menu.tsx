import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import MenuData from "./data/menuData.json"
import menuFilter from './hooks/menuFilter'
import Heading from "./Heading"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "./components/ui/button"
import { Field } from "./components/ui/field"
import ButtonComp from "./ButtonComp"
import { Link } from "react-router-dom"
import { Skeleton } from "./components/ui/skeleton"

const MotionInput = motion.create(Input);

function Menu() {

  const [loaded,setLoaded] = useState(false)
  const [search, setSearch] = useState<string>("")
  const [activeCategory, setActiveCategory] = useState<string>("all")   ////

  const categories: string[] = ["all", "pizza", "burger", "pasta", "fries"]
  const [isActive, setIsActive] = useState(0)     ///

  //  both search and category
  const filterMenu = menuFilter(MenuData, search, activeCategory)   ///

  const containerVarients = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const cardVaritens = {
    hidden: {
      opacity: 0,
      y: 50
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  }

  return (
    <>
      <div className="flex justify-center mt-15">
        <Heading>Our Menu</Heading>
      </div>
      <Field orientation="horizontal">

        <div className="flex justify-center w-full mt-10">
          <MotionInput
            whileHover={{
              boxShadow: "0px 0px 15px rgba(0,0,0,0.3)"
            }}
            className="w-[40%] lg:w-[30%] rounded-3xl border-none bg-black/5 z-15 mb-10"
            id="input" type="search" placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>
      </Field>


      <div className="flex md:gap-5 lg:gap-7 justify-center">
        {categories.map((category, i: number) => (
          <Button
            key={i}
            onClick={() => {
              setIsActive(i)
              setActiveCategory(category)
            }}
            className={`text-black  ${isActive === i ? "bg-[#222831] text-white" : "bg-white text-black"}`}
          >{category.toUpperCase()}</Button>
        ))}
      </div>

      <motion.div
        variants={containerVarients}
        initial="hidden"
        animate="visible"
        layout
        className="">

        {filterMenu.length === 0 ? (

          <div className="flex flex-col ">
            <span className="relative top-25 left-67">Item Not Found</span>
            <img src="src/assets/notFound.svg" alt="" />
          </div>
        )
          : (<motion.div
            variants={cardVaritens}
            layout
            className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center items-center mx-8 md:mx-25 lg:mx-50 gap-6 lg:gap-10 mt-20 overflow-hidden"
          >
            <AnimatePresence mode="popLayout">
              {filterMenu.map((item) => (

                <motion.div 
                key={item.id}
                variants={cardVaritens}
                layout
                className="group">
                  <Card
                    className="pt-0 rounded-2xl bg-[#222831] text-white transition-all duration-300">

                    <div className="flex justify-center bg-[#F1F2F3] p-10  rounded-bl-4xl rounded-t-xl">
                      {!loaded && <Skeleton className="h-32 w-32 rounded-full"/>}
                      <img 
                      src={item.image} 
                      alt={item.category} 
                      className="h-32 w-auto group-hover:scale-110 transition-transform duration-300" 
                      onLoad={()=>setLoaded(true)}/>
                      
                    </div>

                    <CardHeader>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{item.des}</p>
                    </CardContent>
                    <CardFooter>
                      <p>{item.price}</p>
                    </CardFooter>
                  </Card>
                </motion.div>

              ))}
            </AnimatePresence>
          </motion.div>
          )}
      </motion.div>
      <div className="w-full flex justify-center my-10">
        <ButtonComp >
          <Link to="/">View More</Link>
        </ButtonComp>
      </div>
    </>
  )
}

export default Menu
