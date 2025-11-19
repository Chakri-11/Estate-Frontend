import React, { useContext, useState } from 'react';
import bg from '../assets/bg.png';
import { Link, useNavigate } from 'react-router-dom';
import  apiRequest from '../library/api.js'
import { AuthContext } from '../context/authContext.jsx';
import loginimg from '../assets/image1.jpg';

const Login = () => {
  const [error, setError] = useState('');
  const [loading,setLoading] = useState(false)
  const {updateUser}=useContext(AuthContext)

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    setError("")

    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    console.log(email, password);

    try {
      const res=await apiRequest.post('/auth/login', {
        email,
        password,
      });
      updateUser(res.data)
      navigate("/")
    } catch (err) {
      setError(err.response.data.message);
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <div className="flex h-[calc(100vh-90px)]">
      <div className=' absolute top-0 left-0 h-full w-full z-[-1]' style={{ backgroundImage: `url(${loginimg})`, backgroundSize: 'cover' }}></div>
      <div className="flex-3 flex flex-col h-full items-center justify-center gap-5">
      <div className=' absolute top-0 h-full w-full z-[-1] ' style={{ backgroundImage: `url(${loginimg})`, backgroundSize: 'cover' }}></div>
        <form
          className="flex flex-col gap-5 w-[70%] sm:w-[50%]"
          onSubmit={handleSubmit}
        >
          <h1 className="font-semibold text-center text-xl">Welcome Back..</h1>
          <input
            name="email"
            type="text"
            placeholder="Email"
            minLength={5}
            maxLength={20}
            className="p-2 md:p-3 border border-gray-300 rounded"
            required
          />
          <input
            name="password"
            type="password"
            minLength={8}
            maxLength={20}
            placeholder="Password"
            className="p-2 md:p-3 border border-gray-300 rounded"
            required
          />
          <button disabled={loading} className="p-3 rounded border-none text-white font-bold cursor-pointer bg-slate-900">
          {loading ? 'Processing...' : 'Log in'}
          </button>
          {error && <span className="text-red-700">{error}</span>}
        </form>
        <Link to="/register" className="text-sm font-medium text-black border-b border-black">
          {"Don't"} you have an account?
        </Link>
      </div>
      <div className="flex-2 hidden md:flex relative bg-a w-full">
        <img
          className="absolute right-0 md:max-w-[107%] lg:max-w-[115%] h-full"
          src={bg}
          alt="bg"
        />
      </div>
    </div>
  );
};

export default Login;
