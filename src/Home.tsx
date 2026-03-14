import { Link } from "react-router-dom"
import carouselData from './data/carouselData.json'
import type carouselItem from './types/carouselT'
import type userType from "./types/customerT"
import { Card, CardContent } from './components/ui/card'
import customers from './data/customer.json'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button.jsx"
import Menu from './Menu'
import About from './About'
import BookTable from "./BookTable"
import Autoplay from "embla-carousel-autoplay"
import ButtonComp from "./ButtonComp"
import Heading from "./Heading"
import { useNav } from "./context/NavContext"


function Home() {
  const {isOpen} = useNav();

  return (
    <>
      <div className={`bg-[url('src/assets/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat transition-all duration-500
        ${isOpen ? "bg-[length:110%]":"bg-[length:100%]"}`}>
        <section className="text-white flex lg:mx-50 md:mx-25 mx-4 min-h-[calc(100vh-80px)]">
          <Carousel className="w-[62%] h-[90vh] mt-10 lg:mt-24 sm:w-full"
            opts={{
              align: "start",
              loop:true,
            }}
            plugins={[
              Autoplay({
                delay: 2500,
              }),
            ]}>

            <CarouselContent className="h-auto mt-10">
              {carouselData.map((item: carouselItem, i: number) => (
                <CarouselItem key={i}>
                  <h1 className="text-6xl font-dancing mb-6">{item.title}</h1>
                  <p>{item.description}</p>
                  <ButtonComp className="w-45 mt-4">
                    <Link to="/">Order Now</Link>
                  </ButtonComp>
                </CarouselItem>
              ))}

            </CarouselContent>
            <div className="bottom-10">
              <CarouselPrevious className="p-5 text-black left-2" />
              <CarouselNext className="p-5 text-black right-2" />
            </div>
          </Carousel>
        </section>
      </div>

      <div className="py-10 flex flex-col md:flex-row justify-center items-center gap-8">
        <div className="bg-gray-900 rounded-sm lg:h-54 md:h-93 w-120 lg:w-139 md:w-82 flex md:items-center md:flex-col lg:flex-row lg:justify-start lg:ps-4 justify-evenly py-4">
          <div className="border-4 border-amber-300 rounded-full overflow-hidden">
            <img src="src/assets/images/o1.jpg" className=" rounded-full h-42 transition-transform hover:scale-105 duration-300" />
          </div>
          <span className="text-white ms-3 flex flex-col gap-3 items-center">
            <p className="text-2xl font-dancing">Tasy Thursdays</p>
            <p className="text-5xl font-dancing">20%<sub className="text-sm">off</sub></p>
            <Button className="bg-amber-400 hover:bg-amber-600 text-md rounded-4xl h-11 w-45">Order Now <i className="nav-items bi bi-cart2 text-2xl"></i></Button>
          </span>
        </div>

        <div className="bg-gray-900 rounded-sm lg:h-54 md:h-93 w-120 lg:w-139 md:w-82 flex md:items-center md:flex-col lg:flex-row  lg:ps-4 justify-start py-4">
          <div className="border-4 border-amber-300 rounded-full overflow-hidden">
            <img src="src/assets/images/o2.jpg" className=" rounded-full h-42 transition-transform hover:scale-105 duration-300" />
          </div>
          <span className="text-white ms-3 flex flex-col gap-2 items-center">
            <p className="text-2xl font-dancing">Pizza Days</p>
            <p className="text-5xl font-dancing">15%<sub className="text-sm">off</sub></p>
            <Button className="bg-amber-400 hover:bg-amber-600 text-md rounded-4xl h-11 w-43">Order Now <i className="nav-items bi bi-cart2 text-2xl"></i></Button>
          </span>
        </div>
      </div>

      <Menu />
      <About />
      <BookTable />


      <div className="flex flex-col items-center justify-centery mb-20">
        <Heading className="mb-18">What Says Our Customers</Heading>
        <div className="flex text-white justify-center w-full px-8">
          <Carousel 
          opts={{
            align: "start",
            loop:true,
          }}
          plugins={[
            Autoplay({
              delay:2500,
              stopOnInteraction:false,
            })
          ]}
          className="w-full md:max-w-2xl lg:max-w-5xl mx-auto">
            <CarouselContent>
              {customers.map((customer: userType, i: number) => (
                <CarouselItem
                  className="basis-full md:basis-1/2"
                  key={i}>

                    <Card className="h-50 w-full md:h-60 text-white bg-[#222831] rounded-md">
                      <CardContent className="flex flex-col items-start gap-2 justify-center p-3 pt-0">
                        
                          <div>
                            <p>{customer.review}</p>
                          </div>
                          <h1 className="text-lg font-semibold">{customer.name}</h1>
                          <p>{customer.secName}</p>
                      </CardContent>
                    </Card>
                    <div className="circle-with-triangle bg-yellow-400 overflow-visible mt-10 flex justify-center items-center">
                      <img 
                    className="h-25 rounded-full  "
                    src={customer.image} alt="" />
                    </div>

                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>



      </div>
    </>
  )
}

export default Home