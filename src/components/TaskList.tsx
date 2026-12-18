import { useTasks } from "../hooks/useTask";
import TaskItem from "./TaskItem"

export default function TaskList() {
    const {tasks} = useTasks();

    return (
        <div className="task-list">
            {
                tasks.map((task, index) => (
                    <TaskItem key={index} index={index} task={task} />
                ))
            }
        </div>
    );
}
