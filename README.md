# Todo List

## Description

This is a simple React Native Todo List application. Users can add tasks, mark them as completed by pressing them, delete tasks, and view their tasks in a list.

The application uses the `useReducer` hook to manage the todo list state. Tasks are stored in memory while the application is running.

## Features

- Add new tasks
- Mark tasks as completed or uncompleted by pressing them
- Completed tasks are displayed with strikethrough text
- Delete tasks using the Delete button
- Manage task state using the `useReducer` hook
- Use a custom `useTodos` hook to handle task-related state and functions
- Display tasks in a list

## Technologies used

- React Native
- Expo
- TypeScript
- React Hooks (`useReducer`)
- Custom Hooks

## Running the application

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go to open the application on your phone.
