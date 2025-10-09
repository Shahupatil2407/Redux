# 🚀 Redux Toolkit Advanced - Complete Learning App

A comprehensive Redux Toolkit learning application with **advanced features** including RTK Query, Redux Persist, Reselect memoized selectors, custom middleware, undo/redo, and Material UI.

## ✨ Features

### 1. **Counter with Undo/Redo**

- Increment/Decrement with custom step size
- History tracking with undo/redo functionality
- Memoized selectors using Reselect
- localStorage persistence
- Status indicators (positive/negative/neutral)

### 2. **Advanced Todos**

- Full CRUD operations (Create, Read, Update, Delete)
- Search and filter (All/Active/Completed)
- Priority levels (Low/Medium/High) with color coding
- Real-time statistics dashboard
- Memoized filtered selectors
- Redux Persist integration (survives page refresh)

### 3. **RTK Query API Integration**

- Auto-caching and refetching
- Loading states handled automatically
- Fetch posts from JSONPlaceholder API
- Add and delete posts
- Optimistic UI updates
- Error handling

### 4. **Custom Middleware**

- Logger middleware (logs all actions)
- Performance monitoring (warns on slow actions)
- Counter persistence to localStorage

## 🏃 Quick Start

```bash
cd /Users/shivajipatil/Desktop/Myapp/Redux
npm install
npm run dev
```

Open http://localhost:5173 in your browser

## 📁 Project Structure

```
Redux/
├── src/
│   ├── main.jsx                    # App entry with Redux Provider & PersistGate
│   ├── store.js                    # Store config with middleware & persist
│   ├── App.jsx                     # Main UI with 3 tabs
│   ├── features/
│   │   ├── counter/
│   │   │   └── counterSlice.js     # Counter with undo/redo + selectors
│   │   ├── todos/
│   │   │   └── todosSlice.js       # Todos with filters + memoized selectors
│   │   └── api/
│   │       └── postsApi.js         # RTK Query API slice
│   └── middleware/
│       └── customMiddleware.js     # Custom listener middleware
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Learning Guide - 3 Tabs in the App

### Tab 1: Counter & Undo/Redo ⬆️⬇️

Learn state management, memoized selectors, and history tracking

**What to Try:**

1. Click +/- and watch undo/redo buttons enable
2. Change step size (makes each click add/subtract more)
3. Click Undo/Redo to travel through history
4. Reset to go back to zero
5. Refresh page - counter value persists!

**Concepts:**

- `createSlice` with multiple reducers
- Memoized selectors with `createSelector`
- History management pattern
- localStorage via middleware

### Tab 2: Advanced Todos ✅

Learn async operations, filtering, and complex state

**What to Try:**

1. Add todos and watch stats update
2. Search by text
3. Filter: All/Active/Completed
4. Change priority (Low/Medium/High)
5. Edit and delete todos
6. Clear completed
7. Refresh - todos are saved!

**Concepts:**

- `createAsyncThunk` for async
- Memoized selectors with filters
- Redux Persist
- Complex CRUD operations

### Tab 3: RTK Query API 🌐

Learn API integration with automatic caching

**What to Try:**

1. Watch posts load (from JSONPlaceholder API)
2. Add a post - appears instantly
3. Delete a post
4. Click Refresh - notice it's fast (caching!)
5. Open Network tab to see API calls

**Concepts:**

- `createApi` and endpoints
- Queries vs Mutations
- Cache invalidation
- Loading/error states

## 🔧 Advanced Features Explained

### 1. Memoized Selectors (Reselect)

```javascript
// Only recalculates when inputs change
export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter, selectSearchTerm],
  (todos, filter, searchTerm) => {
    // Expensive filtering only runs when needed
    return filteredTodos;
  }
);
```

### 2. Undo/Redo Pattern

```javascript
// Track history and future in state
increment: (state) => {
  state.history.push(state.value); // Save current
  state.value += state.step; // Update
  state.futureHistory = []; // Clear future
};

undo: (state) => {
  state.futureHistory.push(state.value); // Save current to future
  state.value = state.history.pop(); // Restore previous
};
```

### 3. Custom Middleware

```javascript
// Log every action
loggerMiddleware.startListening({
  predicate: () => true, // Listen to all
  effect: (action, api) => {
    console.log("🔥 Action:", action.type);
  },
});
```

### 4. Redux Persist

```javascript
// Save to localStorage automatically
const persistConfig = {
  key: "todos",
  storage,
  whitelist: ["items"], // Only save items
};
```

### 5. RTK Query Magic

```javascript
// Automatic caching and refetching
endpoints: (builder) => ({
  getPosts: builder.query({
    query: () => "/posts",
    providesTags: ["Posts"], // Tag this data
  }),
  deletePost: builder.mutation({
    invalidatesTags: ["Posts"], // Auto-refetch posts
  }),
});
```

## 🎓 Exercises (Try These!)

### Beginner

1. ✅ Add "multiply by 2" button to counter
2. ✅ Add "high priority only" filter to todos
3. ✅ Change default step to 5
4. ✅ Add "Mark All Complete" button

### Intermediate

5. ⭐ Add sorting (by name, priority, date)
6. ⭐ Create a "Notes" slice with CRUD
7. ⭐ Add animations when items change
8. ⭐ Implement bulk delete

### Advanced

9. 🚀 Add TypeScript
10. 🚀 Create analytics middleware
11. 🚀 Add time-travel UI
12. 🚀 Unit tests with Vitest

## 🐛 Debugging Tips

**1. Open Browser Console**

- See middleware logs: `🔥 Action dispatched`
- Performance warnings: `⚠️ Slow action`
- State snapshots: `🏪 Current state`

**2. Install Redux DevTools Extension**

- Time-travel debugging
- See all actions
- Inspect state at any point

**3. Network Tab**

- Watch API calls (RTK Query)
- See caching work
- Debug failed requests

## 📦 Tech Stack

- **React 18** - UI
- **Redux Toolkit** - State management
- **RTK Query** - API & caching
- **Reselect** - Memoized selectors
- **Redux Persist** - LocalStorage
- **Material-UI** - Components
- **Vite** - Build tool

## 💡 Pro Tips

1. **Always use selectors** - Never `state.counter.value` in components
2. **Memoize expensive ops** - Filtering, sorting = `createSelector`
3. **Use RTK Query** - Don't write fetch yourself
4. **One slice per feature** - Keep it focused
5. **Open DevTools** - Best way to learn!

## 🚀 What You'll Master

After using this app, you'll understand:

✅ How to structure Redux Toolkit apps  
✅ Async operations with thunks  
✅ API integration with RTK Query  
✅ Performance optimization with selectors  
✅ State persistence  
✅ Custom middleware  
✅ Undo/redo patterns  
✅ Material-UI with Redux

## 📚 Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [RTK Query Tutorial](https://redux-toolkit.js.org/tutorials/rtk-query)
- [Reselect Guide](https://github.com/reduxjs/reselect)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)

---

**Start Learning Now!** Run `npm run dev` and explore the 3 tabs 🎉
