import React, { useContext } from 'react'
import bg from '../assets/bg.png'
import house from '../assets/house.jpg'
import Search from '../components/search'
import { AuthContext } from '../context/authContext.jsx'
import loginimg from '../assets/image2.jpg';

const Home = () => {

    const {currentUser,setcurrentUser}= useContext(AuthContext)

    console.log(currentUser)

  return (
    <div className='flex h-[calc(100vh-90px)]'>
              <div className=' absolute top-0 left-0 h-full w-full z-[-1]' style={{ backgroundImage: `url(${loginimg})`, backgroundSize: 'cover' }}></div>
        <div className='flex-3 flex flex-col justify-start sm:justify-center gap-5 md:gap-10 h-[100%]'>
            
            <div className='md:w-[90%] text-3xl sm:text-4xl lg:text-5xl capitalize font-semibold'>
                <h1>Find the perfect place and get your dream place</h1>
            </div>
            <div className='md:w-[90%]'>
                <h1>
                <span className="text-b/90 text-lg">Explore a curated selection of luxury high-rise apartments,</span><br/>
                <span className="text-b/80 text-lg">indulge in spacious multi-family homes,</span><br/>
                <span className="text-b/70 text-lg">and find your dream luxury estate with us.</span>
                </h1>
            </div>
            <Search/>
            <div className='hidden sm:flex justify-between md:w-[90%]'>
                <div>
                    <p className='text-2xl lg:text-3xl font-semibold'>10+</p>
                    <p className='text-xl font-thin'>Years of Experience</p>
                </div>
                <div>
                    <p className='text-2xl lg:text-3xl font-semibold'>200</p>
                    <p className='text-xl font-thin'>Award Gained</p>
                </div>
                <div>
                    <p className='text-2xl lg:text-3xl font-semibold'>1500+</p>
                    <p className='text-xl font-thin'>Property Ready</p>
                </div>
            </div>
        </div>
        <div className='flex-2 hidden md:flex relative bg-a w-full'>
            <img className="absolute right-0 md:max-w-[107%] lg:max-w-[115%] h-full" src={bg} alt="bg" />
        </div>
    </div>
  )
}

export default Home                      