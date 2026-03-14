import Heading from './Heading'
import Form from './Form'

function BookTable() {
  return (
    <>
      <div className="mx-8 md:mx-25 lg:mx-50">
        <Heading className=" mt-25">Book A Table</Heading>
        <div className=" md:flex lg:flex mx-9 gap-8 mb-18">
          <div className="w-[50%] flex flex-col items-center justify-center ">
            <img src="src/assets/BookTable.jpg" alt=""
              className="md:h-97 w-full" />
            <Form />
          </div>
          <div className="">
            <iframe
              className="w-full md:w-83 lg:w-140 h-88 lg:h-90 rounded-xl"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.2228428831604!2d79.13538139999999!3d10.772949900000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab8968b063193%3A0x5fd48e5b62f77aee!2sSangam%20Hotel!5e1!3m2!1sen!2sin!4v1772884397828!5m2!1sen!2sin" loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookTable