import React from "react";

const ZoomModal = ({ image, onClose }) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-md z-50"
      onClick={onClose}
    >
      <div
        className="relative bg-white p-4 rounded-lg shadow-lg"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal on image click
      >
        <img
          src={image}
          alt="Zoomed Avatar"
          className="max-w-[90vw] max-h-[90vh] object-contain"
        />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-black rounded-full p-1 hover:bg-gray-700"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ZoomModal;
