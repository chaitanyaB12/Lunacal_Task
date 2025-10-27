import React, { useState, useRef } from 'react';
import GalleryCard from './GalleryCard';
import { PlusIcon, ArrowLeftIcon, ArrowRightIcon, QuestionMarkCircleIcon, ViewColumnsIcon } from '@heroicons/react/24/solid';


const images = [
  'https://images.unsplash.com/photo-1761322026605-2d5d35b58d41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',
  'https://images.unsplash.com/photo-1761322026605-2d5d35b58d41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',
  'https://images.unsplash.com/photo-1761322026605-2d5d35b58d41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',
  'https://images.unsplash.com/photo-1761322026605-2d5d35b58d41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',

];

const ITEM_WIDTH_FACTOR = 1.05;
const VISIBLE_COUNT = 3; 

const Gallery = () => {
    // 1. New: useRef to reference the scrollable container
    const galleryRef = useRef(null); 
    const [startIndex, setStartIndex] = useState(0);
    

    
    // Handlers for navigation with scrolling logic
    const handleScroll = (direction) => {
        if (galleryRef.current) {
            const containerWidth = galleryRef.current.clientWidth;
            // Calculate the width of one item, approximating 1/3 of the container width
            const scrollAmount = containerWidth / VISIBLE_COUNT * ITEM_WIDTH_FACTOR;

            if (direction === 'next' && startIndex < images.length - VISIBLE_COUNT) {
                galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                setStartIndex(startIndex + 1);
            } else if (direction === 'prev' && startIndex > 0) {
                galleryRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                setStartIndex(startIndex - 1);
            }
        }
    };
    
    // We no longer slice the array; we rely on scrolling

    return (
        <div className="bg-zinc-700 py-3 px-6  rounded-xl shadow-lg border border-gray-800">
            <div className="flex justify-between items-center mb-1">         
                    <div className="flex items-center mb-1">
                        <button className="p-1 mr-6 rounded-full hover:bg-neutral-800 transition">
                            <QuestionMarkCircleIcon className="w-6 h-6 text-gray-300" />
                        </button>
                    <h2 className="text-xl m-2 rounded-2xl bg-black px-7 py-3 font-bold text-white">Gallery</h2>
                <div className="flex ml-auto lg:ml-42 p-3 space-x-3">
                    <button className="flex  items-center space-x-2 px-3 py-1.5 text-sm font-medium text-white bg-gray-950 rounded-full hover:bg-neutral-800 transition duration-150">
                        <PlusIcon className="w-4 h-4" />
                        <span>ADD IMAGE</span>
                    </button>

                    {/* Left Arrow Button */}
                    <button 
                        onClick={() => handleScroll('prev')}
                        disabled={startIndex === 0}
                        className={`p-2 text-white shadow-xl/80 bg-gray-950 rounded-full transition duration-150 ${
                            startIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-neutral-800'
                        }`}
                    >
                        <ArrowLeftIcon className="w-5 h-5" />
                    </button>

                    {/* Right Arrow Button */}
                    <button 
                        onClick={() => handleScroll('next')}
                        disabled={startIndex >= images.length - VISIBLE_COUNT}
                        className={`p-2 text-white shadow-xl/80 bg-gray-950 rounded-full transition duration-150 ${
                            startIndex >= images.length - VISIBLE_COUNT ? 'opacity-50 cursor-not-allowed' : 'hover:bg-neutral-800'
                        }`}
                    >
                        <ArrowRightIcon className="w-5 h-5" />
                    </button>
                </div>
                </div>
            </div>

            {/* Gallery Track: Must be set to overflow-hidden */}
            <div className="w-full max-w-xl lg:max-w-3xl space-y-4 ">
           <div className='bg-zinc-700 rounded-xl flex flex-row'>
             {/* Vertical icon column at left */}
            <div className="flex flex-col items-center justify-start space-y-2 mr-2 pt-3">
            
                <button className=" rounded-full hover:bg-neutral-800 transition">
                 <ViewColumnsIcon className="w-6 h-6 mt-17 text-gray-300" />
                </button>
            </div>

            <div 
                ref={galleryRef} // 2. Attach the ref
                className="flex overflow-hidden p-8 pr-11 space-x-4" // 3. Key classes: flex and overflow-x-hidden
            >
                {/* 4. Map over ALL images, not just 3 */}
                {images.map((src, index) => (
                    // 5. flex-shrink-0 prevents items from squishing when scrolling
                    <div key={index} className="w-1/3  h-36 flex"> 
                        <GalleryCard imageSrc={src} />
                    </div>
                ))}
            </div>
            </div>
        </div>
        </div>
    );
};

export default Gallery;