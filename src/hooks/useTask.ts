import { useContext } from "react";
import { TaskContext, type TTaskContext } from "../context/TaskContext";

export function useTasks(): TTaskContext {
    const context = useContext(TaskContext);

    if (!context) {
        throw new Error("useTask must be used within TaskProvider");
    }

    return context;
}
