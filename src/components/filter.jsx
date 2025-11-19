import React, { useState } from 'react'
import { AiOutlineSearch } from 'react-icons/ai';
import { useSearchParams } from 'react-router-dom';

const Filter = () => {

    const [searchParams,setSearchParams] = useSearchParams()
    const [query,setQuery] = useState({
        type : searchParams.get('type') || '',
        city : searchParams.get('city') || '',
        property : searchParams.get('property') || '',
        minPrice : searchParams.get('minPrice') || 1000,
        maxPrice : searchParams.get('maxPrice') || 1000000000,
        bedroom : searchParams.get('bedroom') || 1,
    })
    const handleChange = (e) =>{
        setQuery({
            ...query,
            [e.target.name]:e.target.value
        })
    }
    const handleFilter = () =>{
        setSearchParams(query)
    }
    console.log(searchParams)
  return (
    <div className='flex flex-col gap-1 pb-10 sm:pr-10'>
        <p className='text-xl font'>Search results for <b className=' font-semibold capitalize'>{searchParams.get('city')}</b></p>
        <div>
            <div className='flex flex-col'>
                <label htmlFor='city'>Location</label>
                <input type='text' name='city' placeholder='City Location' onChange={handleChange} defaultValue={query.city} className='px-2 py-1 border border-gray-600 '/>
            </div>
        </div>
        <div className='sm:flex flex-row justify-between grid grid-cols-3 gap-x-3 sm:gap-x-0'>
            <div className='flex flex-col sm:w-[16%]'>
                <label htmlFor='type'>Type</label>
                <select name='type' onChange={handleChange} defaultValue={query.type} className='px-1 py-1 border border-gray-600 '>
                    <option value=''>Any</option>
                    <option value='buy'>Buy</option>
                    <option value='bent'>Rent</option>
                </select>
            </div>
            <div className='flex flex-col sm:w-[16%]'>
                <label htmlFor='property'>Property</label>
                <select name='property' onChange={handleChange} defaultValue={query.property} className='px-1 py-1 border border-gray-600 '>
                    <option value="">Any</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Land">Land</option>
                    <option value="house">House</option>
                    <option value="Rent">Plot</option>
                </select>
            </div>
            <div className='flex flex-col sm:w-[16%]'>
                <label htmlFor='minPrice'>Min Price</label>
                <input type='number' name='minPrice' min={500} max={1000000000} placeholder='any' onChange={handleChange} defaultValue={query.minPrice} className='px-1 py-1 border border-gray-600 '/>
            </div>
            <div className='flex flex-col sm:w-[16%]'>
                <label htmlFor='maxPrice'>Max Price</label>
                <input type='number' name='maxPrice' min={500} max={1000000000} placeholder='any' onChange={handleChange} defaultValue={query.maxPrice} className='px-1 py-1 border border-gray-600 ' />
            </div>
            <div className='flex flex-col sm:w-[16%]'>
                <label htmlFor='bedroom'>Bedroom</label>
                <input type='number' name='bedroom' min={1} max={10} placeholder='any' onChange={handleChange} defaultValue={query.bedroom} className='px-1 py-1 border border-gray-600 '/>
            </div>
            <div className='flex flex-col-reverse text-center sm:w-10 '>
                <button type='submit' onClick={handleFilter} className='px-2 py-1.5 bg-gradient-to-r from-purple-600 to-blue-500 border border-purple-600 text-white p-2 rounded-md cursor-pointer'>
                 <AiOutlineSearch className='icon hidden sm:block' size={25} />
                 <p className='text-md text-center sm:hidden'>Search</p>
                </button>
            </div>
        </div>
    </div>
  )
}

export default Filter