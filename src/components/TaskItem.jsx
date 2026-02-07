/**
 * TaskItem Component - Displays a single task with actions.
 * 
 * This component shows one task's details:
 * - Title and description
 * - Completed status
 * - Creation and update timestamps
 * - Action buttons (Edit, Delete, Toggle Complete)
 * 
 * It handles editing tasks in-place using local state to manage edit mode.
 * 
 * React Hooks used:
 * - useState: Manages edit mode and form input values
 */
import React, { useState } from 'react'

/**
 * TaskItem component that displays a single task and its actions.
 * 
 * @param {Object} task - The task object to display
 * @param {Function} onUpdate - Function to call when updating a task
 * @param {Function} onDelete - Function to call when deleting a task
 * @param {Function} onToggleComplete - Function to call when toggling completion
 */
function TaskItem({ task, onUpdate, onDelete, onToggleComplete }) {
  /**
   * State for edit mode.
   * 
   * isEditing: Boolean that determines if the task is currently being edited
   * When true, shows input fields instead of plain text
   */
  const [isEditing, setIsEditing] = useState(false)

  /**
   * State for edit form inputs.
   * 
   * These hold the values while the user is editing the task.
   * Initially set to the task's current values.
   */
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || '')

  /**
   * Handle saving edited task.
   * 
   * This function is called when the user clicks "Save" after editing.
   * It validates the input, calls onUpdate to save changes via the API,
   * and exits edit mode.
   */
  const handleSave = () => {
    // Validate that title is not empty
    const trimmedTitle = editTitle.trim()
    if (!trimmedTitle) {
      alert('Task title cannot be empty.')
      return
    }

    // Call onUpdate with the edited values
    onUpdate(task.id, {
      title: trimmedTitle,
      description: editDescription.trim(),
    })

    // Exit edit mode
    setIsEditing(false)
  }

  /**
   * Handle canceling edit.
   * 
   * This function is called when the user clicks "Cancel" while editing.
   * It resets the form values to the original task values and exits edit mode.
   */
  const handleCancel = () => {
    // Reset form values to original task values
    setEditTitle(task.title)
    setEditDescription(task.description || '')
    
    // Exit edit mode without saving
    setIsEditing(false)
  }

  /**
   * Format a date string for display.
   * 
   * Takes a date string from the API and formats it nicely for display.
   * 
   * @param {string} dateString - ISO date string from the API
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Render the task item
  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      {/* Task Header - Title and Status Badge */}
      <div className="task-header">
        {isEditing ? (
          /* Edit Mode - Show input fields */
          <>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="form-group"
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              placeholder="Task title..."
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="form-group"
              style={{ width: '100%', padding: '8px', marginBottom: '10px', minHeight: '80px' }}
              placeholder="Task description..."
            />
          </>
        ) : (
          /* View Mode - Show task details */
          <>
            <h3 className="task-title">{task.title}</h3>
            <span className={`task-status ${task.completed ? 'status-completed' : 'status-pending'}`}>
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </>
        )}
      </div>

      {/* Task Description - Only show if not in edit mode */}
      {!isEditing && task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {/* Task Metadata - Creation and update timestamps */}
      {!isEditing && (
        <div className="task-meta">
          Created: {formatDate(task.created_at)}
          {task.updated_at !== task.created_at && (
            <> | Updated: {formatDate(task.updated_at)}</>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="task-actions">
        {isEditing ? (
          /* Edit Mode Actions */
          <>
            <button
              type="button"
              className="btn-success"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </>
        ) : (
          /* View Mode Actions */
          <>
            {/* Toggle Complete Button */}
            <button
              type="button"
              className={task.completed ? 'btn-secondary' : 'btn-success'}
              onClick={() => onToggleComplete(task.id, task.completed)}
            >
              {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
            </button>

            {/* Edit Button */}
            <button
              type="button"
              className="btn-primary"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            {/* Delete Button */}
            <button
              type="button"
              className="btn-danger"
              onClick={() => {
                // Confirm deletion before proceeding
                if (window.confirm('Are you sure you want to delete this task?')) {
                  onDelete(task.id)
                }
              }}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TaskItem


