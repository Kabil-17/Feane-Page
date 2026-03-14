import { Button } from './components/ui/button'

function About() {
  return (
    <>
      <div className="bg-[#222831] flex flex-col md:flex-row-reverse lg:flex-row-reverse items-center gap-10 py-20 px-8 md:px-25 lg:px-50">
        
        <div className="">
          <h1 className="font-dancing text-white text-4xl mb-5 font-bold">We Are Feane</h1>
          <p className="text-white text-[17px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All</p>
          <Button className="bg-amber-400 hover:bg-amber-600 rounded-4xl h-11 w-45 mt-6">Read More</Button>
        </div>
        <img src="src/assets/images/about-img.png" className="h-110 lg:h-155" />
      </div>
    </>
  )
}

export default About