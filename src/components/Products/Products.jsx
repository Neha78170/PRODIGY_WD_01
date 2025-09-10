import React from 'react'
import Heading from '../Heading/Heading'

const Products = () => {
  const categories = ["All","Fruits","Vegetables", "Dairy" ,"Seafood"] 

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlighting="Our" heading="Products" />
        {/* tabs */}
        <div>
          {categories.map((category) => {
            return (
              <button 
                key={category} 
                className="bg-zinc-100 text-zinc-800 px-5 py-2 rounded-full mr-5 mt-10 hover:bg-orange-500 hover:text-white transition">
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Products;
