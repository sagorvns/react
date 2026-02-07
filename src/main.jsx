/**
 * Main entry point for the React application.
 * 
 * This file is the first JavaScript file that runs when your app loads.
 * It's responsible for:
 * 1. Importing React and ReactDOM
 * 2. Rendering the root App component into the HTML page
 * 
 * React 18 uses createRoot instead of the older ReactDOM.render()
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Get the root HTML element where we'll mount our React app
// This is the <div id="root"></div> from index.html
const rootElement = document.getElementById('root')

// Create a React root (React 18's new way of rendering)
// This allows React to manage the entire component tree
const root = ReactDOM.createRoot(rootElement)

// Render the App component into the root element
// This is where your entire React application starts!
root.render(
  // StrictMode is a tool for highlighting potential problems in development
  // It doesn't render anything visible, but helps catch issues
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)


