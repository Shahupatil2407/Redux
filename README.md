# Redux Toolkit Sample — Material UI Interactive

A complete React + Redux Toolkit sample app with Material UI components to learn core concepts: store, slices, async thunks, selectors, and React-Redux hooks.

## Features

- **Counter**: Simple increment/decrement with Redux Toolkit
- **Todos**: Async data fetching with thunks, add/edit/toggle todos
- **Material UI**: Modern interactive UI with dialogs, snackbars, icons
- **Redux DevTools**: Works out-of-the-box with Redux Toolkit

## Quick Start

1. **Install dependencies**

```bash
cd /Users/shivajipatil/Desktop/Myapp/Redux
npm install
```

2. **Run the dev server**

```bash
npm run dev
```

Open the URL shown in terminal (usually http://localhost:5173)

## What You'll Find

- `vite.config.js` - Vite configuration with React plugin
- `src/store.js` - Redux store configured with `configureStore`
- `src/features/counter/counterSlice.js` - demonstrates `createSlice`, reducers, actions, and selectors
- `src/features/todos/todosSlice.js` - demonstrates `createAsyncThunk` and async lifecycle with `extraReducers`
- `src/App.jsx` - Material UI React components using `useSelector` and `useDispatch`

## Learning Path

### 1. Redux Toolkit Basics (counterSlice.js)

- See how `createSlice` auto-generates action creators
- Try adding a `reset` reducer that sets value to 0
- Observe how state updates are "mutable" thanks to Immer

### 2. Async Operations (todosSlice.js)

- Study `createAsyncThunk` for async actions
- Replace the simulated fetch with a real API call:
  ```js
  export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );
    return response.json();
  });
  ```
- Add error handling in the UI when `status === 'failed'`

### 3. Material UI Components (App.jsx)

- Explore MUI components: Dialog, Snackbar, List, AppBar
- Try adding a delete button with DeleteIcon
- Add a filter to show completed/pending todos

### 4. Advanced Topics

- Install Redux DevTools browser extension to time-travel debug
- Add memoized selectors with `createSelector` from Reselect
- Persist state to localStorage with redux-persist
- Add TypeScript types for better IDE support

## Project Structure

```
Redux/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx          # App entry point
│   ├── store.js          # Redux store
│   ├── App.jsx           # Main UI component
│   ├── styles.css        # Basic styles
│   └── features/
│       ├── counter/
│       │   └── counterSlice.js
│       └── todos/
│           └── todosSlice.js
```

## Exercises

1. **Add a reset button** to the counter that dispatches a new `reset` action
2. **Implement delete todo** - add a reducer and wire up the UI
3. **Add filters** - show only completed or only pending todos
4. **Persist counter** - save counter value to localStorage on change
5. **Real API** - fetch todos from JSONPlaceholder API

## Common Issues

- **Port in use**: Run `PORT=5174 npm run dev`
- **Dependencies not installed**: Run `npm install`
- **Blank screen**: Check browser console for errors

## Next Steps

- Add routing with React Router
- Implement user authentication flow
- Add unit tests with Vitest and React Testing Library
- Deploy to Vercel or Netlify
