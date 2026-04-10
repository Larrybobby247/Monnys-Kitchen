import React from 'react'
import Img1 from '../assets/hero-img.jpeg'

const Banner = () => {
  return (
    <div className=' flex h-[50vh] justify-center lg:justify-between items-center relative'>
          <div className=' overlay w-full h-full'>
            <img src={Img1} alt="" className='h-full w-full object-cover rounded-3xl'/>
          </div>
          <div className='px-6 lg:px-8 xl:px-14 lg:w-[75%] absolute flex flex-col text-white gap-3 justify-center items-center lg:items-start'>
            <h1 className='text-4xl lg:text-[52px] font-bold text-center lg:text-left' data-aos="fade-right">The Gold Standard of Ibadan Food Trays</h1>
            <p className='text-lg text-center text-light mb-4 lg:text-left' data-aos="fade-right">From curated luxury gift boxes to premium party platters, we bring the finest tastes of Akobo straight to your doorstep.</p>
            <div className='flex gap-4 ' data-aos="fade-right">
                <button className='btn-primary'><a href="#menu">Book Events</a></button>
            </div>
          </div>
        </div>
  )
}

export default Banner
