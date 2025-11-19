import React, { Suspense } from 'react'
import Filter from '../components/filter'
import Card from '../components/card'
import Map from '../components/map'
import { Await, useLoaderData } from 'react-router-dom'

const List = () => {

  const data = useLoaderData()

  return (
    <div className='flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)]'>
      <div className='flex-3'>
        <div className='h-[100%] flex flex-col gap-2 md:overflow-y-scroll pb-10'>
          <Filter/>
          <Suspense fallback={<p>Loading...</p>}>
            <Await
              resolve={data.postResponse}
              errorElement={<p>Error loading posts!</p>}
            >
              {(postResponse) =>
                postResponse.data.map((post) => (
                  <Card key={post.id} item={post} />
                ))
              }
            </Await>
          </Suspense>
        </div>
      </div>
      <div className='flex-2 hidden md:flex bg-a h-[100%]'>
          <Suspense fallback={<p>Loading...</p>}>
            <Await
              resolve={data.postResponse}
              errorElement={<p>Error loading posts!</p>}
            >
              {(postResponse) =>
                <Map items={postResponse.data}/>
              }
            </Await>
          </Suspense>
    
      </div>
    </div>
  )
}

export default List