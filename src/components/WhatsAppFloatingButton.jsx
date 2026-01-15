import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppFloatingButton = () => {
  const phoneNumber = '1234567890'; // Replace with actual WhatsApp number
  const message = encodeURIComponent('Hello! I am interested in your properties.');

  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition hover:scale-110 hover:bg-[#20BA5A] hover:shadow-xl"
      aria-label="Contact us on WhatsApp"
    >
      <FaWhatsapp className="h-7 w-7" />
    </button>
  );
};

export default WhatsAppFloatingButton;
