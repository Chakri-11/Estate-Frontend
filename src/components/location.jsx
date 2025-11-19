import React from 'react'
import { Marker,Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'

const Location = ({item}) => {
  return (
    <Marker position={[item.latitude,item.longitude]}>
    <Popup>
        <div className='flex flex-col w-40'>
            <Link to={`/${item.id}`}><img src={item.images[0]} alt="image" className='h-20 w-40 object-cover'/></Link>
            <div className='flex flex-col'>
                <Link to={`/${item.id}`}>{item.title}</Link>
                <span >Bedrooms <b className='font-bold font-l'>:</b>  {item.bedroom}</span>
                <span>Price <b className='font-bold font-l'>:</b> {item.price*84} <b>/-</b></span>
            </div>
        </div>
    </Popup>
  </Marker>
  )
}

export default Location