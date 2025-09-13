import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeaturedDestination = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center px-6 md:px-6 lg:px-24 bg-slate-50 py-20'>
        <Title title="Featured Destination" subTitle="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic, eum.Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque accusamus magni voluptates ea at illum minima tempora autem assumenda sed modi aut," /> 
        <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
            {roomsDummyData.map((room,index)=>(
                <HotelCard key={room._id} room={room} index={index}/>
            ))}
        </div>
        <button className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer' onClick={()=>{ navigate('/rooms'); scrollTo(0,0)}}>View all destination</button>
    </div>
  )
}

export default FeaturedDestination