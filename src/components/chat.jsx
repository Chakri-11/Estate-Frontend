import React from 'react'

const Chat = () => {
  return (
    <div className='flex flex-col px-4 bg-slate-50'>
      <div className='flex items-center justify-between bg-e px-2 py-2 rounded-[5px]'>
        <div className='flex items-center gap-2'>
          <img src='https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' alt='profile' className='object-cover h-9 w-9 rounded-full'/>
          <p>Chakri</p>
        </div>
        <span className='cursor-pointer pr-8 text-xl'>x</span>
      </div>
      <div className='flex flex-col overflow-y-scroll h-[310px] gap-2 py-2'>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2'>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 kk'>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 '>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 kk'>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 '>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 kk'>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 '>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 kk'>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div >
        <div className='text-sm w-[50%] bg-green-100 py-1 px-2 '>
          <p>Lorem ipsum dolor sit emet</p>
          <span className='text-[12px]'>1 hour ago</span>
        </div>
      </div>
      <div className='flex items-center border-t-2 border-r-0 border-e h-14 pb-4'>
        <textarea className='flex-3 h-[100%] border-none rounded-sm'></textarea>
        <button className='flex-1 bg-e h-[100%] border-none rounded-sm'>send</button>
      </div>
    </div>
  )
}

export default Chat