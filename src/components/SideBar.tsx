import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box,
    Typography,
} from "@mui/material";
import type { Theme } from "@mui/material";
import { NavLink } from "react-router";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ChecklistIcon from '@mui/icons-material/Checklist';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { jwtDecode } from "jwt-decode";
const drawerWidth = 240;

const menuItems = [
    { label: "To-Dos", path: "", icon: <CalendarMonthIcon />, role: ["user", "admin"] },
    { label: "Completed", path: "/completed", icon: <ChecklistIcon />, role: ["user", "admin"] },
    { label: "Dashboard", path: "/admin/dashboard", icon: <DashboardIcon />, role: ["admin"] },
];

export default function Sidebar() {
    const token = localStorage.getItem("token");
    let role = null;

    if (token) {
        const decoded: any = jwtDecode(token);
        role = decoded.role; // e.g. "admin" or "user"
    }

    const filteredMenuItems = menuItems.filter(item => item.role.includes(role));
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                    borderRight: "1px solid #e0e0e0",
                },
            }}
        >
            <Box sx={{ p: 2 }}>
                <Typography variant="h6" fontWeight="bold">TASKS</Typography>
            </Box>

            {/* Upper Section */}
            <List>
                {filteredMenuItems.map((item, index) => (
                    <ListItemButton
                        key={index}
                        component={NavLink}
                        to={item.path}
                        sx={{
                            textDecoration: "none",
                            color: "inherit",
                            justifyContent: "flex-start",
                            // active class is added by NavLink; style it to look like a selected button
                            "&.active": (theme: Theme) => ({
                                backgroundColor: theme.palette.action.selected,
                            }),
                        }}
                    >
                        <ListItemIcon>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>
        </Drawer>
    );
}
