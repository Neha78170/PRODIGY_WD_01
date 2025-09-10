import React from 'react'
import Heading from '../Heading/Heading'
import FruitCat from  '../../assets/Images/fruits-and-veggies.png'
import DairyCat from '../../assets/Images/dairy-and-eggs.png'
import SeaFood from '../../assets/Images/meat-and-seafood.png'
import Button from '../Button/Button'

// Category data upar rakho
const category  = [
  {
    id: 1,
    title: 'Fruits & Veggies',
    description: `Fresh, organic and produce sourced daily from local farms.`,
    image: FruitCat
  },
  {
    id: 2,
    title: 'Dairy & Eggs',
    description: 'Farm-fresh dairy products and eggs from local farms.',
    image: DairyCat
  },
  {
    id: 3,
    title: 'Meat & Fish',
    description: 'High-quality, responsibly sourced meat and seafood options.',
    image: SeaFood
  }
]

const Category = () => {
  const renderCards = category.map(card => {
    return (
      <div key={card.id} className='flex-1 flex-basis-[300px]'>
        {/* card image */}
        <div className='w-full min-h-[30vh] relative -mb-10'>
          <img src={card.image} alt={card.title} className='absolute bottom-0' />
        </div>
        {/* card content */}
        <div className='bg-zinc-100 pt-16 p-8 rounded-xl'>
          <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
          <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>
          <Button content='Shop Now' />
        </div>
      </div>
    )
  })

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlighting='Shop' heading='by Category'/>
        {/* category cards */}
        <div className='flex flex-wrap gap-10 mt-5 md:mt-10'>
          {renderCards}
        </div>
      </div>
    </section>
  )
}

export default Category
