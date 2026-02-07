/**
 * Main App component - The root component of our React application.
 * 
 * This component manages the state of all tasks and handles CRUD operations.
 * It serves as the "brain" of our application, coordinating between:
 * - Displaying the task list
 * - Creating new tasks
 * - Updating existing tasks
 * - Deleting tasks
 * 
 * React Hooks used:
 * - useState: Manages component state (tasks, loading, error states)
 * - useEffect: Runs code when the component mounts (fetches tasks on load)
 */
import React, { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { getTasks, createTask, updateTask, deleteTask } from './api'

function App() {
  /**
   * State management using React hooks.
   * 
   * useState returns an array with two elements:
   * 1. The current state value (tasks, loading, error)
   * 2. A function to update that state (setTasks, setLoading, setError)
   */
  
  // tasks: Array of task objects from the database
  // Initially an empty array, will be populated when we fetch tasks from the API
  const [tasks, setTasks] = useState([])
  
  // loading: Boolean to track if we're currently fetching data from the API
  // Used to show a loading message while waiting for API response
  const [loading, setLoading] = useState(true)
  
  // error: String to store any error messages from API calls
  // null when there's no error, contains error message if something goes wrong
  const [error, setError] = useState(null)

  /**
   * useEffect Hook - Runs code when component mounts or when dependencies change.
   * 
   * useEffect is a React hook that lets you perform "side effects" in function components.
   * Side effects are things like: fetching data, updating the DOM, setting up subscriptions.
   * 
   * The empty dependency array [] means this effect runs only once when the component mounts.
   * This is perfect for fetching initial data when the app loads.
   */
  useEffect(() => {
    // fetchTasks is an async function, but useEffect can't be async directly
    // So we define fetchTasks inside useEffect and call it
    const fetchTasks = async () => {
      try {
        setLoading(true) // Show loading state
        setError(null) // Clear any previous errors
        
        // Fetch all tasks from the Django API
        // getTasks() returns a Promise, so we use await to wait for it
        const data = await getTasks()
        
        // Update the tasks state with the fetched data
        // This will cause React to re-render the component with the new tasks
        setTasks(data)
      } catch (err) {
        // If there's an error (network issue, API down, etc.), store the error message
        setError('Failed to load tasks. Make sure the Django backend is running on http://localhost:8000')
        console.error(err)
      } finally {
        // Always set loading to false when done (whether success or error)
        setLoading(false)
      }
    }

    // Call fetchTasks when the component mounts
    fetchTasks()
  }, []) // Empty dependency array = run only once on mount

  /**
   * Handle creating a new task.
   * 
   * This function is passed down to the TaskForm component.
   * When the form is submitted, this function is called with the new task data.
   * 
   * @param {Object} taskData - The new task data (title, description, completed)
   */
  const handleCreateTask = async (taskData) => {
    try {
      setError(null) // Clear any previous errors
      
      // Create the task via the API
      // createTask() sends a POST request to the Django backend
      const newTask = await createTask(taskData)
      
      // Add the new task to the tasks array
      // Using the spread operator (...) to create a new array with the new task added
      // This is important in React - we shouldn't mutate state directly
      setTasks([newTask, ...tasks])
    } catch (err) {
      // If creation fails, show an error message
      setError('Failed to create task. Please try again.')
      console.error(err)
    }
  }

  /**
   * Handle updating an existing task.
   * 
   * This function is passed down to the TaskList component.
   * When a task is updated (e.g., marked as completed), this function is called.
   * 
   * @param {number} id - The ID of the task to update
   * @param {Object} taskData - The updated task data
   */
  const handleUpdateTask = async (id, taskData) => {
    try {
      setError(null)
      
      // Update the task via the API
      // updateTask() sends a PATCH request to update the task
      const updatedTask = await updateTask(id, taskData)
      
      // Update the tasks array with the updated task
      // map() creates a new array where we replace the updated task
      setTasks(tasks.map(task => 
        task.id === id ? updatedTask : task
      ))
    } catch (err) {
      setError('Failed to update task. Please try again.')
      console.error(err)
    }
  }

  /**
   * Handle deleting a task.
   * 
   * This function is passed down to the TaskList component.
   * When a task is deleted, this function is called.
   * 
   * @param {number} id - The ID of the task to delete
   */
  const handleDeleteTask = async (id) => {
    try {
      setError(null)
      
      // Delete the task via the API
      // deleteTask() sends a DELETE request to remove the task
      await deleteTask(id)
      
      // Remove the task from the tasks array
      // filter() creates a new array without the deleted task
      setTasks(tasks.filter(task => task.id !== id))
    } catch (err) {
      setError('Failed to delete task. Please try again.')
      console.error(err)
    }
  }

  /**
   * Toggle the completed status of a task.
   * 
   * This is a convenience function that makes it easier to toggle completion.
   * It's passed down to TaskList to handle checkbox clicks.
   * 
   * @param {number} id - The ID of the task to toggle
   * @param {boolean} currentStatus - The current completed status
   */
  const handleToggleComplete = async (id, currentStatus) => {
    // Call handleUpdateTask with the opposite completed status
    await handleUpdateTask(id, { completed: !currentStatus })
  }

  // Render the component
  return (
    <div className="app-container">
      {/* Main heading */}
      <h1>Task Manager</h1>

      {/* Display error message if there's an error */}
      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {/* Task form for creating new tasks */}
      <TaskForm onSubmit={handleCreateTask} />

      {/* Loading state - show while fetching tasks */}
      {loading ? (
        <div className="loading">
          Loading tasks...
        </div>
      ) : (
        /* Task list - show all tasks */
        <TaskList
          tasks={tasks}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      )}
    </div>
  )
}

export default App


