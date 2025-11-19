import React from 'react'
import Slider from '../components/slider'
import Info from '../components/info'
import Features from '../components/features'
import { singlePostData} from '../library/data'
import { useLoaderData } from 'react-router-dom'

const SinglePage = () => {
  const post = useLoaderData()

  return (
    <div className='flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)]'>
      <div className='md:flex-3 h-[100%] md:overflow-y-scroll'>
        <div className='md:pr-7'>
          <Slider items={post.images}/>
          <Info/>
        </div>
      </div>
        <div className='md:flex-2 bg-a flex justify-center h-[100%] md:overflow-y-scroll rounded-lg md:rounded-none mt-5 md:mt-0 mb-5 md:mb-0'>
          <Features/>
        </div>
    </div>
  )
}

export default SinglePage