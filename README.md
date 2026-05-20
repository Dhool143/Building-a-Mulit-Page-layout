# Welcome to React Router!

# Building-a-Muilt-layout

## Description

This a multi-page blog application built using Remix and React Router v7.

The application allows users to:
- Navigate between multiple pages
- View blog posts dynamically
- Use routing with React Router
- Handle invalid routes safely

This App demonstrates:
- File-based routing
- Dynamic routes
- Navigation layouts
- React Router hooks
- CSS styling



## Features

- Home page displaying all blog posts
- About page
- Dynamic blog post pages
- Navigation bar
- Dynamic routing using URL parameters
- Return to Feed navigation
- Edge case handling for invalid routes



## Technologies Used

- React
- Remix
- React Router v7
- JavaScript
- CSS



##  Structure

txt id="9c7x4w" app ├── data │   └── posts.js │ ├── routes │   ├── _index.jsx │   ├── about.jsx │   └── post.$postId.jsx │ ├── app.css └── root.jsx 



## Routing

| Route | Description |
|------|------|
| / | Home page |
| /about | About page |
| /post/:postId | Dynamic blog post page |



## Functionality

### Home Page
Displays all blog posts using the map() function.

### About Page
Provides information about the application.

### Dynamic Routing
The application uses dynamic routes with:
- useParams()
- find()

to load blog posts based on the URL.

### Navigation
The application uses:
- Link component
- useNavigate()

for navigation between pages.

### Edge Case Handling
Invalid routes display a 404 Not Found page.

Invalid post IDs display:
“Post Not Found”



## Installation

Install dependencies:

bash id="6s9t1q" npm install 

Run the development server:

bash id="d4m8wx" npm run dev 
