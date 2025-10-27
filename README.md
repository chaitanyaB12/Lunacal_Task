Responsive Salesforce Profile & Gallery Assignment
A responsive React UI assignment replicating the provided Salesforce sales rep Figma profile and gallery component, per internship instructions.

Features
Responsive layout: adapts for laptop/desktop screens (≥768px width)

Empty left-side panel on large screens for exact Figma layout

Three-tab profile widget ("About Me", "Experiences", "Recommended"), with smooth toggling

Gallery widget showing images in a responsive horizontal scroll, 3 images visible at a time

Icon row interactions (question mark, grid) matching the UI prototype

Custom shadows, rounded corners, colors, margins, and interactions per design

Technologies Used
React (Vite/CRA or Next.js)

Tailwind CSS

Heroicons (SVG Icon set)

CSS Flexbox & Grid

``` Folder Structure

src/
├── components/
│   ├── App.jsx
│   ├── TabBar.jsx
│   ├── TabContent.jsx
│   ├── Gallery.jsx
│   └── GalleryCard.jsx
├── assets/
│   └── (images, icons, etc)
└── index.js
```


Getting Started
1. Clone the repository

git clone <your-repo-link>
cd <repo-folder>


2. Install dependencies

npm install


3. Start the development server

npm run dev

4. View the app
Open http://localhost:3000 in your browser.

``Assignment Instructions :

1. Duplicate the provided Figma for local use

2. Build UI per Figma specificity and given assignment instructions

3. Ensure only the right-side widgets and gallery are visible on mobile (<768px), empty left panel on desktop

4. All components, icons, and interactions must match the Figma (refer to “Official Instructions”)


Credits
Made and created by Chaitanya