import React, { Suspense } from 'react'
import UserList from './userlist'
import UserProfile from './userprofile'
import { Await, Link, useLoaderData } from 'react-router-dom'

const User = ({data}) => {
  
  return (
    <div className='sm:pr-10 py-2 flex flex-col gap-4'>
        <div className='flex justify-between'>
            <p className='text-xl font-medium'>User Information</p>
            <Link to='/profile/update'>
              <button className='px-2 py-1 bg-e/50 rounded-md'>Update Profile</button>
            </Link>
        </div>
        <UserProfile/>
        <div className='flex justify-between'>
            <p className='text-xl font-medium '>My List</p>
            <Link to='/create'>
              <button className='px-2 py-1 bg-e/50 rounded-md'>Create New Post</button>
            </Link>
        </div>
        <Suspense fallback={<p>Loading...</p>}>
            <Await
              resolve={data.postResponse}
              errorElement={<p>Error loading posts!</p>}
            >
            {(postResponse)=><UserList posts={postResponse.data.userPost}/>}
            </Await>
          </Suspense>
        <div>
            <p className='text-xl font-medium'>Saved List</p>
        </div>
        <Suspense fallback={<p>Loading...</p>}>
            <Await
              resolve={data.postResponse}
              errorElement={<p>Error loading posts!</p>}
            >
            {(postResponse)=><UserList posts={postResponse.data.savedPost}/>}
            </Await>
          </Suspense>
    </div>
  )
}

export default User
