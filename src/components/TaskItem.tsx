import { useState } from "react";
import { useTasks } from "../hooks/useTask";
import { cathegories, priorities, type TCathegory, type TPriority, type TTask } from "../types/task";

type TTaskItemProps = {
    index: number;
    task: TTask;
}

export default function TaskItem({index, task}: TTaskItemProps) {
    const {toggleTask, deleteTask, updateTask, tasks} = useTasks();

    const [editMode, setEditMode] = useState(false);

    const [name, setName] = useState(task.name);
    const [priority, setPriority] = useState<TPriority>(task.priority);
    const [cathegory, setCathegory] = useState<TCathegory>(task.cathegory);

    function save() {
        const t: TTask = {
            done: task.done,
            name,
            priority,
            cathegory
        };

        updateTask(index, t);
        setEditMode(false);
    }

    if (editMode) {
        return (
            <div className="task-item--editing">
                <div className="task-item--editing__field">
                    <label className="task-item--editing__label" htmlFor="task-name">
                        Task name
                    </label>
                    <input
                        id="task-name"
                        className="task-item--editing__input"
                        type="text"
                        placeholder="Task name"
                        onChange={({target}) => setName(target.value)}
                        value={name}
                    />
                </div>

                <div className="task-item--editing__row">
                    <div className="task-item--editing__field">
                        <label className="task-item--editing__label" htmlFor="task-priority">
                            Priority
                        </label>
                        <select
                            id="task-priority"
                            className="task-item--editing__select"
                            onChange={({target}) => setPriority(target.value as TPriority)}
                            value={priority}
                        >
                            {
                                priorities.map(p => <option key={p} value={p}>{p}</option>)
                            }
                        </select>
                    </div>

                    <div className="task-item--editing__field">
                        <label className="task-item--editing__label" htmlFor="task-cathegory">
                            Category
                        </label>
                        <select
                            id="task-cathegory"
                            className="task-item--editing__select"
                            onChange={({target}) => setCathegory(target.value as TCathegory)}
                            value={cathegory}
                        >
                            {
                                cathegories.map(c => <option key={c} value={c}>{c}</option>)
                            }
                        </select>
                    </div>
                </div>

                <div className="task-item--editing__actions">
                    <button
                        type="button"
                        className="task-item--editing__cancel"
                        onClick={() => setEditMode(false)}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className="task-item--editing__save"
                        onClick={save}
                    >
                        Save changes
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="task-item">
            <input
                type="checkbox"
                className="task-item__checkbox"
                checked={task.done}
                onClick={() => toggleTask(index)}
            />

            <div className="task-item__info">
                <span className={task.done ? "task-item__name task-item__name--done" : "task-item__name"}>
                    {task.name}
                </span>

                <div className="task-item__details">
                    <span className={`task-item__priority task-item__priority--${task.priority.toLowerCase()}`}>
                        {task.priority}
                    </span>

                    <span className="task-item__category">
                        {task.cathegory}
                    </span>
                </div>
            </div>


            <div className="task-item__actions">
                <button
                    type="button"
                    className="task-item__edit-btn"
                    onClick={() => setEditMode(true)}
                    aria-label="Edit task"
                >
                    Edit
                </button>
                <button
                    type="button"
                    className="task-item__delete"
                    onClick={() => deleteTask(index)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}
