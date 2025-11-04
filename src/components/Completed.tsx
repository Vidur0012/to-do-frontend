import { useEffect, useState } from "react";
import {
    Box,
    Checkbox,
    IconButton,
    TextField,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Divider,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ToDoModal from "./ToDoModal"
import { addToDo, deleteToDo, getToDos, toggleStatusToDo, updateToDo } from "../services/todoService";
import { toast } from "react-toastify";

export interface IToDo {
    _id: string;
    title: string;
    //   date: string;
    status: boolean;
    category?: string;
    priority?: string;
    dueDate?: Date | null;
    completedAt?: Date | null;
}

const CompletedToDos = () => {
    const [todos, setTodos] = useState<IToDo[]>([]);
    const [openModal, setOpenModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [formData, setFormData] = useState<IToDo | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData!, [name]: value });
    };

    // Toggle todo completion
    const handleToggle = async (id: string, status: boolean) => {
        try {
            await toggleStatusToDo(id, status);
            setTodos((prev) =>
                prev.map((todo) =>
                    todo._id === id ? { ...todo, status: !todo.status } : todo
                )
            );
        } catch (err) {
            toast.error("Error toggling todo status");
        }
    };
    // Save (Add or Update)
    const handleSaveTodo = async () => {
        try {
            if (!formData)
                return;
            if (formData._id) {
                await updateToDo(formData);
            } else {
                await addToDo(formData);
            }
            fetchTodos();
            setFormData(null);
            setOpenModal(false);
        } catch (err) {
            toast.error("Error saving todo");
        }
    };

    // Delete todo
    const handleDelete = async (id: string) => {
        try {
            await deleteToDo(id);
            setTodos((prev) => prev.filter((todo) => todo._id !== id));
        } catch (err: Error) {
            toast.error("Error deleting todo");
        }
    };
    // Open Edit Modal
    const handleEditTodo = (todo: IToDo) => {
        setFormData(todo);
        setOpenModal(true);
    };

    const fetchTodos = async () => {
        setTodos([]); // reset
        try {
            const data = await getToDos(true);
            setTodos(data); // assuming backend returns an array of todos
        } catch (error) {
            toast.error("Error fetching todos");
        }
    };

    // Filter todos by search title
    const filteredTodos = todos.filter((todo) =>
        todo.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <Box sx={{ width: "100%", maxWidth: 800, margin: "auto", mt: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                    Completed Tasks
                </Typography>
            </Box>
            {/* Search Bar */}
            <TextField
                fullWidth
                variant="outlined"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ mb: 3, backgroundColor: "#f7f7f7", borderRadius: 2 }}
            />

            {/* Todo List */}
            <List>
                {filteredTodos.length > 0 ? (
                    filteredTodos.map((todo) => (
                        <Box key={todo._id}>
                            <ListItem sx={{ display: "flex", alignItems: "flex-start" }}>
                                <Checkbox
                                    checked={todo.status}
                                    onChange={() => handleToggle(todo._id, todo.status)}
                                    sx={{ mr: 1 }}
                                />

                                {/* Task Text + Date Info */}
                                <ListItemText
                                    primary={todo.title}
                                    secondary={todo.status && todo.completedAt && (
                                        <Typography variant="body2" sx={{ color: "green" }}>
                                            Completed on: {new Date(todo.completedAt).toLocaleDateString()}
                                        </Typography>
                                    )}
                                   
                                />

                                {/* Edit & Delete Actions */}
                                <ListItemSecondaryAction>
                                    <IconButton color="primary" onClick={() => handleEditTodo(todo)}>
                                        <EditIcon />
                                    </IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(todo._id)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                        </Box>
                    ))
                ) : (
                    <Typography variant="body1" sx={{ textAlign: "center", color: "gray", mt: 2 }}>
                        No matching tasks found.
                    </Typography>
                )}
            </List>
            {formData && openModal &&
                <ToDoModal
                    open={openModal}
                    handleClose={() => setOpenModal(false)}
                    handleSave={handleSaveTodo}
                    formData={formData}
                    handleChange={handleChange}
                />
            }
        </Box>
    );
};

export default CompletedToDos;
