import React from 'react';
import bg from '../assets/bg.png'
import aboutus from '../assets/aboutus.jpg'
import Footer from './footer';

const About = () => {
  return (
    <div className='flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)] bg-g'>
        <div className='flex-3 flex flex-col justify-start sm:justify-center gap-2 h-[100%]'>
        <h1 className="text-center text-[1.5rem] text-black">
            About <span className="bg-yellow-400 text-white inline-block py-[0.2rem] px-[1rem] [clip-path:polygon(100%_0,_90%_50%,_100%_99%,_0%_100%,_2%_50%,_0%_6%)]">us</span>
        </h1>
            <div className="flex gap-6">
              <div className="flex-3 sm:flex-2">
                <img src={aboutus} alt="error" className="h-[200px] sm:h-[300px] rounded-md"/>
              </div>
              <div className="flex-2">
                <p className="text-sm lg:text-[15px] text-justify md:pr-10">
                  At Estate,we are passionate about helping you find your perfect property, whether it's your first home, a rental, or an investment opportunity. We offer a diverse portfolio of properties, including homes, apartments, commercial spaces, and investment opportunities. 
                </p>
                <p className="hidden sm:block text-sm lg:text-[15px] text-justify md:pr-10">
                  With years of experience in the real estate industry, our goal is to provide expert advice, unparalleled service, and access to a wide range of properties that meet your needs and budget.
                  Thank you for choosing us as your trusted real estate partner. We look forward to helping you find your next property. Feel free to reach out with any questions or to begin your real estate journey today.
                </p>
              </div>
            </div>
            <p className="block sm:hidden text-sm lg:text-[15px] text-justify md:pr-10">
              With years of experience in the real estate industry, our goal is to provide expert advice, unparalleled service, and access to a wide range of properties that meet your needs and budget.
              Thank you for choosing us as your trusted real estate partner. We look forward to helping you find your next property. Feel free to reach out with any questions or to begin your real estate journey today.
            </p>
          <div className='mt-auto'>
            <Footer/>
          </div>
        </div>
        <div className='flex-2 hidden md:flex relative bg-a w-full'>
            <img className="absolute right-0 md:max-w-[107%] lg:max-w-[115%] h-full" src={bg} alt="bg" />
        </div>
    </div>
  );
};

export default About;
