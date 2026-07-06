import React from 'react'

const BannerSection = () => {
    return (
        <section
  className="h-[500px] flex items-center justify-center bg-cover bg-center h-screen w-[100%]"
  style={{
    backgroundImage: "url('/images/banner.jpg')",
  }}
>
<div className='max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6'>
<h4 className='text-2xl text-gray-400'>It is all About Resources and other stuff.</h4>

<button className='bg-gray-500 rounded-md p-3 '>Enquire Now</button>
</div>
    
</section>
    )
}

export default BannerSection;
