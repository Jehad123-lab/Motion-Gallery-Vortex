# Motion Gallery Vortex
https://ai.studio/apps/drive/19Dvh5xjp8Mcg1cF941TvqsxhVpM86RlH

An immersive web application displaying a "black hole" effect where images are pulled from the edges of the screen towards a central point. This project is built with React, Framer Motion for animations, and styled using a CSS-in-JS approach.

## ELI10 TLDR

It's like a space movie where pictures fly out of the dark and get sucked into a tiny spot in the middle, over and over.

## Directory Structure

```
.
├── Asset/
│   ├── Font/
│   ├── Image/
│   ├── Model/
│   ├── SVG/
│   └── Video/
├── components/
│   └── App/
│       └── VortexGallery.tsx
├── App.tsx
├── bugReport.md
├── index.html
├── index.tsx
├── importmap.js
├── metadata.json
├── noteBook.md
└── README.md
```

## How It Works

- **React & Framer Motion**: The core of the application is built with React. Animations are handled declaratively using Framer Motion.
- **Dynamic Properties**: Each image is assigned random properties (starting position, speed, delay) to create a chaotic, organic effect.
- **CSS-in-JS**: All styling is handled within JavaScript components, ensuring styles are scoped and co-located with their components.
- **Modular Architecture**: The main visual component (`VortexGallery`) is separated from the main `App` shell for better organization.
