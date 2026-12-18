import { useState } from "react";
import { cathegories, priorities, type TCathegory, type TPriority, type TTask } from "../types/task";
import { useTasks } from "../hooks/useTask";

export default function TaskForm() {
    const [name, setName] = useState("");
    const [priority, setPriority] = useState<TPriority>("Medium");
    const [cathegory, setCathegory] = useState<TCathegory>("Home");

    const {addTask} = useTasks();

    function onAdd() {
        const task: TTask = {
            done: false,
            name,
            priority,
            cathegory
        };

        addTask(task);
    }

    return (
        <div className="task-form">
            <div className="task-form__header">
                <h1 className="task-form__title">TODO</h1>
            </div>

            <div className="task-form__fields">
                <div className="task-form__field">
                    <label className="task-form__label" htmlFor="task-name">
                        Task
                    </label>
                    <input
                        id="task-name"
                        className="task-form__input"
                        type="text"
                        placeholder="Task name"
                        onChange={({target}) => setName(target.value)}
                    />
                </div>

                <div className="task-form__field">
                    <label className="task-form__label" htmlFor="task-priority">
                        Priority
                    </label>
                    <select id="task-priority" className="task-form__select" onChange={({target}) => setPriority(target.value as TPriority)}>
                        {
                            priorities.map(p => <option value={p}>{p}</option>)
                        }
                    </select>
                </div>

                <div className="task-form__field">
                    <label className="task-form__label" htmlFor="task-cathegory">
                        Category
                    </label>
                    <select id="task-cathegory" className="task-form__select" onChange={({target}) => setCathegory(target.value as TCathegory)}>
                        {
                            cathegories.map(c => <option value={c}>{c}</option>)
                        }
                    </select>
                </div>
            </div>

            <div className="task-form__actions">
                <button
                    type="button"
                    className="task-form__add-button"
                    onClick={onAdd}
                >
                    Add
                </button>
            </div>
        </div>
    );
}
