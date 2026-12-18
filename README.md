# React Fundamental

**React Fundamental** is a personal learning repository containing a collection of React.js exercises, experiments, and small projects built while learning the fundamentals of React.

This repository serves as a hands-on learning space to understand how React works, explore its core concepts, and practice building interactive user interfaces through practical examples.

Rather than being a single completed application, this repository contains several independent examples that demonstrate different React concepts, from basic component management to API integration and error handling.

## 📌 What You'll Find Here

This repository covers several fundamental React concepts:

| Topic | Description |
|---|---|
| Components & Props | Creating reusable components and passing data between components. |
| State Management | Managing component state using React's `useState` hook. |
| Event Handling | Handling user interactions such as clicks, hover events, and input changes. |
| Conditional Rendering | Displaying UI elements based on specific conditions. |
| List Rendering | Rendering and managing dynamic lists using JavaScript array methods. |
| React Hooks | Exploring `useState` and `useEffect` for managing state and side effects. |
| API Integration | Fetching external data using Axios and React hooks. |
| React Portal | Rendering components outside their parent DOM hierarchy. |
| Error Boundary | Handling rendering errors in React component trees. |

## ✨ Examples & Mini Projects

The repository includes several practical exercises and mini-projects:

### 1. To-Do List

**Files:** `ToDoList.jsx`, `ToDoList.css`

A simple task management application built with React.

Features:
- Add new tasks.
- Delete existing tasks.
- Move tasks up and down.
- Manage task data using React state.
- Handle user input and button interactions.

### 2. Car Object Management

**File:** `MyComponent.jsx`

A simple application demonstrating how to manage arrays of objects in React.

Features:
- Add car information (year, make, and model).
- Display a collection of car objects.
- Remove cars from the list.
- Manage form inputs using controlled components.
- Update application state dynamically.

### 3. Pokémon API Integration

**Files:** `fetch.jsx`, `Portalpokefetch.jsx`

An exercise focused on fetching external API data and displaying it in a React application.

Features:
- Fetch Pokémon data from an external API.
- Use Axios to make HTTP requests.
- Use `useEffect` to handle side effects.
- Display Pokémon sprites from API responses.
- Search Pokémon by name in the interactive example.
- Display Pokémon information through a React Portal.

**API Used:** [PokéAPI](https://pokeapi.co/)

### 4. React Portal & Modal

**Files:** `Modal.jsx`, `Portal.jsx`, `Pokemonportal.jsx`

Examples demonstrating how to use React Portal to render UI elements outside the main component hierarchy.

Concepts covered:
- `ReactDOM.createPortal()`
- Conditional rendering.
- Passing props and children.
- Controlling modal visibility.
- Handling modal close events.

### 5. Error Boundary

**Files:** `ErrorBoundary.jsx`, `TryCatch.jsx`, `Try.jsx`

An exercise demonstrating error handling in React applications.

Concepts covered:
- Creating a class-based Error Boundary.
- Using `getDerivedStateFromError()`.
- Catching rendering errors in child components.
- Displaying fallback UI when an error occurs.

### 6. State & Event Handling

**Files:** `ClickButton.jsx`, `ClickHover.jsx`

Small exercises to understand how React responds to user interactions.

Concepts covered:
- Updating state with `useState`.
- Handling `onClick` events.
- Handling `onMouseOver` events.
- Re-rendering components when state changes.

---

## 🛠️ Tech Stack

The following technologies and tools are used throughout this repository:

| Technology | Purpose |
|---|---|
| **React 19** | Building component-based user interfaces. |
| **JavaScript (ES6+)** | Core programming language. |
| **JSX** | Writing HTML-like syntax inside JavaScript. |
| **React DOM** | Rendering React components into the DOM. |
| **React Hooks** | Managing state and component side effects. |
| **Vite 6** | Development server and build tool. |
| **Axios** | Handling HTTP requests and API integration. |
| **CSS3** | Styling application interfaces. |
| **ESLint** | Maintaining code quality and detecting potential issues. |

## 📂 Repository Structure

```text
react-fundamental/
│
├── 01/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── react/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── ClickButton.jsx
├── ClickHover.jsx
├── ErrorBoundary.jsx
├── Modal.jsx
├── MyComponent.jsx
├── Pokemonportal.jsx
├── Portal.jsx
├── Portalpokefetch.jsx
├── ToDoList.jsx
├── ToDoList.css
├── Try.jsx
├── TryCatch.jsx
└── fetch.jsx
```

**Note:** The `01/` and `react/` directories contain separate React + Vite projects. The JSX files in the repository root are individual learning examples and experiments.

## 🚀 Getting Started

