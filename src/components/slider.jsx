  import React, { useState } from 'react';

  const Slider = ({ items }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const [currentImage, setCurrentImage] = useState(0);

    const handleZoom = (index) => {
      setCurrentImage(index);
      setIsZoomed(true);
    };

    const handleNext = () => {
      setCurrentImage((prev) => (prev + 1) % items.length);
    };

    const handlePrev = () => {
      setCurrentImage((prev) => (prev - 1 + items.length) % items.length);
    };

    const handleClose = () => {
      setIsZoomed(false);
    };

    return (
      <div className='relative'>
        <div className='flex gap-2 sm:gap-3 w-[100%]'>
          <div className='flex-2 flex flex-col gap-2'>
            <div className='flex-3'>
              <img
                src={items[0]}
                alt='image'
                className='object-cover cursor-pointer h-60 md:h-72 w-[100%] rounded-lg'
                onClick={() => handleZoom(0)}
              />
            </div>
            <div className='flex-1 flex justify-between sm:gap-2'>
              {items.slice(1, 3).map((item, index) => (
                <img
                  src={item}
                  alt='image'
                  key={index}
                  className='object-cover cursor-pointer h-[117px] md:h-[140px] w-[49%] sm:w-[100%] rounded-lg'
                  onClick={() => handleZoom(index + 1)} 
                />
              ))}
            </div>
          </div>
          <div className='flex-1 flex flex-col justify-between'>
            {items.slice(3).map((item, index) => (
              <img
                src={item}
                alt='image'
                key={index}
                className='object-cover cursor-pointer h-[117px] md:h-[140px] w-[100%] rounded-lg'
                onClick={() => handleZoom(index + 3)} 
              />
            ))}
          </div>
        </div>
        {isZoomed && (
          <div className='fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-10'>
            <button
              className='absolute top-4 right-4 text-white text-3xl p-2 bg-gray-800 rounded-full hover:bg-gray-600'
              onClick={handleClose}
            >
              &times;
            </button>
            <button
              className='absolute left-4 text-white text-3xl p-2 bg-gray-800 rounded-full hover:bg-gray-600'
              onClick={handlePrev}
            >
              &lt;
            </button>
            <button
              className='absolute right-14 text-white text-3xl p-2 bg-gray-800 rounded-full hover:bg-gray-600'
              onClick={handleNext}
            >
              &gt;
            </button>
            <img
              src={items[currentImage]}
              alt='image'
              className='object-contain h-[90vh] w-[90vw] max-w-full max-h-full'
              onClick={handleZoom}
            />
          </div>
        )}
      </div>
    );
  };

  export default Slider;

