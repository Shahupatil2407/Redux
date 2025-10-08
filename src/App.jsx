import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  selectCount,
} from "./features/counter/counterSlice";
import {
  fetchTodos,
  addTodo,
  toggleTodo,
  editTodo,
  selectTodos,
  selectTodosStatus,
} from "./features/todos/todosSlice";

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
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

export default function App() {
  const count = useSelector(selectCount);
  const todos = useSelector(selectTodos);
  const todosStatus = useSelector(selectTodosStatus);
  const dispatch = useDispatch();

  const [text, setText] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [snack, setSnack] = useState("");

  useEffect(() => {
    if (todosStatus === "idle") dispatch(fetchTodos());
  }, [todosStatus, dispatch]);

  const onAdd = () => {
    if (!text.trim()) return;
    const newTodo = { id: Date.now(), text: text.trim(), completed: false };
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

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Redux Toolkit — MUI Interactive</Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5">Counter</Typography>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center", mt: 1 }}>
            <Button variant="contained" onClick={() => dispatch(decrement())}>
              -
            </Button>
            <Typography>{count}</Typography>
            <Button variant="contained" onClick={() => dispatch(increment())}>
              +
            </Button>
            <Button onClick={() => dispatch(incrementByAmount(5))}>+5</Button>
          </Box>
        </Box>

        <Box>
          <Typography variant="h5">Todos</Typography>
          <Box sx={{ display: "flex", gap: 2, mt: 1, mb: 2 }}>
            <TextField
              label="New todo"
              value={text}
              onChange={(e) => setText(e.target.value)}
              size="small"
            />
            <Button variant="contained" onClick={onAdd}>
              Add
            </Button>
          </Box>

          {todosStatus === "loading" && <Typography>Loading...</Typography>}

          <List>
            {todos.map((t) => (
              <ListItem
                key={t.id}
                secondaryAction={
                  <>
                    <IconButton
                      edge="end"
                      aria-label="edit"
                      onClick={() => onEditOpen(t)}
                    >
                      <EditIcon />
                    </IconButton>
                  </>
                }
                button
                onClick={() => dispatch(toggleTodo(t.id))}
              >
                <ListItemText
                  primary={t.text}
                  secondary={t.completed ? "Done" : "Pending"}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Container>

      <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
        <DialogTitle>Edit Todo</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            value={editing?.text ?? ""}
            onChange={(e) =>
              setEditing((s) => ({ ...s, text: e.target.value }))
            }
            label="Todo"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={onEditSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!snack}
        autoHideDuration={2000}
        onClose={() => setSnack("")}
        message={snack}
      />
    </>
  );
}
