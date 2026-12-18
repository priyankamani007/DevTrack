import { useState } from "react";
import { X } from "lucide-react";

function EditTaskModal({ task, onClose, onSave }) {
    const [form, setForm] = useState({
        title: task.title ?? "",
        description: task.description ?? "",
        priority: task.priority ?? "Medium",
        status: task.status ?? "Pending",
    });
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
        if (name === "title" && value.trim()) setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!form.title.trim()) {
            setError("Please enter a task title.");
            return;
        }

        setSaving(true);
        setError("");
        try {
            await onSave(task._id, { ...form, title: form.title.trim() });
        } catch (saveError) {
            setError(saveError.response?.data?.message || "Unable to update this task. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <section
                className="edit-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-task-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2 id="edit-task-title">Edit Task</h2>
                        <p>Update the details and status of this task.</p>
                    </div>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close edit task dialog"
                        disabled={saving}
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="edit-task-title-input">Task Title</label>
                    <input
                        id="edit-task-title-input"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        required
                        autoFocus
                    />

                    <label htmlFor="edit-task-description">Description</label>
                    <textarea
                        id="edit-task-description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <div className="edit-modal-fields">
                        <div>
                            <label htmlFor="edit-task-priority">Priority</label>
                            <select
                                id="edit-task-priority"
                                name="priority"
                                value={form.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="edit-task-status">Status</label>
                            <select
                                id="edit-task-status"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    {error && <p className="edit-modal-error" role="alert">{error}</p>}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="save-btn" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default EditTaskModal;
