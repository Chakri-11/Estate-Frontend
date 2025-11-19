import React from 'react'
import {Navigate, Outlet } from 'react-router-dom'
import Navbar from '../components/navbar'
import { useContext } from 'react'
import { AuthContext } from '../context/authContext'

const LayoutCommon = () => {
  return (
    <div className='h-max md:h-[100vh] ml-auto mr-auto px-5 md:px-10 max-w-[640px] sm:max-w-[768px] md:max-w-[1280px] lg:max-w-[1366px] bg-lightColor/20'>
      <div><Navbar/></div>
      <div><Outlet/></div>
    </div>
  )
}

const LayoutAuth = () => {
  const {currentUser}=useContext(AuthContext)
  if (!currentUser)
    return <Navigate to="/login"/>
  else{
  return (
    <div className='h-max md:h-[100vh] ml-auto mr-auto px-5 md:px-10 max-w-[640px] sm:max-w-[768px] md:max-w-[1280px] lg:max-w-[1366px] bg-lightColor/20'>
      <div><Navbar/></div>
      <div><Outlet/></div>
    </div>
  )}
}

export {LayoutAuth,LayoutCommon}