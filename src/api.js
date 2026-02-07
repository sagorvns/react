/**
 * API service for communicating with the Django backend.
 * 
 * This file contains functions that make HTTP requests to the Django API.
 * Axios is used to handle HTTP requests (GET, POST, PUT, DELETE).
 * 
 * Why use a separate API file?
 * - Keeps all API calls organized in one place
 * - Makes it easy to update the API URL if it changes
 * - Separates data fetching logic from component logic
 */
import axios from 'axios'

// Base URL for the Django API
// This is where your Django backend is running
// Change this if your backend runs on a different port
const API_URL = 'http://localhost:8000/api/tasks/'

// Create an axios instance with default configuration
// This sets up default headers and base URL for all API requests
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json', // Tell the server we're sending JSON data
  },
})

/**
 * Get all tasks from the API.
 * 
 * This function makes a GET request to retrieve all tasks from the database.
 * 
 * @returns {Promise} Promise that resolves to an array of tasks
 */
export const getTasks = async () => {
  try {
    // Make GET request to fetch all tasks
    // The response.data contains a paginated object with 'results' array
    // Django REST Framework returns paginated data with structure:
    // { count, next, previous, results: [...] }
    const response = await api.get('/')
    // Return the results array from the paginated response
    return response.data.results || response.data
  } catch (error) {
    // If there's an error, log it and throw it so components can handle it
    console.error('Error fetching tasks:', error)
    throw error
  }
}

/**
 * Get a single task by ID from the API.
 * 
 * This function makes a GET request to retrieve a specific task.
 * 
 * @param {number} id - The ID of the task to retrieve
 * @returns {Promise} Promise that resolves to a task object
 */
export const getTask = async (id) => {
  try {
    // Make GET request to fetch a specific task by ID
    const response = await api.get(`/${id}/`)
    return response.data
  } catch (error) {
    console.error('Error fetching task:', error)
    throw error
  }
}

/**
 * Create a new task via the API.
 * 
 * This function makes a POST request to create a new task in the database.
 * 
 * @param {Object} taskData - The task data (title, description, completed)
 * @returns {Promise} Promise that resolves to the created task
 */
export const createTask = async (taskData) => {
  try {
    // Make POST request to create a new task
    // taskData is automatically converted to JSON by axios
    const response = await api.post('/', taskData)
    return response.data
  } catch (error) {
    console.error('Error creating task:', error)
    throw error
  }
}

/**
 * Update an existing task via the API.
 * 
 * This function makes a PUT request to update all fields of a task,
 * or PATCH to update only provided fields.
 * 
 * @param {number} id - The ID of the task to update
 * @param {Object} taskData - The updated task data
 * @returns {Promise} Promise that resolves to the updated task
 */
export const updateTask = async (id, taskData) => {
  try {
    // Make PATCH request to update a task
    // PATCH only updates the fields you provide (partial update)
    // Use PUT if you want to update all fields at once
    const response = await api.patch(`/${id}/`, taskData)
    return response.data
  } catch (error) {
    console.error('Error updating task:', error)
    throw error
  }
}

/**
 * Delete a task via the API.
 * 
 * This function makes a DELETE request to remove a task from the database.
 * 
 * @param {number} id - The ID of the task to delete
 * @returns {Promise} Promise that resolves when the task is deleted
 */
export const deleteTask = async (id) => {
  try {
    // Make DELETE request to remove a task
    // No response data is returned, just a success status
    await api.delete(`/${id}/`)
  } catch (error) {
    console.error('Error deleting task:', error)
    throw error
  }
}


