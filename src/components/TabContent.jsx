import React from 'react';

const contentMap = {
  'About Me': {
    title:
      "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.",
    body: 'I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and 4-year-old twin daughters – Emma and Ella.',
  },
  Experiences: {
    title: 'Work History & Key Projects',
    body: 'Salesforce (3 Years): Top Sales Performer 2023. Tech-Pro Solutions (5 Years): Senior Account Manager consistently exceeded targets.',
  },
  Recommended: {
    title: 'Testimonials & Skills',
    body: '“Dave is a phenomenal leader and a master of closing deals.” Key Skills: Enterprise Sales, CRM Management, Negotiation, SaaS.',
  },
};

const TabContent = ({ activeTab }) => {
  const content = contentMap[activeTab];

  return (
    <div className="m-2 sm:m-3 md:m-4 h-auto md:h-47  overflow-y-auto transition-opacity duration-500 ease-in-out p-3 sm:p-4 md:p-5">
      <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2">
        {content.title}
      </h3>
      <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{content.body}</p>
    </div>
  );
};

export default TabContent;
