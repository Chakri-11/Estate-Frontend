import React, { useRef, useState,Component } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import apiRequest from '../library/api'
import UploadWidget from './widget'
import { useNavigate } from 'react-router-dom'


class SuppressFindDOMNodeWarning extends Component {
  componentDidCatch(error) {
    if (error.message.includes('findDOMNode is deprecated')) {
      return;
    }
    throw error; 
  }

  render() {
    return this.props.children;
  }
}

const NewPost = () => {
  const quillRef = useRef(null);

  const [value, setValue] = useState('')
  const [error,setError] = useState(false)
  const [images,setImages] = useState([])

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const inputs = Object.fromEntries(formData)

    try{
        const res =await apiRequest.post("/posts",{
            postData:{
                title: inputs.title,
                price: parseInt(inputs.price),
                address: inputs.address,
                city: inputs.city,
                latitude: inputs.latitude,
                longitude: inputs.longitude,
                bedroom: parseInt(inputs.bedroom),
                bathroom: parseInt(inputs.bathroom),
                type: inputs.type,
                property: inputs.property,
                images: images,
            },
            postDetails:{
                description: value,
                utilities: inputs.utilities,
                pet_policy: inputs.pet,
                income: inputs.income,
                size: parseInt(inputs.size),
                school: parseInt(inputs.school),
                bus_stop: parseInt(inputs.bus),
                restaurant: parseInt(inputs.restaurant),
            }
        })

    navigate("/"+res.data.id)
    }catch(err){

        console.log(err)
        setError(error)
    }
  }

  return (
    <SuppressFindDOMNodeWarning>
    <div className="flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)]">
      <div className="flex-3">
        <div className="h-[100%] flex flex-col md:overflow-y-scroll pb-10 sm:pr-2 md:pr-10">
          <p className="text-2xl font-semibold text-center text-amber-800 py-5">
            Add New Post
          </p>
          <form onSubmit={handleSubmit} className="flex justify-between flex-wrap gap-1">
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="title" className="text-md md:text-lg font-semibold">
                Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col md:gap-1">
              <label htmlFor="price" className="text-md md:text-lg font-semibold">
                Price
              </label>
              <input
                id="price"
                name="price"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="address" className="text-md md:text-lg font-semibold">
                Address
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-full h-80 sm:h-72 flex flex-col gap-1">
              <label htmlFor="desc" className="text-md md:text-lg font-semibold">
                Description
              </label>
              <ReactQuill
                ref={quillRef}
                theme="snow"
                onChange={setValue}
                value={value}
                className="h-52 text-base"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="city" className="text-md md:text-lg font-semibold">
                City
              </label>
              <input
                id="city"
                name="city"
                type="text"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="bedroom" className="text-md md:text-lg font-semibold">
                Bedroom Number
              </label>
              <input
                min={1}
                id="bedroom"
                name="bedroom"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="bathroom" className="text-md md:text-lg font-semibold">
                Bathroom Number
              </label>
              <input
                min={1}
                id="bathroom"
                name="bathroom"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="latitude" className="text-md md:text-lg font-semibold">
                Latitude
              </label>
              <input
                id="latitude"
                name="latitude"
                type="text"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="longitude" className="text-md md:text-lg font-semibold">
                Longitude
              </label>
              <input
                id="longitude"
                name="longitude"
                type="text"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="type" className="text-md md:text-lg font-semibold">
                Type
              </label>
              <select
                name="type"
                className="p-2 rounded border border-gray-400"
              >
                <option value="rent" defaultChecked>
                  Rent
                </option>
                <option value="buy">Buy</option>
              </select>
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="property" className="text-md md:text-lg font-semibold">
                Property
              </label>
              <select
                name="property"
                className="p-2 rounded border border-gray-400"
              >
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="condo">Plot</option>
                <option value="land">Land</option>
              </select>
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="utilities" className="text-md md:text-lg font-semibold">
                Utilities Policy
              </label>
              <select
                name="utilities"
                className="p-2 rounded border border-gray-400"
              >
                <option value="owner">Owner is responsible</option>
                <option value="tenant">Tenant is responsible</option>
                <option value="shared">Shared</option>
              </select>
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="pet" className="text-md md:text-lg font-semibold">
                Pet Policy
              </label>
              <select
                name="pet"
                className="p-2 rounded border border-gray-400"
              >
                <option value="allowed">Allowed</option>
                <option value="not-allowed">Not Allowed</option>
              </select>
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="income" className="text-md md:text-lg font-semibold">
                Income Policy
              </label>
              <input
                id="income"
                name="income"
                type="text"
                placeholder="Income Policy"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="size" className="text-md md:text-lg font-semibold">
                Total Size (sqft)
              </label>
              <input
                min={0}
                id="size"
                name="size"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="school" className="text-md md:text-lg font-semibold">
                School
              </label>
              <input
                min={0}
                id="school"
                name="school"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="bus" className="text-md md:text-lg font-semibold">
                Bus
              </label>
              <input
                min={0}
                id="bus"
                name="bus"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col gap-1">
              <label htmlFor="restaurant" className="text-md md:text-lg font-semibold">
                Restaurant
              </label>
              <input
                min={0}
                id="restaurant"
                name="restaurant"
                type="number"
                className="p-2 rounded border border-gray-400"
              />
            </div>
            <div className="w-[140px] sm:w-1/4 flex flex-col-reverse gap-1 pt-4 sm:pt-0">
              <button className="rounded bg-teal-600 text-white font-bold p-2 cursor-pointer">
                Add
              </button>
            </div>
            {error && <span className="text-red-700">{error}</span>}
          </form>
        </div>
      </div>
      <div className="flex-2 bg-a hidden md:flex flex-col justify-between items-center h-[100%] ">
        <div className='flex flex-col justify-between items-center overflow-y-scroll h-[100%] w-[100%]'>
            <div className="grid grid-cols-2 gap-4 p-2">
                {images.map((image, index) => (
                  <img
                    src={image}
                    key={index}
                    alt=""
                    className="w-[100%] h-[230px] object-cover rounded-[5px]"
                  />
                ))}
            </div>
        </div>
            <UploadWidget
                uwConfig={{
                    cloudName: "krishnadev",
                    uploadPreset: "estate",
                    multiple: true,
                    folder: "posts",
                }}

                setState={setImages}
            />
           
      </div>
    </div>
    </SuppressFindDOMNodeWarning>
  );
};

export default NewPost;
