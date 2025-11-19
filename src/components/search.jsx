import React from 'react'
import { AiOutlineSearch } from 'react-icons/ai'
import { useState } from 'react'
import { Link } from 'react-router-dom';

const types = ["buy", "rent"]

const Search = () => {
  const [query, setQuery] = useState({
    type: "buy",
    location: "",
    minPrice: 0,
    maxPrice: 0,
  })

  const switchType = (val) => {
    setQuery((prev) => ({ ...prev, type: val }))
  }

  const handleChange = (e) =>{
    setQuery((prev) => ({ ...prev, [e.target.name]:e.target.value }))
  }

  return (
    <div>
      <div className='type'>
        {types.map((type) => (
              <button
                key={type}
                onClick={() => switchType(type)}
                className={`px-8 py-2 border border-gray-600 ${query.type === type ? 'bg-black text-white' : ''} rounded-t-lg sm:border-b-0`}>
                {type}
              </button>
        ))}
      </div>
      <div className=''>
      <form className="flex flex-col sm:flex-row md:w-[90%] sm:border sm:border-gray-600 rounded-md overflow-hidden">
          <input
            type="text"
            name="city"
            placeholder="City"
            className="flex-1 py-2 px-3 border-b sm:border-none outline-none"
            onChange={handleChange}
          />
          <input
            type="number"
            name="minPrice"
            min={0}
            max={10000000}
            placeholder="Min Price"
            className="flex-1 py-2 px-3 border-b sm:border-none outline-none"
            onChange={handleChange}
          />
          <input
            type="number"
            name="maxPrice"
            min={0}
            max={10000000}
            placeholder="Max Price"
            className="flex-1 py-2 px-3 border-b sm:border-none outline-none"
            onChange={handleChange}
          />
          <Link to={`/list?type=${query.type}&city=${query.city}&minPrice=${query.minPrice}&maxPrice=${query.maxPrice}`}>
            <button
            type="submit"
            className="flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-500 text-white px-4 py-2 cursor-pointer transition-all hover:from-blue-500 hover:to-purple-600"
            >
            <AiOutlineSearch size={25} />
          </button>
          </Link>

        </form>
      </div>
    </div>
  );
};

export default Search;
