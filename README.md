# 🌿 Safar Diaries (Travel Journal)

A React travel journal where you can record trips with photos and stories, then view, edit, delete, search and filter them. "Safar" means journey.

**Repository:** https://github.com/mohammedshanvc-droid/travel-journal

## Features

- Animated splash screen when the home page is opened or refreshed
- Sliding hero banner with swipe support
- Trip cards with cover photo, title, place, dates, category and rating
- Grid view and timeline view
- Add and edit trips with form validation
- Photo upload from your device, or image links
- Delete with a custom confirmation modal
- Toast messages for add, edit and delete
- Trip details page with a photo gallery and lightbox
- Search by title or place, combined with a category filter
- Travel summary: number of trips, places and countries
- Popular places in India, shown five at a time
- Light and dark themes
- Responsive layout with a mobile menu
- Fallback for broken or missing images
- 404 page and "Trip not found" message

## Technologies

- React with Vite
- Tailwind CSS
- React Router
- Redux Toolkit and React Redux
- Context API
- Git and GitHub

## How to run

You need Node.js installed.

```bash
git clone https://github.com/mohammedshanvc-droid/travel-journal.git
cd travel-journal
npm install
npm run dev
```

Open the `localhost` link shown in the terminal.

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/add` | Add a journey |
| `/trip/:id` | Trip details |
| `/edit/:id` | Edit a journey |
| Any other address | 404 page |

## How Redux Toolkit and Context API are used

**Redux Toolkit** manages the trips. The store is created in `features/store.js`, and `features/tripsSlice.js` has the `addTrip`, `editTrip` and `deleteTrip` actions. Pages read trips with `useSelector` and change them with `dispatch`. I used Redux because several pages share and change the same data.

**Context API** manages the theme (`ThemeContext`) and toast messages (`ToastContext`). These are simple app-wide settings, so Context is enough and avoids passing props through many components.

## React concepts used

- Components and JSX
- Props and `useState`
- Event handling
- Conditional rendering
- Lists with `map()` and unique keys
- Controlled forms
- `useEffect` for timers, the theme and dialogs
- `useRef` for dialogs and swiping
- `useParams`, `useNavigate` and `useLocation`

## Design choices

- **Colours:** green and white, for a calm, nature-inspired feel that lets the photos stand out.
- **Fonts:** Young Serif for headings and Figtree for body text.
- **Photos first:** large banner and image cards, so it feels like a travel product.
- **Movement:** short entrance and hover animations that guide the eye.
- **Theme variables:** colours and fonts are defined once in `index.css`.

## Project structure

```
src/
  components/   reusable UI
  context/      theme and toast
  data/         sample trips
  features/     Redux store and slice
  pages/        route pages
public/images/  banner, trip and popular place photos
```

## Design sketches

| Home | Details | Form |
|---|---|---|
| ![Home sketch](docs/sketches/home.jpg) | ![Details sketch](docs/sketches/details.jpg) | ![Form sketch](docs/sketches/form.jpg) |

## Screenshots

### Desktop

| Page | Light | Dark |
|---|---|---|
| Home | ![Home light](docs/screenshots/home-desktop-light.png) | ![Home dark](docs/screenshots/home-desktop-dark.png) |
| Details | ![Details light](docs/screenshots/details-desktop-light.png) | ![Details dark](docs/screenshots/details-desktop-dark.png) |
| Form | ![Form light](docs/screenshots/form-desktop-light.png) | ![Form dark](docs/screenshots/form-desktop-dark.png) |

### Mobile

| Page | Light | Dark |
|---|---|---|
| Home | ![Home light](docs/screenshots/home-mobile-light.png) | ![Home dark](docs/screenshots/home-mobile-dark.png) |
| Details | ![Details light](docs/screenshots/details-mobile-light.png) | ![Details dark](docs/screenshots/details-mobile-dark.png) |
| Form | ![Form light](docs/screenshots/form-mobile-light.png) | ![Form dark](docs/screenshots/form-mobile-dark.png) |

## Note

Data is kept in memory, as the project uses no backend or database. Added and edited trips reset when the page is refreshed.
