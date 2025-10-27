import React from 'react';

const GalleryCard = ({ imageSrc}) => {
  return (
    // The wrapper defines the transition and hover effects (lift/shadow)
    <div className="
      relative hover:scale-110 hover:-rotate-2 w-50 `aspect-[4/3]` rounded-lg cursor-pointer
      transition-all duration-500 ease-in-out 
       hover:shadow-2x  hover:shadow-[#4B5563]/50
      group // Add group class for targeting children on hover
    ">
      {/* Image container handles the scaling */}
      <img
        src={imageSrc}
        alt="Gallery Item"
        className="
          w-full h-full object-cover   grayscale hover:grayscale-0 rounded-2xl
          transition-all duration-500 ease-in-out
           // Image scales up smoothly on hover
        "
      />
      
      {/* Dark Overlay and Ribbed Lines to match the Figma aesthetic */}
      <div className=" inset-0  bg-grey-900"></div>
      <div className=" inset-0 flex">
        <div className="w-1/2 border-[#4B5563]"></div> 
        <div className="w-1/3 border-r border-[#4B5563]/50"></div>
        <div className="w-1/3"></div>
      </div>
    </div>
  );
};

export default GalleryCard;

