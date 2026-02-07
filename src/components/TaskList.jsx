/**
 * TaskList Component - Displays a list of all tasks.
 * 
 * This component receives the tasks array as a prop and displays each task
 * using the TaskItem component. It also passes down handler functions for
 * updating and deleting tasks.
 * 
 * If there are no tasks, it shows a friendly empty state message.
 */
import React from 'react'
import TaskItem from './TaskItem'

/**
 * TaskList component that displays all tasks.
 * 
 * @param {Array} tasks - Array of task objects to display
 * @param {Function} onUpdate - Function to call when updating a task
 * @param {Function} onDelete - Function to call when deleting a task
 * @param {Function} onToggleComplete - Function to call when toggling task completion
 */
function TaskList({ tasks, onUpdate, onDelete, onToggleComplete }) {
  // If there are no tasks, show an empty state message
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h2>No tasks yet!</h2>
        <p>Create your first task using the form above.</p>
      </div>
    )
  }

  // Render the list of tasks
  return (
    <div className="task-list">
      <h2>Your Tasks ({tasks.length})</h2>
      {/* 
        Map over the tasks array and render a TaskItem for each task.
        
        map() transforms an array into another array of React elements.
        Each task object becomes a TaskItem component.
        
        The key prop is important - React uses it to efficiently update the list
        when tasks are added, removed, or reordered.
      */}
      {tasks.map((task) => (
        <TaskItem
          key={task.id} // Unique identifier for React's reconciliation algorithm
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  )
}

export default TaskList


