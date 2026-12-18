
import { Pencil, Trash2 } from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {
    return (
        <div className="task-card">
            <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>
            </div>

            <p>{task.description || "No description provided."}</p>

            <div className="task-footer">
                <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                </span>

                <div className="task-actions">
                    <button onClick={() => onEdit(task)}>
                        <Pencil size={17} />
                    </button>

                    <button onClick={() => onDelete(task._id)}>
                        <Trash2 size={17} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
