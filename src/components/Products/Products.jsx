import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards';

const Products = () => {

  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Seafood"]
  const [activeTab, setActiveTab] = useState("All");
  const renderCard = ProductList.map(product=>{
     return(
      <Cards image = {product.image} title={product.name} price={product.price} key={product.id} />
     )

  })
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlighting="Our" heading="Products" />
        {/* tabs */}
        <div className='flex gap-3 justify-center mt-10'>
          {categories.map((category) => {
            return (
              <button 
                key={category} 
                className={` px-5 py-2 text-lg ${activeTab === category ? "bg-gradient-to-b from-orange-400 to bg-orange-500 " : "text-zing-100"} rounded-lg cursor-pointer`}
                onClick={() => setActiveTab(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
        {/* product list */}
    <div className = 'grid grid-cols-4 gap-4 mt-5'>
      {renderCard}
    </div>
      </div>
    </section>
  );
}

export default Products;
