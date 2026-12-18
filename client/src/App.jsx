
import { useEffect, useState } from "react";
import { Search, ClipboardList, Clock, CheckCircle2 } from "lucide-react";
import {
    deleteTask,
    getCurrentUser,
    getTasks,
    updateTask,
} from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import Login from "./components/Login";
import "./App.css";
import EditTaskModal from "./components/EditTaskModal";

function App() {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [editingTask, setEditingTask] = useState(null);
    const [tasksError, setTasksError] = useState("");
    const [actionError, setActionError] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [authMessage, setAuthMessage] = useState("");

    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
            setTasksError("");
            setActionError("");
            return true;
        } catch (error) {
            console.error("Failed to fetch tasks:", error);
            setTasksError("We couldn't load your tasks. Check your connection and try again.");
            return false;
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("devtrack_token")) return undefined;

        let isActive = true;
        let sessionVerified = false;

        getCurrentUser()
            .then(() => {
                if (!isActive) return null;
                sessionVerified = true;
                setIsLoggedIn(true);
                setAuthMessage("");
                return getTasks();
            })
            .then((response) => {
                if (isActive && response) {
                    setTasks(response.data);
                    setTasksError("");
                }
            })
            .catch((error) => {
                console.error("Failed to fetch tasks:", error);
                if (isActive) {
                    if (error.response?.status === 401) {
                        localStorage.removeItem("devtrack_token");
                        setIsLoggedIn(false);
                        setAuthMessage("Your session has expired. Please sign in again.");
                    } else if (sessionVerified) {
                        setIsLoggedIn(true);
                        setTasksError("We couldn't load your tasks. Check your connection and try again.");
                    } else {
                        setIsLoggedIn(false);
                        setAuthMessage("We couldn't verify your session. Check your connection and try again.");
                    }
                }
            });

        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => {
            setIsLoggedIn(false);
            setTasks([]);
            setTasksError("");
            setActionError("");
            setAuthMessage("Your session has expired. Please sign in again.");
        };

        window.addEventListener("devtrack:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("devtrack:unauthorized", handleUnauthorized);
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this task?")) return;

        try {
            await deleteTask(id);
            const refreshed = await fetchTasks();
            if (!refreshed) {
                setActionError("The task was deleted, but the list couldn't refresh. Reload to see the latest tasks.");
            }
        } catch (error) {
            console.error("Delete failed:", error);
            setActionError("We couldn't delete this task. Please try again.");
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
    };

    const handleSaveEdit = async (id, updatedTask) => {
        await updateTask(id, updatedTask);
        const refreshed = await fetchTasks();
        setEditingTask(null);
        if (!refreshed) {
            setActionError("Your changes were saved, but the task list couldn't refresh. Reload to see the latest tasks.");
        }
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter = filter === "All" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    const completed = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const inProgress = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;
    const pending = tasks.filter((task) => task.status === "Pending").length;
    const progressSegments = tasks.length === 0
        ? { completed: 0, inProgress: 0, pending: 0 }
        : {
            completed: (completed / tasks.length) * 100,
            inProgress: (inProgress / tasks.length) * 100,
            pending: (pending / tasks.length) * 100,
        };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const weeklyProductivity = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() - 6 + index);
        const count = tasks.filter((task) => {
            if (!task.createdAt) return false;
            const createdAt = new Date(task.createdAt);
            return createdAt.toDateString() === date.toDateString();
        }).length;

        return {
            label: date.toLocaleDateString(undefined, { weekday: "short" }),
            count,
        };
    });
    const maxProductivity = Math.max(...weeklyProductivity.map((day) => day.count), 1);
    const productivityPoints = weeklyProductivity
        .map((day, index) => {
            const x = 32 + index * 82;
            const y = 154 - (day.count / maxProductivity) * 108;
            return `${x},${y}`;
        })
        .join(" ");
    const productivityArea = `${productivityPoints} 524,160 32,160`;
    const maxStatusCount = Math.max(completed, inProgress, pending, 1);

    const handleAuthenticated = async (authData) => {
        localStorage.setItem("devtrack_token", authData.token);
        setAuthMessage("");
        setIsLoggedIn(true);
        await fetchTasks();
    };

    const handleLogout = () => {
        localStorage.removeItem("devtrack_token");
        setIsLoggedIn(false);
        setTasks([]);
        setTasksError("");
        setActionError("");
        setAuthMessage("");
    };

    if (!isLoggedIn) {
        return <Login onAuthenticated={handleAuthenticated} message={authMessage} />;
    }

    return (
        <div className="app-container">
            <header className="navbar">
                <h2>DevTrack</h2>
                <span>Task Management Workspace</span>
                <button type="button" className="logout-button" onClick={handleLogout}>
                    Log out
                </button>
            </header>

            <main className="dashboard">
                {(tasksError || actionError) && (
                    <div className="dashboard-feedback" role="alert">
                        <span>{actionError || tasksError}</span>
                        {tasksError && (
                            <button type="button" onClick={fetchTasks}>Try again</button>
                        )}
                    </div>
                )}
                <section className="welcome">
                    <div>
                        <h1>Project Dashboard</h1>
                        <p>Organize your work. Track your progress.</p>
                    </div>
                </section>

                <section className="stats">
                    <div className="stat-card total-stat">
                        <ClipboardList />
                        <h3>Total Tasks</h3>
                        <p>{tasks.length}</p>
                    </div>

                    <div className="stat-card completed-stat">
                        <CheckCircle2 />
                        <h3>Completed Tasks</h3>
                        <p>{completed}</p>
                    </div>

                    <div className="stat-card pending-stat">
                        <Clock />
                        <h3>Pending Tasks</h3>
                        <p>{pending}</p>
                    </div>
                </section>

                <section className="analytics-grid">
                    <article className="analytics-card completion-card">
                        <div className="analytics-heading">
                            <div>
                                <h2>Task completion</h2>
                                <p>Current breakdown by status</p>
                            </div>
                            <span>{tasks.length} total</span>
                        </div>
                        <div
                            className="segmented-progress"
                            role="img"
                            aria-label={`${completed} completed, ${inProgress} in progress, and ${pending} pending tasks`}
                        >
                            <div className="segment-completed" style={{ width: `${progressSegments.completed}%` }} />
                            <div className="segment-progress" style={{ width: `${progressSegments.inProgress}%` }} />
                            <div className="segment-pending" style={{ width: `${progressSegments.pending}%` }} />
                        </div>
                        <div className="progress-legend">
                            <span><i className="legend-green" />Completed <b>{completed}</b></span>
                            <span><i className="legend-yellow" />In progress <b>{inProgress}</b></span>
                            <span><i className="legend-red" />Pending <b>{pending}</b></span>
                        </div>
                    </article>

                    <article className="analytics-card performance-card">
                        <div className="analytics-heading">
                            <div>
                                <h2>Task performance</h2>
                                <p>Task counts by status</p>
                            </div>
                        </div>
                        <div className="performance-bars" role="img" aria-label="Task counts by status">
                            {[
                                { label: "Completed", count: completed, className: "bar-completed" },
                                { label: "In progress", count: inProgress, className: "bar-progress" },
                                { label: "Pending", count: pending, className: "bar-pending" },
                            ].map((item) => (
                                <div className="performance-row" key={item.label}>
                                    <span>{item.label}</span>
                                    <div className="performance-track">
                                        <div
                                            className={item.className}
                                            style={{ width: `${(item.count / maxStatusCount) * 100}%` }}
                                        />
                                    </div>
                                    <b>{item.count}</b>
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="analytics-card productivity-card">
                        <div className="analytics-heading">
                            <div>
                                <h2>Weekly productivity</h2>
                                <p>Tasks created over the last seven days</p>
                            </div>
                        </div>
                        <svg
                            className="productivity-chart"
                            viewBox="0 0 560 205"
                            role="img"
                            aria-label="Weekly task creation chart"
                        >
                            <defs>
                                <linearGradient id="productivity-fill" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#3978dc" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#3978dc" stopOpacity="0.01" />
                                </linearGradient>
                            </defs>
                            {[40, 80, 120, 160].map((y) => (
                                <line key={y} x1="32" x2="524" y1={y} y2={y} className="chart-gridline" />
                            ))}
                            <polygon points={productivityArea} fill="url(#productivity-fill)" />
                            <polyline points={productivityPoints} className="productivity-line" />
                            {weeklyProductivity.map((day, index) => {
                                const x = 32 + index * 82;
                                const y = 154 - (day.count / maxProductivity) * 108;
                                return (
                                    <g key={`${day.label}-${index}`}>
                                        <circle cx={x} cy={y} r="4.5" className="productivity-point" />
                                        <text x={x} y="190" textAnchor="middle" className="chart-label">{day.label}</text>
                                    </g>
                                );
                            })}
                        </svg>
                    </article>
                </section>

                <section className="workspace">
                    <div className="form-section">
                        <TaskForm onTaskAdded={fetchTasks} />
                    </div>

                    <div className="tasks-section">
                        <div className="section-heading">
                            <h2>My Tasks</h2>
                            <span>{filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}</span>
                        </div>

                        <div className="filters">
                            <div className="search-box">
                                <Search size={18} />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <select
                                aria-label="Filter tasks by status"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option value="All">All Tasks</option>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>

                        <div className="task-list">
                            {filteredTasks.length > 0 ? (
                                filteredTasks.map((task) => (
                                    <TaskCard
                                        key={task._id}
                                        task={task}
                                        onEdit={handleEdit}
                                        onDelete={handleDelete}
                                    />
                                ))
                            ) : (
                                <p className="empty-message">
                                    No tasks found. Add your first task!
                                </p>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            {editingTask && (
                <EditTaskModal
                    task={editingTask}
                    onClose={() => setEditingTask(null)}
                    onSave={handleSaveEdit}
                />
            )}
        </div>
    );
}

export default App;
