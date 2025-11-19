import React from 'react'
import { listData } from '../library/data'
import Card from './card'

const UserList = ({posts}) => {
  return (
    <div className='flex flex-col gap-5'>
        {
            posts.map(item=>(
                <Card key={item.id} item={item}/>
            ))
        }
    </div>
  )
}

export default UserList