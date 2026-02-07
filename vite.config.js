import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration file
// This file configures the Vite build tool for our React application
// https://vitejs.dev/config/

// defineConfig provides type checking and autocomplete for the configuration
export default defineConfig({
  // plugins: List of Vite plugins to use
  // @vitejs/plugin-react enables React Fast Refresh (instant updates during development)
  plugins: [react()],
  
  // server: Development server options
  server: {
    // port: The port number for the development server
    // 5173 is Vite's default port
    port: 5173,
    
    // open: Automatically open the browser when the server starts
    // Set to false if you don't want this behavior
    open: false,
  },
})


