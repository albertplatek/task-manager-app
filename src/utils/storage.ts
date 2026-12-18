import type { TTask } from "../types/task";

const STORAGE_KEY = "TASKS";

export function exportTasks(tasks: TTask[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    alert("Tasks saved succesfully");
}

export function loadTasks(): TTask[] {
    const data: unknown = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    );

    if (Array.isArray(data)) {
        return data as TTask[];
    }

    return [];
}
