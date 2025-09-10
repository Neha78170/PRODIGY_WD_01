import React from 'react'
import Grocery  from '../../assets/Images/grocery.png'
import Button from '../Button/Button'
const Hero = () => {
  return (
    <section>
        <div className="max-w-[1400px] mx-auto h-[80vh] px-10 py-10 flex md:flex-row flex-col items-center mt-25 lg:mt-24 z-2">
          {/* Hero content */}
          <div className='flex-1'>
            <span className='bg-orange-200 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality..</span>
            <h1 className='md:text-7xl/20 text-4xl/14 font-bold mt-7 '>Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> <br />In Your City</h1>
            <p className='text-zinc-600 text-lg max-w-[530px] mt-5 mb-10'>Bred for a high content of beneficial substances.Our Products are all fresh and healthy.</p>
            <Button content="Shop Now"/>
          </div>
          {/* Hero image */}
          <div className='flex-1'>
            <img src={Grocery} alt="hero img" />
          </div>
             </div>
    </section>
  )
}

export default Hero