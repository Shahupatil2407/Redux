import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  setStep,
  reset,
  undo,
  redo,
  selectCount,
  selectStep,
  selectCanUndo,
  selectCanRedo,
  selectCountStatus,
} from "./features/counter/counterSlice";
import {
  fetchTodos,
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  setFilter,
  setSearchTerm,
  setPriority,
  clearCompleted,
  selectFilteredTodos,
  selectTodosStatus,
  selectFilter,
  selectSearchTerm,
  selectTodosStats,
} from "./features/todos/todosSlice";
import {
  useGetPostsQuery,
  useAddPostMutation,
  useDeletePostMutation,
} from "./features/api/postsApi";

import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Chip,
  Card,
  CardContent,
  Grid,
  ToggleButtonGroup,
  ToggleButton,
  LinearProgress,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Divider,
  Badge,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import UndoIcon from "@mui/icons-material/Undo";
import RedoIcon from "@mui/icons-material/Redo";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function App() {
  // Counter selectors
  const count = useSelector(selectCount);
  const step = useSelector(selectStep);
  const canUndo = useSelector(selectCanUndo);
  const canRedo = useSelector(selectCanRedo);
  const countStatus = useSelector(selectCountStatus);

  // Todos selectors
  const filteredTodos = useSelector(selectFilteredTodos);
  const todosStatus = useSelector(selectTodosStatus);
  const filter = useSelector(selectFilter);
  const searchTerm = useSelector(selectSearchTerm);
  const todosStats = useSelector(selectTodosStats);

  // RTK Query
  const { data: posts, isLoading, error, refetch } = useGetPostsQuery();
  const [addPost] = useAddPostMutation();
  const [deletePost] = useDeletePostMutation();

  const dispatch = useDispatch();

  // Local state
  const [text, setText] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [snack, setSnack] = useState("");
  const [tabValue, setTabValue] = useState(0);
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");

  useEffect(() => {
    if (todosStatus === "idle") dispatch(fetchTodos());
  }, [todosStatus, dispatch]);

  // Counter handlers
  const onStepChange = (e) => {
    const val = parseInt(e.target.value) || 1;
    dispatch(setStep(val));
  };

  // Todo handlers
  const onAdd = () => {
    if (!text.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      priority: "medium",
    };
    dispatch(addTodo(newTodo));
    setText("");
    setSnack("Todo added");
  };

  const onEditOpen = (todo) => {
    setEditing(todo);
    setEditOpen(true);
  };

  const onEditSave = () => {
    dispatch(editTodo({ id: editing.id, text: editing.text }));
    setEditOpen(false);
    setSnack("Todo updated");
  };

  const onDelete = (id) => {
    dispatch(deleteTodo(id));
    setSnack("Todo deleted");
  };

  const onPriorityChange = (id, priority) => {
    dispatch(setPriority({ id, priority }));
  };

  // RTK Query handlers
  const handleAddPost = async () => {
    if (!postTitle.trim() || !postBody.trim()) return;
    try {
      await addPost({
        title: postTitle,
        body: postBody,
        userId: 1,
      }).unwrap();
      setPostTitle("");
      setPostBody("");
      setSnack("Post added successfully!");
    } catch (err) {
      setSnack("Failed to add post");
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await deletePost(id).unwrap();
      setSnack("Post deleted!");
    } catch (err) {
      setSnack("Failed to delete post");
    }
  };

  const getCountColor = () => {
    if (countStatus === "positive") return "success";
    if (countStatus === "negative") return "error";
    return "default";
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🚀 Redux Toolkit Advanced Features
          </Typography>
          <Chip
            label={`Counter: ${count}`}
            color={getCountColor()}
            sx={{ fontWeight: "bold" }}
          />
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3 }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab label="Counter & Undo/Redo" />
          <Tab label="Advanced Todos" />
          <Tab label="RTK Query API" />
        </Tabs>

        {/* Tab 1: Counter with Undo/Redo */}
        {tabValue === 0 && (
          <Box sx={{ mt: 3 }}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Counter with Undo/Redo
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    mt: 2,
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    variant="contained"
                    onClick={() => dispatch(decrement())}
                  >
                    -
                  </Button>
                  <Typography variant="h3" color={getCountColor()}>
                    {count}
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => dispatch(increment())}
                  >
                    +
                  </Button>
                  <Button onClick={() => dispatch(incrementByAmount(5))}>
                    +5
                  </Button>
                  <Button
                    onClick={() => dispatch(incrementByAmount(10))}
                    variant="outlined"
                  >
                    +10
                  </Button>
                </Box>

                <Box sx={{ mt: 3 }}>
                  <TextField
                    label="Step Size"
                    type="number"
                    value={step}
                    onChange={onStepChange}
                    size="small"
                    sx={{ mr: 2 }}
                  />
                  <Chip label={`Step: ${step}`} color="primary" />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  <Button
                    startIcon={<UndoIcon />}
                    disabled={!canUndo}
                    onClick={() => dispatch(undo())}
                    variant="outlined"
                  >
                    Undo
                  </Button>
                  <Button
                    startIcon={<RedoIcon />}
                    disabled={!canRedo}
                    onClick={() => dispatch(redo())}
                    variant="outlined"
                  >
                    Redo
                  </Button>
                  <Button
                    startIcon={<RestartAltIcon />}
                    onClick={() => dispatch(reset())}
                    variant="outlined"
                    color="error"
                  >
                    Reset
                  </Button>
                </Box>

                <Alert severity="info" sx={{ mt: 2 }}>
                  💡 Try incrementing/decrementing, then use Undo/Redo to travel
                  through history! Counter value persists in localStorage.
                </Alert>
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Tab 2: Advanced Todos */}
        {tabValue === 1 && (
          <Box sx={{ mt: 3 }}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Advanced Todos with Filters & Search
                </Typography>

                {/* Stats */}
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={3}>
                    <Paper sx={{ p: 2, textAlign: "center" }}>
                      <Typography variant="h4">{todosStats.total}</Typography>
                      <Typography variant="body2">Total</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={3}>
                    <Paper sx={{ p: 2, textAlign: "center" }}>
                      <Typography variant="h4" color="success.main">
                        {todosStats.completed}
                      </Typography>
                      <Typography variant="body2">Completed</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={3}>
                    <Paper sx={{ p: 2, textAlign: "center" }}>
                      <Typography variant="h4" color="warning.main">
                        {todosStats.active}
                      </Typography>
                      <Typography variant="body2">Active</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={3}>
                    <Paper sx={{ p: 2, textAlign: "center" }}>
                      <Typography variant="h4" color="error.main">
                        {todosStats.highPriority}
                      </Typography>
                      <Typography variant="body2">High Priority</Typography>
                    </Paper>
                  </Grid>
                </Grid>

                {/* Add Todo */}
                <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                  <TextField
                    label="New todo"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && onAdd()}
                    size="small"
                    fullWidth
                  />
                  <Button variant="contained" onClick={onAdd}>
                    Add
                  </Button>
                </Box>

                {/* Search & Filter */}
                <Box sx={{ display: "flex", gap: 2, mb: 2, alignItems: "center" }}>
                  <TextField
                    label="Search"
                    value={searchTerm}
                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                    size="small"
                    InputProps={{
                      startAdornment: <SearchIcon sx={{ mr: 1, color: "action.active" }} />,
                    }}
                    sx={{ flexGrow: 1 }}
                  />
                  <ToggleButtonGroup
                    value={filter}
                    exclusive
                    onChange={(e, val) => val && dispatch(setFilter(val))}
                    size="small"
                  >
                    <ToggleButton value="all">All</ToggleButton>
                    <ToggleButton value="active">Active</ToggleButton>
                    <ToggleButton value="completed">Completed</ToggleButton>
                  </ToggleButtonGroup>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => dispatch(clearCompleted())}
                    size="small"
                  >
                    Clear Completed
                  </Button>
                </Box>

                {todosStatus === "loading" && <LinearProgress />}

                <List>
                  {filteredTodos.map((t) => (
                    <ListItem
                      key={t.id}
                      secondaryAction={
                        <>
                          <FormControl size="small" sx={{ minWidth: 100, mr: 1 }}>
                            <Select
                              value={t.priority}
                              onChange={(e) =>
                                onPriorityChange(t.id, e.target.value)
                              }
                              size="small"
                            >
                              <MenuItem value="low">Low</MenuItem>
                              <MenuItem value="medium">Medium</MenuItem>
                              <MenuItem value="high">High</MenuItem>
                            </Select>
                          </FormControl>
                          <IconButton
                            edge="end"
                            aria-label="edit"
                            onClick={() => onEditOpen(t)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            edge="end"
                            aria-label="delete"
                            onClick={() => onDelete(t.id)}
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </>
                      }
                      sx={{
                        bgcolor: t.completed ? "action.hover" : "background.paper",
                        mb: 1,
                        borderRadius: 1,
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              cursor: "pointer",
                            }}
                            onClick={() => dispatch(toggleTodo(t.id))}
                          >
                            <Typography
                              sx={{
                                textDecoration: t.completed
                                  ? "line-through"
                                  : "none",
                              }}
                            >
                              {t.text}
                            </Typography>
                            <Chip
                              label={t.priority}
                              size="small"
                              color={
                                t.priority === "high"
                                  ? "error"
                                  : t.priority === "medium"
                                  ? "warning"
                                  : "default"
                              }
                            />
                          </Box>
                        }
                        secondary={t.completed ? "✅ Done" : "⏳ Pending"}
                      />
                    </ListItem>
                  ))}
                </List>

                {filteredTodos.length === 0 && (
                  <Alert severity="info">
                    No todos found. Add one or adjust your filter!
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Tab 3: RTK Query */}
        {tabValue === 2 && (
          <Box sx={{ mt: 3 }}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  RTK Query - API Integration
                </Typography>

                <Alert severity="success" sx={{ mb: 2 }}>
                  🚀 RTK Query handles caching, loading states, and refetching
                  automatically!
                </Alert>

                {/* Add Post Form */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Add New Post
                  </Typography>
                  <TextField
                    label="Title"
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    fullWidth
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <TextField
                    label="Body"
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                    fullWidth
                    multiline
                    rows={2}
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                      variant="contained"
                      onClick={handleAddPost}
                      disabled={!postTitle.trim() || !postBody.trim()}
                    >
                      Add Post
                    </Button>
                    <Button variant="outlined" onClick={() => refetch()}>
                      Refresh Posts
                    </Button>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Posts List */}
                <Typography variant="h6" gutterBottom>
                  Posts from API
                </Typography>

                {isLoading && <LinearProgress />}
                {error && (
                  <Alert severity="error">Error loading posts: {error.error}</Alert>
                )}

                <List>
                  {posts?.map((post) => (
                    <ListItem
                      key={post.id}
                      secondaryAction={
                        <IconButton
                          edge="end"
                          aria-label="delete"
                          onClick={() => handleDeletePost(post.id)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      }
                      sx={{ mb: 1, bgcolor: "action.hover", borderRadius: 1 }}
                    >
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="bold">
                            {post.title}
                          </Typography>
                        }
                        secondary={post.body}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Box>
        )}
      </Container>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth>
        <DialogTitle>Edit Todo</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            value={editing?.text ?? ""}
            onChange={(e) =>
              setEditing((s) => ({ ...s, text: e.target.value }))
            }
            label="Todo"
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={onEditSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={!!snack}
        autoHideDuration={2000}
        onClose={() => setSnack("")}
        message={snack}
      />
    </>
  );
}
