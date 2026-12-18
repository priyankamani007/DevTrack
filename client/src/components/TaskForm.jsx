
import { useState } from "react";
import { createTask } from "../services/api";

function TaskForm({ onTaskAdded }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Please enter a task title.");
            return;
        }

        try {
            setError("");
            await createTask({
                title,
                description,
                priority
            });

            setTitle("");
            setDescription("");
            setPriority("Medium");

            onTaskAdded();
        } catch (error) {
            console.error("Error creating task:", error);
            setError("We couldn't create your task. Check your connection and try again.");
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>Add New Task</h2>

            {error && <p className="form-error" role="alert">{error}</p>}

            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <textarea
                placeholder="Enter task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
            </select>

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;
