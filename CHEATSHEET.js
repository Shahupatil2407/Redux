// ==========================================
// REDUX TOOLKIT CHEAT SHEET
// ==========================================

// ==========================================
// 1. CREATE A SLICE (Basic)
// ==========================================
import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: { name: "", age: 0 },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload; // Immer makes this safe
    },
    incrementAge: (state) => {
      state.age += 1;
    },
  },
});

export const { setName, incrementAge } = userSlice.actions;
export default userSlice.reducer;

// ==========================================
// 2. ASYNC THUNK
// ==========================================
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUser = createAsyncThunk("user/fetchUser", async (userId) => {
  const response = await fetch(`/api/users/${userId}`);
  return response.json();
});

// Handle in slice:
extraReducers: (builder) => {
  builder
    .addCase(fetchUser.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUser.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    })
    .addCase(fetchUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
};

// ==========================================
// 3. MEMOIZED SELECTORS (Reselect)
// ==========================================
import { createSelector } from "reselect";

// Input selectors
const selectUsers = (state) => state.users;
const selectFilter = (state) => state.filter;

// Memoized selector
export const selectFilteredUsers = createSelector(
  [selectUsers, selectFilter],
  (users, filter) => {
    return users.filter((user) => user.name.includes(filter));
  }
);

// ==========================================
// 4. RTK QUERY API
// ==========================================
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.example.com" }),
  tagTypes: ["User", "Post"],
  endpoints: (builder) => ({
    // Query (GET)
    getUsers: builder.query({
      query: () => "/users",
      providesTags: ["User"],
    }),

    // Query with params
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
    }),

    // Mutation (POST)
    addUser: builder.mutation({
      query: (newUser) => ({
        url: "/users",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"], // Refetch users after add
    }),

    // Mutation (DELETE)
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useAddUserMutation,
  useDeleteUserMutation,
} = api;

// ==========================================
// 5. STORE CONFIGURATION
// ==========================================
import { configureStore } from "@reduxjs/toolkit";

// Basic store setup example
const basicStore = configureStore({
  reducer: {
    user: userReducer,
    posts: postsReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware).concat(customMiddleware),
  devTools: process.env.NODE_ENV !== "production",
});

// ==========================================
// 6. REDUX PERSIST
// ==========================================
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"], // Only persist user slice
};

const persistedReducer = persistReducer(persistConfig, userReducer);

