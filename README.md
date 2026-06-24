# React To-Do List Application

## Overview

This project is a responsive To-Do List application built using React and TypeScript. It demonstrates React state management using `useState`, component lifecycle behavior using `useEffect`, task filtering, local storage persistence, and responsive UI design.

The application allows users to add, edit, delete, complete, and filter tasks while maintaining data across browser refreshes using `localStorage`.

---

## Assignment: Component Lifecycle and State Management

### Objective

Build a To-Do List application with:

* Add Task
* Edit Task
* Delete Task
* Mark Complete / Undo
* Filter Tasks (All, Active, Completed)
* State Management using `useState`
* Lifecycle Management using `useEffect`
* Data Persistence using `localStorage`
* No Tasks UI when task list is empty
* Responsive and Clean User Interface

---

## Features

### Task Management

* Add new tasks
* Edit existing tasks
* Delete tasks
* Mark tasks as completed
* Undo completed tasks

### Task Filtering

* View All Tasks
* View Active Tasks
* View Completed Tasks

### Data Persistence

* Tasks are automatically saved in browser localStorage
* Tasks remain available even after page refresh or browser restart

### User Experience

* Empty state messages when no tasks are available
* Clean and intuitive interface
* Responsive design for desktop, tablet, and mobile devices

---

## Technologies Used

* React
* TypeScript
* Vite
* CSS3
* Local Storage API

---

## React Concepts Demonstrated

### useState

Used for:

* Managing task list
* Managing input values
* Managing edit mode
* Managing filter selection

Example:

```tsx
const [todos, setTodos] = useState([]);
const [filter, setFilter] = useState('All');
```

### useEffect

Used for:

* Saving tasks to localStorage whenever task data changes

Example:

```tsx
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
```

---

## Project Structure

```text
src/
│
├── components/
│   ├── TodoForm.tsx
│   ├── TodoItem.tsx
│   ├── TodoList.tsx
│   └── FilterBar.tsx
│
├── App.tsx
├── index.css
└── main.tsx
```

---

## Application Workflow

1. User enters a task and clicks Add.
2. Task is stored in React state.
3. Task automatically saves to localStorage.
4. User can:

   * Edit task
   * Delete task
   * Mark complete
   * Undo completion
5. User can filter tasks:

   * All
   * Active
   * Completed
6. If no tasks exist, an empty-state message is displayed.

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Navigate to Project Folder

```bash
cd todo-list
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Open Browser

```text
http://localhost:5173
```

---

## Sample Tasks

* Learn React useEffect
* Complete To-Do Assignment
* Update GitHub Repository
* Prepare for Placement Interview

---

## Screenshots

Add screenshots of:

1. Empty Task List
2. Added Tasks
3. Completed Tasks
4. Filter Functionality
5. Responsive Mobile View

---

## Demo Features

The demo demonstrates:

* Adding tasks
* Editing tasks
* Deleting tasks
* Completing tasks
* Undoing completed tasks
* Filtering tasks
* Data persistence after refresh

---

## Future Enhancements

* Task priorities
* Due dates
* Dark mode
* Search functionality
* Drag-and-drop task ordering

---

## Conclusion

This project successfully demonstrates React Component Lifecycle and State Management concepts through a practical To-Do List application. It uses `useState` for managing application state and `useEffect` for persisting data in localStorage while providing a responsive and user-friendly experience.

---

