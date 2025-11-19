import React, { useContext } from 'react';
import logo from '../assets/logo3.png';
import Menu from './menu';
import apiRequest from '../library/api';
import { Link,useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authContext';
import noavatar from '../assets/noavatar.jpg';



const Navbar = () => {

  const {updateUser} = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async ()=>{
    try{
      await apiRequest.post("/auth/logout")
      updateUser(null)
      navigate("/")
    }catch(err){
      console.log(err)
    }
  }

  const {currentUser}=useContext(AuthContext)
  const notifications = 0; 

  return (
    <nav className='flex justify-between h-[90px] items-center z-10 md:z-0'>
      <div className='flex-3 flex items-center gap-[30px] md:gap-[50px]'>
        <a href="/"><img className='h-10 mb-2' src={logo} alt="logo" /></a>
        <a className='hidden sm:block transition-all duration-400 ease-in-out transform hover:scale-105' href="/">Home</a>
        <a className='hidden sm:block transition-all duration-400 ease-in-out transform hover:scale-105' href="/about">About</a>
        <a className='hidden sm:block transition-all duration-400 ease-in-out transform hover:scale-105' href="/contact">Contact</a>
        <a className='hidden sm:block transition-all duration-400 ease-in-out transform hover:scale-105' href="/list">For you</a>
      </div>
      <div className='flex-2 flex items-center justify-end h-[100%] md:bg-a'>
        {
          currentUser ? (
            <div>
              <button onClick={handleLogout} className='hidden sm:block py-3 transition-all duration-400 ease-in-out transform hover:scale-105'>Logout</button>
            </div>
          ) : (
            <>
              <a href="/login" className='hidden sm:block py-3 px-6 m-4 transition-all duration-400 ease-in-out transform hover:scale-105'>Sign in</a>
            </>
          )
        }
        {
          currentUser ? (
            <Link to='/profile' className='relative flex items-center py-3 px-6 m-10 md:m-4 gap-2'>
                <img src={currentUser.avatar || noavatar} alt='' className='object-cover h-10 w-10 rounded-full transition-all duration-400 ease-in-out transform hover:scale-105' />
                {notifications > 0 && (
                  <span className='absolute top-4 right-10 smm:right-16 sm:right-20 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>
                    {notifications}
                  </span>
                )}
              <span className='transition-all duration-400 ease-in-out transform hover:scale-105'>{currentUser.username}</span>
            </Link>
          ) : (
            <>
              <a href="/register" className='hidden sm:block py-3 px-6 m-4 transition-all duration-400 ease-in-out transform hover:scale-105'>Sign up</a>
            </>
          )
        }
        <Menu />
      </div>
    </nav>
  );
}

export default Navbar;