// Store with persistence
const storeWithPersist = configureStore({
  reducer: {
    user: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

const persistor = persistStore(storeWithPersist);

// In main.jsx:
// <PersistGate loading={null} persistor={persistor}>
//   <App />
// </PersistGate>

// ==========================================
// 7. CUSTOM MIDDLEWARE
// ==========================================
import { createListenerMiddleware } from "@reduxjs/toolkit";

const loggerMiddleware = createListenerMiddleware();

loggerMiddleware.startListening({
  predicate: () => true, // All actions
  effect: (action, listenerApi) => {
    console.log("Action:", action.type);
    console.log("Payload:", action.payload);
  },
});

// Specific action listener
loggerMiddleware.startListening({
  actionCreator: setName,
  effect: (action, listenerApi) => {
    console.log("Name changed to:", action.payload);
  },
});

// ==========================================
// 8. USING IN COMPONENTS
// ==========================================
import { useSelector, useDispatch } from "react-redux";
import { increment, selectCount } from "./counterSlice";
import { useGetUsersQuery, useAddUserMutation } from "./api";

function MyComponent() {
  // Basic selector
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  // Memoized selector
  const filteredUsers = useSelector(selectFilteredUsers);

  // RTK Query
  const { data, isLoading, error } = useGetUsersQuery();
  const [addUser, { isLoading: isAdding }] = useAddUserMutation();

  const handleClick = () => {
    dispatch(increment());
  };

  const handleAddUser = async () => {
    try {
      await addUser({ name: "John" }).unwrap();
      console.log("User added!");
    } catch (err) {
      console.error("Failed:", err);
    }
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>

      {isLoading && <p>Loading...</p>}
      {data && data.map((user) => <div key={user.id}>{user.name}</div>)}

      <button onClick={handleAddUser} disabled={isAdding}>
        Add User
      </button>
    </div>
  );
}

// ==========================================
// 9. TYPESCRIPT TYPES (Convert to .ts file to use)
// ==========================================
// NOTE: These examples require TypeScript (.ts/.tsx files)
// This is a .js file, so these are just reference examples

/*
import { PayloadAction } from '@reduxjs/toolkit'
import { RootState, AppDispatch } from './store'
import { TypedUseSelectorHook } from 'react-redux'

interface UserState {
  name: string
  age: number
}

const userSliceTS = createSlice({
  name: 'user',
  initialState: { name: '', age: 0 } as UserState,
  reducers: {
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload
    },
  },
})

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
*/

// ==========================================
// 10. COMMON PATTERNS
// ==========================================

// Pattern: Undo/Redo
// Example initialState for undo/redo pattern:
/* 
const undoRedoInitialState = {
  value: 0,
  history: [],
  future: []
}
*/

// Pattern: Optimistic Updates (RTK Query)
addUser: builder.mutation({
  query: (user) => ({ url: "/users", method: "POST", body: user }),
  async onQueryStarted(user, { dispatch, queryFulfilled }) {
    // Optimistic update
    const patchResult = dispatch(
      api.util.updateQueryData("getUsers", undefined, (draft) => {
        draft.push({ ...user, id: "temp" });
      })
    );
    try {
      await queryFulfilled;
    } catch {
      patchResult.undo(); // Rollback on error
    }
  },
});

// Pattern: Debounce (with middleware)
loggerMiddleware.startListening({
  actionCreator: setSearchTerm,
  effect: async (action, listenerApi) => {
    listenerApi.cancelActiveListeners();
    await listenerApi.delay(300); // Debounce
    // Do search
  },
});

// Pattern: Computed Values
export const selectCompletedCount = createSelector(
  [selectTodos],
  (todos) => todos.filter((t) => t.completed).length
);

// Pattern: Entity Adapter (normalized state)
import { createEntityAdapter } from "@reduxjs/toolkit";

const usersAdapter = createEntityAdapter();
// Use adapter to create initial state
const usersInitialState = usersAdapter.getInitialState();

const usersSlice = createSlice({
  name: "users",
  initialState: usersInitialState,
  reducers: {
    userAdded: usersAdapter.addOne,
    usersReceived: usersAdapter.setAll,
    userUpdated: usersAdapter.updateOne,
    userRemoved: usersAdapter.removeOne,
  },
});

// Selectors
export const { selectAll: selectAllUsers, selectById: selectUserById } =
  usersAdapter.getSelectors((state) => state.users);

// ==========================================
// 11. TESTING
// ==========================================

// Test reducer
test("increment", () => {
  const result = counterSlice.reducer({ value: 0 }, increment());
  expect(result.value).toBe(1);
});

// Test selector
test("selectFilteredTodos", () => {
  const state = {
    todos: { items: [{ id: 1, text: "test", completed: false }] },
  };
  const result = selectFilteredTodos(state);
  expect(result).toHaveLength(1);
});

// ==========================================
// 12. BEST PRACTICES
// ==========================================

// ✅ DO:
// - Use createSlice for all state
// - Use RTK Query for API calls
// - Memoize expensive selectors
// - One slice per feature
// - Export selectors from slices

// ❌ DON'T:
// - Mutate state outside reducers
// - Put functions in state
// - Access state.x.y.z directly in components
// - Forget to handle loading/error states
// - Skip TypeScript types

// ==========================================
// 13. QUICK WINS
// ==========================================

// Auto-generate action types (done by createSlice)
// Immer for immutable updates (built-in)
// DevTools integration (automatic)
// Thunk middleware (included)
// Serializable check (warns you)

// ==========================================
// END CHEAT SHEET
// ==========================================
