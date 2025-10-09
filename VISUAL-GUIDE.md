# 🎨 Visual Guide - What You'll See

## Tab 1: Counter & Undo/Redo ⬆️⬇️

```
┌─────────────────────────────────────────┐
│  Counter with Undo/Redo                 │
├─────────────────────────────────────────┤
│                                         │
│   [-]    42    [+]    [+5]   [+10]     │
│                                         │
│   Step Size: [2] ▼      Step: 2        │
│                                         │
│  ───────────────────────────────────────│
│                                         │
│   [↶ Undo]  [↷ Redo]  [⟳ Reset]       │
│                                         │
│  💡 Try incrementing, then use Undo!    │
│     Counter persists in localStorage    │
└─────────────────────────────────────────┘
```

**Features:**

- Large number display with color (green=positive, red=negative)
- Multiple increment options
- Adjustable step size
- Undo/Redo buttons (enabled when history exists)
- Info alert with tips

---

## Tab 2: Advanced Todos ✅

```
┌─────────────────────────────────────────────────┐
│  Advanced Todos with Filters & Search          │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────┐  ┌─────────┐  ┌────────┐  ┌────────┐ │
│  │  5  │  │    3    │  │   2    │  │   1    │ │
│  │Total│  │Completed│  │ Active │  │  High  │ │
│  └─────┘  └─────────┘  └────────┘  └────────┘ │
│                                                 │
│  [New todo.....................] [Add]          │
│                                                 │
│  [🔍 Search...]  [All][Active][Completed]       │
│                                       [Clear]   │
│                                                 │
│  ├─ Learn Redux Toolkit     ● High   [✏][🗑]  │
│  ├─ Build sample app        ● Medium [✏][🗑]  │
│  └─ Master RTK Query        ● High   [✏][🗑]  │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Features:**

- Statistics cards (total, completed, active, high priority)
- Search by text
- Filter buttons (All/Active/Completed)
- Priority dropdown for each todo (color-coded)
- Edit and delete icons
- Click todo to toggle complete
- Clear completed button

---

## Tab 3: RTK Query API 🌐

```
┌─────────────────────────────────────────┐
│  RTK Query - API Integration            │
├─────────────────────────────────────────┤
│                                         │
│  🚀 RTK Query handles caching,          │
│     loading, and refetching auto!       │
│                                         │
│  Add New Post                           │
│  Title:  [........................]     │
│  Body:   [........................]     │
│           [........................]     │
│                                         │
│  [Add Post]  [Refresh Posts]            │
│                                         │
│  ──────────────────────────────────────│
│                                         │
│  Posts from API                         │
│                                         │
│  📝 sunt aut facere repellat...  [🗑]  │
│     quia et suscipit suscipit...       │
│                                         │
│  📝 qui est esse...              [🗑]  │
│     est rerum tempore vitae...         │
│                                         │
│  📝 ea molestias quasi...        [🗑]  │
│     et iusto sed quo iure...           │
│                                         │
└─────────────────────────────────────────┘
```

**Features:**

- Info banner explaining RTK Query
- Form to add new posts
- Refresh button (shows caching in action)
- List of posts from JSONPlaceholder API
- Delete button for each post
- Loading indicator when fetching
- Error display if API fails

---

## Top App Bar (Always Visible)

```
┌────────────────────────────────────────────────┐
│ 🚀 Redux Toolkit Advanced Features  Counter: 42│
└────────────────────────────────────────────────┘
```

**Features:**

- App title
- Live counter value in a chip (color changes with value)

---

## Dialog: Edit Todo

```
        ┌────────────────────┐
        │  Edit Todo    ✕    │
        ├────────────────────┤
        │                    │
        │  Todo:             │
        │  [Learn Redux...]  │
        │                    │
        │  [Cancel]  [Save]  │
        └────────────────────┘
```

**Features:**

- Text input with current todo text
- Cancel and Save buttons
- Closes on save or cancel

---

## Snackbar Notifications

```
┌──────────────────┐
│ ✓ Todo added     │
└──────────────────┘
```

Appears at bottom for 2 seconds after actions:

- "Todo added"
- "Todo updated"
- "Todo deleted"
- "Post added successfully!"
- "Post deleted!"

---

## Browser Console Output

```
🔥 Action dispatched: counter/increment
📦 Payload: undefined
🏪 Current state: { counter: {...}, todos: {...}, postsApi: {...} }
💾 Counter persisted to localStorage

🔥 Action dispatched: todos/addTodo
📦 Payload: { id: 1234, text: "New todo", ... }
🏪 Current state: { counter: {...}, todos: {...} }

⚠️ Slow action: todos/fetchTodos took 5.23ms
```

---

## Redux DevTools View

```
Actions                 State              Diff
───────                 ─────              ────
counter/increment       counter:           +1
  payload: undefined      value: 42
                          history: [41]

todos/addTodo          todos:              +1 item
  payload: {...}         items: [3]

postsApi/queries/...   postsApi:          cached
  status: fulfilled      queries: {...}
```

---

## Color Coding

**Counter:**

- 🟢 Green = Positive number
- 🔴 Red = Negative number
- ⚪ Gray = Zero

**Todos Priority:**

- 🔴 Red chip = High priority
- 🟠 Orange chip = Medium priority
- ⚪ Gray chip = Low priority

**Todos Status:**

- ✅ "Done" + strikethrough = Completed
- ⏳ "Pending" + normal text = Active

---

## Responsive Layout

All tabs use Material-UI's responsive grid:

- Mobile: Single column, stacked cards
- Tablet: 2-column stats, stacked lists
- Desktop: Full layout as shown

---

## Accessibility

✅ Keyboard navigation supported  
✅ ARIA labels on buttons  
✅ Focus indicators  
✅ Screen reader friendly  
✅ Color + text indicators (not color alone)

---

## Performance Indicators

Watch for these in console:

**Good:**

```
Action processed in 1.2ms
Selector memoized (no recalculation)
API call served from cache
```

**Needs Attention:**

```
⚠️ Slow action: X took 12.5ms
Multiple re-renders detected
Cache miss - fetching from API
```

---

## Animations

- Fade in when todo added
- Slide out when todo deleted
- Snackbar slide up from bottom
- Tab switch with fade
- Button ripple effects (MUI)

---

**Pro Tip:** Open 3 windows side by side:

1. App UI (http://localhost:5173)
2. Browser DevTools Console (F12)
3. Redux DevTools Extension

This gives you full visibility into:

- UI state
- Action flow
- Middleware logs
- State changes
