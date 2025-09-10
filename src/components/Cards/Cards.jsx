import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({ image, title, price }) => {
  return (
    <div className='bg-zinc-100 p-5 rounded-xl'>
      {/* card icon */}
      <div className='flex justify-between'>
        <span className='text-3xl text-zinc-300'>
          <FaHeart />
        </span>
        <button>
          <FaPlus />
        </button>
      </div>
      
      {/* card image */}
      <div className='w-full h-50'>
        <img src={image} alt={title} className='w-full h-full mx-auto object-contain' />
      </div>

      {/* card content */}
      <div className='text-center'>
        <h3 className='text-lg font-semibold'>{title}</h3>
        <p className='text-gray-500 font-bold mt-4 mb-3'>{price}</p>
        <Button content="Shop Now" />
      </div>
    </div>
  )
}

export default Cards
