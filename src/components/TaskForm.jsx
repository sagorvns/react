/**
 * TaskForm Component - Form for creating new tasks.
 * 
 * This component provides a form where users can enter task details:
 * - Title (required)
 * - Description (optional)
 * 
 * When the form is submitted, it calls the onSubmit prop function
 * with the task data, which then creates the task via the API.
 * 
 * React Hooks used:
 * - useState: Manages form input values (title, description)
 */
import React, { useState } from 'react'

/**
 * TaskForm component that accepts an onSubmit prop function.
 * 
 * @param {Function} onSubmit - Function to call when form is submitted
 */
function TaskForm({ onSubmit }) {
  /**
   * State for form inputs.
   * 
   * We use separate state variables for each input field.
   * When the user types, these values update, and React re-renders the form.
   */
  const [title, setTitle] = useState('') // Task title - required field
  const [description, setDescription] = useState('') // Task description - optional field

  /**
   * Handle form submission.
   * 
   * This function is called when the user clicks the "Add Task" button
   * or presses Enter in the form. It prevents the default form submission
   * behavior (which would reload the page) and instead calls our onSubmit
   * function with the task data.
   * 
   * @param {Event} e - The form submission event
   */
  const handleSubmit = (e) => {
    // Prevent the default form submission behavior (page reload)
    e.preventDefault()

    // Validate that title is not empty
    // Trim removes whitespace from the beginning and end
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      // If title is empty, show an alert and don't submit
      alert('Please enter a task title.')
      return
    }

    // Call the onSubmit function passed from the parent (App component)
    // This will create the task via the API
    onSubmit({
      title: trimmedTitle,
      description: description.trim(), // Trim description as well
      completed: false, // New tasks always start as incomplete
    })

    // Reset the form fields after submission
    // This clears the input fields so the user can add another task
    setTitle('')
    setDescription('')
  }

  // Render the form
  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add New Task</h2>

      {/* Title input field */}
      <div className="form-group">
        <label htmlFor="title">
          Title <span style={{ color: 'red' }}>*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          required
        />
        {/* 
          Controlled Component Explanation:
          - value={title} makes this a "controlled component"
          - The input's value is controlled by React state
          - When the user types, onChange fires, updating the state
          - React then re-renders with the new value
        */}
      </div>

      {/* Description textarea field */}
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description (optional)..."
          rows="4"
        />
        {/* 
          Similar to the title input, this is also a controlled component.
          textarea allows multi-line text input for longer descriptions.
        */}
      </div>

      {/* Submit button */}
      <button type="submit" className="btn-primary">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm


