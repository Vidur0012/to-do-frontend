import {useEffect,useState} from "react";
import {
    Box,
    Grid,
    Paper,
    Typography,
    Card,
    CardContent
} from "@mui/material";
import {
    PieChart,
    Pie,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from "recharts";
import { getReports } from "../services/todoService";
import { toast } from "react-toastify";

const COLORS = ["#66BB6A","#FF7043",];

const Dashboard = () => {
    const [data, setData] = useState<any>({});

    const fetchReports = async () => {
        try {
            const resp = await getReports();
            setData(resp);
        } catch (error) {
            toast.error("Error fetching reports:");
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const {
        totalUsers,
        totalTodos,
        avgTasksPerUser,
        taskStatusDistribution,
        tasksAdded,
    } = data;

    // For Pie Chart (convert true/false to labels)
    const statusData = taskStatusDistribution?.map((item) => ({
        name: item._id ? "Completed" : "Pending",
        value: item.count,
    }));

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Admin Dashboard
            </Typography>

            {/* Top Stats Cards */}
            <Grid container spacing={3}>
                {[
                    { label: "Total Users", value: totalUsers },
                    { label: "Total Todos", value: totalTodos },
                    { label: "Avg Tasks/User", value: avgTasksPerUser },
                    { label: "Tasks (Last 7 Days)", value: tasksAdded?.last7Days },
                ].map((item, index) => (
                    <Grid key={index} item xs={12} sm={6} md={3}>
                        <Card sx={{ textAlign: "center", p: 2, boxShadow: 3 }}>
                            <CardContent>
                                <Typography variant="h6" color="textSecondary">
                                    {item.label}
                                </Typography>
                                <Typography variant="h5" fontWeight="bold">
                                    {item.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
                {/* Pie Chart */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 2, boxShadow: 3 }}>
                        <Typography variant="h6" fontWeight="bold" mb={2}>
                            Task Status Distribution
                        </Typography>
                        <ResponsiveContainer width={400} height={300}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    dataKey="value"
                                    label={({ name, percent }) =>
                                        `${name} ${(percent * 100).toFixed(0)}%`
                                    }
                                >
                                    {statusData?.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Last 7 Days vs Previous 7 Days */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2, boxShadow: 3 }}>
                        <Typography variant="h6" fontWeight="bold" mb={2}>
                            Tasks Added (This Week vs Last Week)
                        </Typography>
                        <Box>
                            <Typography>Last 7 Days: <strong>{tasksAdded?.last7Days}</strong></Typography>
                            <Typography>Previous 7 Days: <strong>{tasksAdded?.previous7Days}</strong></Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;
