import React, { useContext, useState } from 'react'
import { HiOutlineWrenchScrewdriver } from "react-icons/hi2"
import { MdPets } from "react-icons/md"
import { PiArrowSquareUpRightLight } from "react-icons/pi"
import { BiSolidSchool } from "react-icons/bi"
import { IoBedOutline } from "react-icons/io5"
import { LiaBathSolid } from "react-icons/lia"
import { TbBusStop } from "react-icons/tb"
import { IoIosRestaurant } from "react-icons/io"
import { GiTakeMyMoney } from "react-icons/gi"
import { IoBookmarkOutline } from "react-icons/io5"
import { IoChatboxEllipsesOutline } from "react-icons/io5"
import MapFeature from './map.feature'
import {AuthContext} from '../context/authContext.jsx'
import  apiRequest from '../library/api.js'

import { redirect, useLoaderData} from 'react-router-dom'


const Features = () => {
  const post = useLoaderData()
  const [saved,setSaved] = useState(post.isSaved)
  const {currentUser} = useContext(AuthContext)


  const handleSave = async ()=>{
    setSaved((prev) => !prev)
    if (!currentUser) {
      redirect("/login")
    }

    try{
      await apiRequest.post("/users/save",{postId : post.id})
    }catch(err){
      console.log(err)
      setSaved((prev) => !prev)
    }
  }
  return (
    <div className='flex flex-col gap-4 md:gap-1 w-[95%] py-5 md:py-0'>
      <p className='text-xl font-semibold'>General</p>
      <div className='bg-e/40 p-2 rounded-md'>
        <div className='flex items-center gap-1 py-1'>
          <HiOutlineWrenchScrewdriver size={27}/>
          <div>
            <span className='text-md font-semibold font-san'>Utilities</span>
            {
              post.postDetails.utilities==="owner"?
              (<p className='text-sm'>Renter is responsible</p>):
              (<p className='text-sm'>Tenant is responsible</p>)
            }     
          </div>
        </div>
        <div className='flex items-center gap-1 py-1'>
          <MdPets size={27}/>
          <div>
            <span className='text-md font-semibold font-san'>Pet Policy</span>
            {
              post.postDetails.pet_policy==="allowed"?
              (<p className='text-sm'>Pets Allowed</p>):
              (<p className='text-sm'>Pets not Allowed</p>)
            }
          </div>
        </div>
        <div className='flex items-center gap-1 py-1'>
          <GiTakeMyMoney size={27}/>
          <div>
            <span className='text-md font-semibold font-san'>Income Policy</span>
            <p className='text-sm'>{post.postDetails.income}</p>
          </div>
        </div>
      </div>
      <p className='text-xl font-semibold'>Room Sizes</p>
      <div className='flex items-center gap-1 py-1 justify-between'>
        <div className='flex items-center gap-1 bg-e/40 p-2 rounded-md' >
          <PiArrowSquareUpRightLight size={25}/>
          <p className='text-sm'>{post.postDetails.size}sqm</p>
        </div>
        <div className='flex items-center gap-1 bg-e/40 p-2 rounded-md'>
          <IoBedOutline size={25}/>
          <p className='text-sm'>{post.bedroom<2 ? post.bedroom + " bedroom" : post.bedroom +" bedrooms"} </p>
        </div>
        <div className='flex items-center gap-1 bg-e/40 p-2 rounded-md'>
          <LiaBathSolid size={25}/>
          <p className='text-sm'>{post.bathroom<2 ? post.bathroom + " bathroom" : post.bathroom + " bathrooms"}</p>
        </div>
      </div>
      <p className='text-xl font-semibold '>Nearby Places</p>
      <div className='flex justify-between bg-e/40 p-2 rounded-md'>
        <div className='flex items-center gap-1'>
          <BiSolidSchool size={25}/>
          <div >
            <span className='text-md font-semibold font-san'>School</span>
            <p className='text-sm'>{post.postDetails.school < 999 ? post.postDetails.school + " m" : post.postDetails.school + " km" } away</p>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <TbBusStop size={25}/>
          <div>
            <span className='text-md font-semibold font-san'>Bus Stop</span>
            <p className='text-sm'>{post.postDetails.bus_stop < 999 ? post.postDetails.bus_stop + " m" : post.postDetails.bus_stop + " km" }away</p>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <IoIosRestaurant size={25}/>
          <div>
            <span className='text-md font-semibold font-san'>Restaurant</span>
            <p className='text-sm'>{post.postDetails.restaurant < 999 ? post.postDetails.restaurant + " m" : post.postDetails.restaurant + " km" } away</p>
          </div>
        </div>
      </div>
      <p className='text-xl font-semibold'>Location</p>
      <div className='h-44 md:h-32 border border-slate-600 -z-0'> 
        <MapFeature items={post}/>
      </div>
      <div className='flex justify-between mt-1'>
        <button className='flex items-center gap-1 bg-e/40 p-2 rounded-md text-sm'>
          <IoChatboxEllipsesOutline size={18}/>
          Send a Message 
        </button>
        <button className='flex items-center gap-1 bg-e/40 p-2 rounded-md tex-sm' onClick={handleSave} style={{backgroundColor:saved ? "pink" : ""}}>
          <IoBookmarkOutline size={18}/>
          {saved ? "Place saved":"Save the Place "}
        </button>
      </div>
    </div>
  )
}

export default Features