import React from 'react'
import { MapContainer,TileLayer,Marker,Popup } from 'react-leaflet'


const MapFeature = ({items}) => {
  return (
    <MapContainer center={[items.latitude,items.longitude]} zoom={11} scrollWheelZoom={false} className='h-[100%] w-[100%]'>
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
    <Marker position={[items.latitude,items.longitude]}>
        <Popup>
            {items.title}
        </Popup>
    </Marker>
</MapContainer>
  )
}

export default MapFeature