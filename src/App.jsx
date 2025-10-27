import React, { useState } from 'react';
import TabBar from './components/TabBar';
import TabContent from './components/TabContent';
import Gallery from './components/Gallery';
import { QuestionMarkCircleIcon, ViewColumnsIcon} from '@heroicons/react/24/solid';
const App = () => {
  const [activeTab, setActiveTab] = useState('About Me');

  return (
    // Outer container: Dark background, uses flex to push content to the far right
    // 'justify-end' pushes all content to the right edge.
    <div className="min-h-screen bg-neutral-800 flex justify-end p-4 md:p-10 lg:p-13">
      
      <div className='w-full max-w-7xl mx-auto'>
      <div className='grid gap-8 lg:grid-cols-12 lg:gap-8'>

       {/* 1. LEFT PANEL: Empty Placeholder (lg:col-span-5) - Fulfills Assignment Instruction #4 */}
          <div className="
               hidden lg:block lg:col-span-5 
            rounded-xl shadow-2xl border border-neutral-700
            bg-zinc-700 text-white
            min-h-[600px] xl:min-h-[660px] min-w-[300px] xl:min-w-[700px]
             // Ensures the empty space is visible
          ">
             
            </div>
            </div>
            {/* This space is intentionally EMPTY to fulfill assignment requirement #4 */}
          </div>
          
      {/* Widgets Container: Defines the maximum width and stacks the two widgets */}
      {/* This container will be pushed to the right edge by the parent's justify-end class. */}
      <div className="w-full max-w-xl lg:max-w-2xl space-y-4"> 
        
        {/* 1. Top Widget: Tabs and Content */}
        <div className="bg-zinc-700 rounded-xl shadow-2xl border border-[#4B5563] flex flex-row p-2 sm:p-3 md:p-4">
          <div className="flex flex-col items-center justify-start space-y-2 mr-4 pt-2">
            <button className="rounded-full hover:bg-neutral-800 transition">
              <QuestionMarkCircleIcon className="w-6 h-6 text-gray-300" />
            </button>
          <button className=" rounded-full hover:bg-neutral-800 transition">
            <ViewColumnsIcon className="mt-25 w-6 h-6 text-gray-300" />
          </button>
      </div>
  <div className="flex-1">
    <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    <TabContent activeTab={activeTab} />
  </div>
      </div>
        <hr className=" border-2  shadow-xl border-gray-600 opacity-50" />

        {/* 2. Bottom Widget: Gallery */}
        <Gallery />
         <hr className=" border-2 shadow-xl border-gray-600 opacity-50" />

      </div>
    </div>
  );
};

export default App;

