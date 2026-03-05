import React from 'react'

function Product({ product }) {

  let { name, price, brand, description, image } = product;

  return (
    <div className="bg-gray-200  p-4 flex flex-col">

      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover" />

      <h2 className='mt-3'>{name}
      </h2>
      <p className="text-sm text-gray-500 ">
        {brand}
      </p>
      <p className="text-sm text-gray-600 ">
        {description}
      </p>
      <p className="text-sm text-gray-500">
        {price}
      </p>

    </div>
  )
}


export default Product;