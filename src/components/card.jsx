import React from 'react'
import { Link } from 'react-router-dom'
import { SlLocationPin } from "react-icons/sl";
import { LuIndianRupee } from "react-icons/lu";
import { IoBedOutline } from "react-icons/io5";
import { LiaBathSolid } from "react-icons/lia";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoChatboxEllipsesOutline } from "react-icons/io5";

const Card = ({item}) => {
  return (
    <div className=''>
        <div className='hidden sm:flex border-b border-cyan-50 py-2'>
                <Link to={`/${item.id}`} className='flex-3 h-56'>
                    <img src={item.images[0]} alt="image" className='h-[100%] w-[100%] object-cover rounded-lg'/>
                </Link>
                <div className='flex-2 md:flex-3 flex flex-col justify-between px-2 py-2 pr-10'>
                    <p className='text-lg font-[500] text-[#444] transition-all duration-400 ease-in-out hover:text-black hover:scale-[1.01]'>
                        <Link to={`/${item.id}`}>{item.title}</Link>
                    </p>
                    <p className='flex items-center font-light'> 
                        <SlLocationPin className='w-5 h-5'/>
                        <span>{item.address}</span>
                    </p>
                    <div className='flex gap-5'>
                        <p className='flex items-center gap-1 p-2 rounded-md bg-a'>
                            <IoBedOutline size={20} />
                            <span className='text-sm'>{item.bedroom} {item.bedroom>1?'bedrooms':'bedroom'}</span>
                        </p>
                        <p className='flex items-center gap-1 p-2 rounded-md  bg-a'>
                            <LiaBathSolid size={20} />
                            <span className='text-sm'>{item.bathroom} {item.bathroom>1?'bathrooms':'bathroom'}</span>
                        </p> 
                    </div>
                    <div className='flex justify-between'>
                        <p className='flex items-center bg-e/50 w-max px-2 py-1 rounded-tl-md rounded-br-lg'>
                            <LuIndianRupee />
                            <span>{item.price}</span>
                        </p>
                        <div className='flex gap-4 py-2'>
                            <div className='border border-gray-700 p-1 rounded-md bg-d'><IoBookmarkOutline size={20}/></div>
                            <div className='border border-gray-700 p-1 rounded-md bg-d'><IoChatboxEllipsesOutline size={20}/></div>
                        </div>
                    </div>
                </div>
        </div>
        <div className='flex flex-col sm:hidden border-cyan-50 '>
            <p className='text-lg md:text-xl font-[500] text-[#444] transition-all duration-400 ease-in-out hover:text-black hover:scale-[1.01]'>
                <Link to={`/${item.id}`}>{item.title}</Link>
            </p>
            <Link to={`/${item.id}`} className='h-60'>
                <img src={item.images} alt="image" className='h-[100%] w-[100%] object-cover rounded-lg'/>
            </Link>
            <div className='flex flex-col px-2 py-2 gap-2'>
                <p className='flex items-center font-light text-sm'> 
                    <SlLocationPin className='w-5 h-5'/>
                    <span>{item.address}</span>
                </p>
                <p className='flex items-center bg-d w-max px-2 py-1 rounded-tl-md rounded-br-lg'>
                        <LuIndianRupee />
                        <span>{item.price}</span>
                </p>
                <div className='flex justify-between'>
                    <div className='flex gap-5'>
                    <p className='flex items-center gap-x-1 px-2 rounded-md bg-a'>
                        <IoBedOutline size={20} />
                        <span className='text-sm'>{item.bedroom} {item.bedroom>1?'bedrooms':'bedroom'}</span>
                    </p>
                    <p className='flex items-center gap-x-1 px-2 rounded-md bg-a'>
                        <LiaBathSolid size={20} />
                        <span className='text-sm'>{item.bathroom} {item.bathroom>1?'bathrooms':'bathroom'}</span>
                    </p>
                    </div>
                    <div className='flex gap-4'>
                        <div className='border border-gray-700 p-1 rounded-md bg-d'><IoBookmarkOutline size={20}/></div>
                        <div className='border border-gray-700 p-1 rounded-md bg-d'><IoChatboxEllipsesOutline size={20}/></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card