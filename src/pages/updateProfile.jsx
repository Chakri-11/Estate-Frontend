import React, { useContext, useState } from 'react';
import noavatar from '../assets/noavatar.jpg';
import { AuthContext } from '../context/authContext';
import apiRequest from '../library/api';
import { useNavigate } from 'react-router-dom';
import UploadWidget from './widget';
import loginimg from '../assets/image1.jpg';

const UpdateProfile = () => {
    const [loading, setLoading] = useState(false);
    const { currentUser, updateUser } = useContext(AuthContext);
    const [error, setError] = useState("");
    const [avatar, setAvatar] = useState([]);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.target);
        const username = formData.get('username');
        const email = formData.get('email');
        const password = formData.get('password');

        try {
            const res = await apiRequest.put(`/users/${currentUser.id}`, {
                username,
                email,
                password,
                avatar:avatar[0],
            });

            updateUser(res.data);
            console.log(res.data);
            navigate("/profile");
        } catch (err) {
            console.log(err);
            setError(err?.response?.data?.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='flex h-[calc(100vh-90px)]'>
            <div className=' absolute top-0 left-0 h-full w-full z-[-1]' style={{ backgroundImage: `url(${loginimg})`, backgroundSize: 'cover' }}></div>
            <div className='flex-3 flex flex-col h-[100%] items-center justify-center gap-5'>
                <div className=' absolute top-0 h-full w-full z-[-1]' style={{ backgroundImage: `url(${loginimg})`, backgroundSize: 'cover' }}></div>
                <form
                    onSubmit={handleSubmit}
                    className='flex flex-col gap-5 w-[70%] sm:w-[50%]'
                >
                    <h1 className='font-semibold text-center text-xl'>Update Profile</h1>
                    <label htmlFor='username' className='sr-only'>Username</label>
                    <input
                        name='username'
                        id='username'
                        type='text'
                        placeholder='Username'
                        minLength={5}
                        maxLength={20}
                        className='p-2 md:p-3 border border-gray-300 rounded'
                        defaultValue={currentUser.username}
                    />
                    <label htmlFor='email' className='sr-only'>Email</label>
                    <input
                        name='email'
                        id='email'
                        type='text'
                        placeholder='Email'
                        className='p-2 md:p-3 border border-gray-300 rounded'
                        defaultValue={currentUser.email}
                    />
                    <label htmlFor='password' className='sr-only'>Password</label>
                    <input
                        name='password'
                        id='password'
                        type='password'
                        placeholder='Password'
                        minLength={8}
                        maxLength={20}
                        className='p-2 md:p-3 border border-gray-300 rounded'
                    />
                    <button
                        type='submit'
                        className='p-3 rounded border-none text-white font-bold cursor-pointer bg-slate-900'
                        disabled={loading}
                    >
                        {loading ? 'Updating...' : 'Update'}
                    </button>
                    {error && <span className="text-red-700">{error}</span>}
                </form>
            </div>
            <div className='flex-2 bg-a hidden md:flex flex-col gap-5 items-center justify-center'>
                <img
                    className='w-1/2 object-cover avatar'
                    src={avatar[0] ||currentUser.avatar || noavatar}
                    alt='User Avatar'
                />
                <UploadWidget
                    uwConfig={{
                        cloudName: "krishnadev",
                        uploadPreset: "estate",
                        multiple: false,
                        maxImageFileSize: 2000000,
                        folder: "avatars",
                    }}
                    setState={setAvatar}
                />
            </div>
        </div>
    );
};

export default UpdateProfile

