# Redux Toolkit Quick Reference

## 🎯 What Was Added (Advanced Features)

### 1. Counter Enhancements

- ✅ Undo/Redo functionality
- ✅ Custom step size
- ✅ Reset button
- ✅ History tracking
- ✅ Memoized selectors (Reselect)
- ✅ localStorage persistence via middleware

### 2. Todos Enhancements

- ✅ Search functionality
- ✅ Filter (All/Active/Completed)
- ✅ Priority levels (Low/Medium/High)
- ✅ Statistics dashboard
- ✅ Delete todos
- ✅ Clear completed
- ✅ Memoized filtered selectors
- ✅ Redux Persist (survives refresh)

### 3. RTK Query (NEW!)

- ✅ Posts API integration
- ✅ Automatic caching
- ✅ Add/Delete posts
- ✅ Loading states
- ✅ Error handling
- ✅ Cache invalidation

### 4. Middleware (NEW!)

- ✅ Logger middleware
- ✅ Performance monitoring
- ✅ Counter persistence

## 📦 New Dependencies

```json
{
  "redux-persist": "^6.0.0", // State persistence
  "reselect": "^5.1.0" // Memoized selectors
}
```

## 📁 New Files Created

```
src/
├── features/
│   └── api/
│       └── postsApi.js          # RTK Query API
└── middleware/
    └── customMiddleware.js      # Custom middleware
```

## 🔑 Key Code Patterns

### Creating Memoized Selectors

```javascript
import { createSelector } from 'reselect'

export const selectFilteredTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => {
    // Expensive computation here
    return todos.filter(...)
  }
)
```

### RTK Query Setup

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.example.com" }),
  endpoints: (builder) => ({
    getItems: builder.query({
      query: () => "/items",
    }),
  }),
});
```

### Custom Middleware

```javascript
import { createListenerMiddleware } from "@reduxjs/toolkit";

const middleware = createListenerMiddleware();

middleware.startListening({
  predicate: (action) => action.type.startsWith("counter/"),
  effect: (action, listenerApi) => {
    // Your logic here
  },
});
```

### Undo/Redo Pattern

```javascript
const initialState = {
  value: 0,
  history: [],
  futureHistory: []
}

// In reducers:
increment: (state) => {
  state.history.push(state.value)
  state.value += 1
  state.futureHistory = []
},
undo: (state) => {
  if (state.history.length > 0) {
    state.futureHistory.push(state.value)
    state.value = state.history.pop()
  }
}
```

## 🎨 Material-UI Components Used

- `Tabs` / `Tab` - Navigation
- `Card` / `CardContent` - Layout
- `TextField` - Input
- `Select` / `MenuItem` - Dropdowns
- `Dialog` - Modals
- `Snackbar` - Notifications
- `Chip` - Tags/Labels
- `IconButton` - Actions
- `ToggleButtonGroup` - Filters
- `LinearProgress` - Loading
- `Alert` - Messages

## 🎭 Console Logs to Watch

Open browser console to see:

```
🔥 Action dispatched: counter/increment
📦 Payload: undefined
🏪 Current state: { counter: {...}, todos: {...} }
💾 Counter persisted to localStorage
⚠️ Slow action: todos/fetchTodos took 5.23ms
```

## 🧪 Testing Ideas

1. **Counter Undo/Redo**

   - Increment 5 times
   - Undo 3 times
   - Redo 2 times
   - Reset

2. **Todos Filtering**

   - Add 5 todos
   - Mark 2 complete
   - Filter by Active
   - Search by text
   - Clear completed

3. **RTK Query Caching**

   - Load posts (API call)
   - Navigate away and back (cached)
   - Add post (invalidates cache)
   - Watch network tab

4. **Persistence**
   - Add todos
   - Increment counter
   - Refresh page
   - Everything restored!

## 🚀 Next Features to Add

### Easy

- [ ] Counter: Add "double" button
- [ ] Todos: Add due dates
- [ ] UI: Dark mode toggle

### Medium

- [ ] Todos: Drag and drop reordering
- [ ] Counter: Animation on value change
- [ ] API: Add update post mutation

### Hard

- [ ] Authentication flow
- [ ] Real-time updates (WebSocket)
- [ ] Offline mode with sync
- [ ] TypeScript conversion

## 📊 Performance Tips

1. **Use Selectors Everywhere**

   ```javascript
   // ❌ Bad
   const todos = useSelector((state) => state.todos.items);

   // ✅ Good
   const todos = useSelector(selectTodos);
   ```

2. **Memoize Expensive Ops**

   ```javascript
   // ❌ Bad (recalculates every render)
   const filtered = todos.filter(...)

   // ✅ Good (memoized)
   const filtered = useSelector(selectFilteredTodos)
   ```

3. **RTK Query Auto-Batching**
   - Multiple components can use same query
   - Only 1 API call made
   - All components get cached data

## 🔍 Debugging Checklist

- [ ] Redux DevTools installed?
- [ ] Console open to see logs?
- [ ] Network tab open for API calls?
- [ ] React DevTools for component inspection?

## 📖 Files to Study (In Order)

1. `src/features/counter/counterSlice.js` - Basic slice
2. `src/features/todos/todosSlice.js` - Async + selectors
3. `src/middleware/customMiddleware.js` - Middleware
4. `src/features/api/postsApi.js` - RTK Query
5. `src/store.js` - Store configuration
6. `src/App.jsx` - Using it all together

## 🎓 Learning Path

**Day 1:** Counter tab - Understand slices and selectors  
**Day 2:** Todos tab - Learn async and persistence  
**Day 3:** API tab - Master RTK Query  
**Day 4:** Read middleware code  
**Day 5:** Build your own feature!

## 💬 Common Questions

**Q: Why use selectors?**  
A: Encapsulation, memoization, reusability

**Q: When to use RTK Query vs createAsyncThunk?**  
A: RTK Query for APIs, thunks for one-off async operations

**Q: What's the benefit of Redux Persist?**  
A: User data survives page refresh, better UX

**Q: Why Reselect?**  
A: Performance - prevents unnecessary recalculations

---

**Happy Coding!** 🎉 Check the main README for more details.
