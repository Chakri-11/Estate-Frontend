import React from 'react'
import User from '../components/user'
import Message from '../components/message'
import Chat from '../components/chat'
import { useLoaderData } from 'react-router-dom'

const Profile = () => {
  const data = useLoaderData()
  return (
    <div className='flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)]'>
        <div className='md:flex-3 h-[100%] md:overflow-y-auto'>
            <User data={data}/>
        </div>
        <div className='md:flex-2 md:flex flex-col bg-slate-600 h-[100%] pb-5 md:pb-0'>
          <div className='flex-1 bg-green-100 flex flex-col h-[100%] overflow-y-scroll'>
            <Message/>
          </div>
          <div className='flex-1 bg-green-300'>
            <Chat/>
          </div>
        </div>
    </div>
  )
}

export default Profile