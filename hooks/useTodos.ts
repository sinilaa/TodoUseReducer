import { useReducer } from 'react'
import type { Task } from '../types/todo'

type TodoAction =
  | { type: 'ADD_TODO'; payload: Task }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number }

const initialState: Task[] = []

// Choose how to change the task list based on the action
function todosReducer(state: Task[], action: TodoAction): Task[] {
  switch (action.type) {
    // Add the new task to the end of the list
    case 'ADD_TODO':
      return [...state, action.payload]

    // Find the task and switch whether it is completed
    case 'TOGGLE_TODO':
      return state.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      )
    
    // Keep every task except the one with the matching ID
    case 'DELETE_TODO':
      return state.filter(task => task.id !== action.payload)

    default:
      return state
  }
}

export default function useTodos() {
  const [tasks, dispatch] = useReducer(
    todosReducer,
    initialState
  )

  // Create a new task and add it to the list
  const addTodo = (text: string) => {
    const task: Task = {
      id: Date.now(),
      text: text,
      completed: false
    }

    dispatch({
      type: 'ADD_TODO',
      payload: task
    })
  }

  // Mark the matching task as completed or not completed
  const toggleTodo = (id: number) => {
    dispatch({
      type: 'TOGGLE_TODO',
      payload: id
    })
  }

  // Delete the task with the matching ID
  const deleteTodo = (id: number) => {
    dispatch({
      type: 'DELETE_TODO',
      payload: id
    })
  }

  return {
    tasks,
    addTodo,
    toggleTodo,
    deleteTodo
  }
}
