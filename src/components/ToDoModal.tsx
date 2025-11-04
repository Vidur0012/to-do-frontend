import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  MenuItem,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);

import type { IToDo } from "./Todos";
import { category_options, priority_options } from "../utils/constants";

interface TodoModalProps {
  open: boolean;
  handleClose: () => void;
  handleSave: (todo: IToDo) => void;
  formData: IToDo;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const TodoModal: React.FC<TodoModalProps> = ({
  open,
  handleClose,
  handleSave,
  formData,
  handleChange
}) => {

  const handleCategoryChange = (
    event: React.MouseEvent<HTMLElement>,
    newCategory: string
  ) => {
    handleChange({ target: { name: "category", value: newCategory } } as React.ChangeEvent<HTMLInputElement>);
  };
  const handleDueDateChange = (
    newValue: any
  ) => {
    handleChange({ target: { name: "dueDate", value: newValue ? newValue.local().toDate() : null } } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>{formData._id ? "Edit Task" : "Add Task"}</DialogTitle>
      <DialogContent>
        {/* Title */}
        <TextField
          label="What are you up to?"
          placeholder="Brief text for what you want to accomplish"
          name="title"
          fullWidth
          value={formData.title}
          onChange={handleChange}
          sx={{ my: 2 }}
        />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Pick a date"
            value={formData.dueDate ? dayjs(formData.dueDate).local() : null}
            onChange={handleDueDateChange}
            // common options:
            format="DD-MMM-YYYY"
            disablePast
            minDate={dayjs().subtract(1, "year")}
            maxDate={dayjs().add(1, "year")}
            slotProps={{
              textField: {
                fullWidth: true,
                size: "small",
                // helperText: value ? value.format("dddd") : " ",
              },
            }}
          />
        </LocalizationProvider>
        {/* Due Date */}
        {/* <TextField
          label="When do you want to complete it?"
          type="date"
          name="dueDate"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={"25-Nov-2025"}
          onChange={handleChange}
          sx={{ my: 2 }}
        /> */}

        {/* Category */}
        <label>Tags</label>
        <ToggleButtonGroup
          value={formData.category}
          exclusive
          onChange={handleCategoryChange}
          sx={{ mt: 1, mb: 2 }}
        >
        {category_options.map((option) => (
          <ToggleButton key={option.value} value={option.value}>
            {option.label}
          </ToggleButton>
        ))}
        </ToggleButtonGroup>

        {/* Priority */}
        <TextField
          label="Priority"
          name="priority"
          select
          fullWidth
          value={formData.priority}
          onChange={handleChange}
          sx={{ my: 2 }}
        >
          {priority_options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TodoModal;
