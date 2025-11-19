import React, { useState } from 'react';
import { send } from 'emailjs-com';  // Import EmailJS
import bg from '../assets/bg.png';
import Footer from './footer';
import contactus from '../assets/contactus.jpg';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, message } = formData;

    try {
      // Send email via EmailJS
      const response = await send(
        'service_umfxpz3',          // Replace with your service ID
        'template_8qlgw4q',         // Replace with your template ID
        {
          name,
          email,
          message
        },
        'Kd78tL67hj6ACaKyv'         // Replace with your user ID (public key)
      );

      if (response.status === 200) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert('Failed to send message.');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Error sending message.');
    }
  };

  return (
    <div className='flex flex-col md:flex-row h-max md:h-[calc(100vh-90px)]'>
      <div className='flex-3 flex flex-col h-full items-center justify-center gap-5'>
      <h1 className="text-center text-[1.5rem] text-black">
            Contact <span className="bg-yellow-400 text-white inline-block  px-[1rem] [clip-path:polygon(100%_0,_90%_50%,_100%_99%,_0%_100%,_2%_50%,_0%_6%)]">us</span>
        </h1>
        <div className='flex w-full gap-2'>
          <div className='hidden sm:block flex-2 pt-8'>
             <img src={contactus} alt="error" className="rounded-md h-[200px] "/>
          </div>
        <form onSubmit={handleSubmit} className="flex-3 flex flex-col gap-3 w-[300px] sm:w-[50%] md:pr-10">
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="p-1 border border-gray-300 rounded"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="p-1 border border-gray-300 rounded"
            required
          />
          <textarea
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full  border border-gray-300 rounded-md"
            rows="5"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
        </div>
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

export default Contact;
