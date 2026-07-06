import React from 'react'

const ProductCard = () => {
  return (
    <figure className = "bg-white rounded-lg shadow:md dark:bg-gray-800 dark:border-gray-700 p-4">
       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFMimGxpdLBvrbHEhZbiWMgjnlwANm7oHWemLODfmeSWXxVT29Y9KIArfJ&s=10" alt="" />

       <h3>Prod!</h3>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, quibusdam.</p>
       <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
         Read More
       </button>
    </figure>
  )
}

export default ProductCard;
