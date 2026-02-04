Geo Data Dashboard

This project is a simple React-based dashboard that visualizes project data in both a table and a map. Each project contains geographic coordinates (latitude and longitude) along with basic metadata such as project name, status, and last updated date.

The main goal of this project is to demonstrate how large datasets can be displayed efficiently while keeping different parts of the UI synchronized.

What the Application Does

Loads project data from a local mock JSON file

Shows the data in a scrollable table

Displays the same data as markers on an interactive map

Clicking a row highlights its marker on the map

Clicking a marker highlights its row in the table

Tech Stack

React (Vite)

JavaScript

Leaflet & React-Leaflet for maps

react-window for virtualized lists

Why These Choices Were Made
React + Vite

Vite was chosen because it provides fast startup and build times, which makes development smoother. React with functional components and hooks keeps the code simple and modern.

Local State Management

Instead of Redux or other libraries, React’s useState and custom hooks are used. The application is small enough that global state is unnecessary, and local state keeps the logic easier to understand.

react-window

Rendering thousands of rows at once can cause performance issues. react-window renders only the visible rows on screen, allowing the table to handle large datasets smoothly.

Leaflet

Leaflet is lightweight, open-source, and easy to integrate with React. It provides all the required map features without unnecessary complexity.

Architecture Overview

Data is fetched inside a custom hook (useGeoData)

The Dashboard page holds the selected row state

DataTable and MapView receive data and selected ID as props

Both components notify Dashboard when a selection changes

This keeps data logic separate from UI logic.

Performance Considerations

Virtualized table using react-window

Minimal re-renders by lifting state only where necessary

Simple component structure

These steps ensure smooth scrolling even with large datasets.

How to Run Locally
npm install
npm run dev


Open browser at:

http://localhost:5173

Screenshots

screenshots/Screenshot_4-2-2026_202921_localhost.jpeg
