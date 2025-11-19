import React from 'react'
import { singlePostData,userData } from '../library/data'
import { SlLocationPin } from "react-icons/sl"
import { LiaRupeeSignSolid } from "react-icons/lia"
import { useLoaderData } from 'react-router-dom'
import DOMPurify from 'dompurify'

const Info = () => {
  const post = useLoaderData()
  console.log(post)
  return (
    <div className='py-2 mt-2'>
        <div className='flex justify-between h-32'>
            <div className='flex flex-col justify-between '>
              <p className='text-2xl font-serif font-normal'>{post.title}</p>
              <div className='flex items-center gap-1 font-light'>
                <SlLocationPin size={15}/>
                <p>{post.address}</p>
              </div>
              <div className='flex items-center text-lg font-thin bg-e/60 w-max px-2 py-1 rounded-tl-md rounded-br-lg'>
                <LiaRupeeSignSolid size={20}/>
                <p>{post.price}</p>
              </div>
            </div>
            <div className='flex flex-col justify-center items-center w-max bg-e/50 px-7 rounded-md'>
              <img src={post.user.avatar} alt='profile' className='w-16 h-16 object-cover rounded-full'/>
              <span>{post.user.username}</span>
            </div>
        </div>
        <div className='mt-2 text-sm' dangerouslySetInnerHTML={{__html:DOMPurify.sanitize(post.postDetails.description)}}>
        </div>
    </div>
  )
}

export default Info