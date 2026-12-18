import { createContext, useState } from "react";
import type { TTask } from "../types/task";
import { loadTasks } from "../utils/storage";

export type TTaskContext =  {
    tasks: TTask[];

    addTask: (task: TTask) => void;
    deleteTask: (index: number) => void;
    updateTask: (index: number, data: TTask) => void;
    toggleTask: (index: number) => void
};

type TTaskProviderProps = {
    children: React.ReactNode;
}

export const TaskContext = createContext<TTaskContext | null>(null);

export default function TaskProvider({children}: TTaskProviderProps) {
    const [tasks, setTasks] = useState<TTask[]>(loadTasks());

    function addTask(task: TTask) {
        setTasks(prev => [...prev, task]);
    }

    function deleteTask(index: number) {
        setTasks(prev =>
            prev.filter((_, i) => i != index)
        );
    }

    function updateTask(index: number, data: TTask) {
        setTasks(prev =>
            prev.map((task, i) =>
                i === index ? data : task
            )
        );
    }

    function toggleTask(index: number) {
        setTasks(prev =>
            prev.map((task, i) =>
                i === index ? { ...task, done: !task.done } : task
            )
        );
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
                updateTask,
                toggleTask
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}
