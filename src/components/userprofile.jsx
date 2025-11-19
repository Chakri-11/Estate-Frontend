import React, { useState } from "react";
import apiRequest from "../library/api";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import noavatar from "../assets/noavatar.jpg";
import ZoomModal from "./zoom";

const UserProfile = () => {
  const { currentUser, updateUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const [isZoomed, setIsZoomed] = useState(false);

  const handleLogout = async () => {
    try {
      await apiRequest.post("/auth/logout");
      updateUser(null);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col gap-1 relative">
      <span className="flex items-center">
        <p className="text-md font-serif w-20">Avatar</p>
        <b className="w-3">:</b>
        <img
          src={currentUser.avatar || noavatar}
          alt=""
          className="object-cover h-12 w-12 rounded-full cursor-pointer"
          onClick={() => setIsZoomed(true)}
        />
      </span>
      <span className="flex items-center">
        <p className="text-md font-serif w-20">Username</p>
        <b className="w-3">:</b>
        <p className="text-sm">{currentUser.username}</p>
      </span>
      <span className="flex items-center">
        <p className="text-md font-serif w-20">E-mail</p>
        <b className="w-3">:</b>
        <p className="text-sm">{currentUser.email}</p>
      </span>
      <button
        onClick={handleLogout}
        className="bg-gray-900 text-white w-[100px] border-none py-1.5 rounded-md mt-2 cursor-pointer"
      >
        Logout
      </button>

      {isZoomed && (
        <ZoomModal
          image={currentUser.avatar || noavatar}
          onClose={() => setIsZoomed(false)}
        />
      )}
    </div>
  );
};

export default UserProfile;
