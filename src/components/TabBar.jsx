

// import React from 'react';

// const tabs = ['About Me', 'Experiences', 'Recommended'];

// const TabBar = ({ activeTab, setActiveTab }) => {
//   return (
//     // Added 'w-fit' to make the width fit the content, and 'mx-auto' to center it horizontally.
//     <div className="flex p-1 bg-black rounded-2xl shadow-inner mx-auto w-fit">
//       {tabs.map((tab) => (
//         <button
//           key={tab}
//           onClick={() => setActiveTab(tab)}
//           className={`
//             px-8 py-2 m-1 text-sm font-semibold rounded-2xl
//             transition-all start-0 duration-300 ease-in-out
//             ${activeTab === tab
//               ? 'bg-[#3b3c3d] ring-1 text-white shadow-lg' // Active state: dark gray/blue background
//               : 'text-gray-400  hover:text-white hover:bg-[#444647] hover:bg-opacity-50' // Inactive state with hover
//             }
//           `}
//         >
//           {tab}
//         </button>
//       ))}
//     </div>
//   );
// };

// export default TabBar;


import React from 'react';

const tabs = ['About Me', 'Experiences', 'Recommended'];

const TabBar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex flex-wrap justify-center p-1 bg-black rounded-2xl mx-auto w-full  sm:w-fit">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`
            px-4 sm:px-6 md:px-8 py-2 m-1 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 ease-in-out
            ${
              activeTab === tab
                ? 'bg-[#3b3c3d]  text-white shadow-xl/100'
                : 'text-gray-400 hover:text-white hover:bg-[#444647] hover:bg-opacity-50'
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default TabBar;
