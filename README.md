# Movies App

This is a simple movies web application built using React and Redux Toolkit. The application allows users to view movies, manage their favorites, and perform basic operations like deleting and updating data. The UI is styled using Material UI, and a JSON Server is used as a fake backend.

---

## Features

- View all movies
- Add and remove movies from favorites
- Delete movies
- Toggle favorite status
- View movie details
- State management using Redux Toolkit
- Styled using Material UI
- Uses JSON Server as a fake backend

---

## Technologies Used

- React.js
- Redux Toolkit
- React Router DOM
- Material UI (MUI)
- Axios
- JSON Server

---

## Project Structure

- pages/ → contains main pages such as Home, Details, and Favorites
- components/ → reusable components like MovieCard
- redux/ → store configuration and slices
- contexts/ → context logic (if used)

---

## How to Run the Project

### 1. Install dependencies

npm install

### 2. Run JSON Server

Open a terminal and run:

npx json-server --watch db.json --port 3001

### 3. Run the React application

Open another terminal and run:

npm run dev

How to Use

Open the application in your browser:

http://localhost:5173/

You can view movies, mark them as favorites, remove them from favorites, delete movies, and navigate to the details page.
