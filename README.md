# Travel Journal

A React app to record trips with photos and stories.

## Features
- Add, view, edit and delete trips, with a delete confirmation
- Form validation and toast messages
- Photo upload or image links
- Photo gallery with a large view
- Grid and timeline views
- Search and category filter
- Sliding banner of places in India
- Light and dark themes
- Responsive design with a mobile menu

## Technologies
React, Vite, Tailwind CSS, React Router, Context API, Redux Toolkit

## How to run
```bash
git clone https://github.com/mohammedshanvc-droid/travel-journal.git
cd travel-journal
npm install
npm run dev
```

## State management
- **Redux Toolkit** stores the trips, which several pages read, add, edit and delete.
- **Context API** shares the theme and toast messages across the app.

## Project structure
```
src/
  components/   reusable UI
  context/      theme and toast
  data/         sample trips
  features/     Redux store and slice
  pages/        route pages
public/images/  banner and trip photos
```

## Note
Added trips reset when the page is refreshed, as there is no database.
