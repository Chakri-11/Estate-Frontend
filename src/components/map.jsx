import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import Location from './location'

const Map = ({items}) => {
  return (
    <MapContainer center={[ 23.1815, 79.9864]} zoom={4.6} scrollWheelZoom={false} className='h-[100%] w-[100%]'>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {
        items.map(item=>(
            <Location key={item.id} item={item}/>
        ))
      }
    </MapContainer>
  );
}

export default Map