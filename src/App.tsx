import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskProvider from "./context/TaskContext";
import { useTasks } from "./hooks/useTask";

function TaskBoard() {
    return (
        <div className="app">
            <main className="app__tasks">
                <TaskForm />
                <TaskList />
            </main>

            <aside className="app__dashboard">
                <Dashboard />
            </aside>
        </div>
    );
}

function App() {
    return (
        <TaskProvider>
            <TaskBoard />
        </TaskProvider>
    );
}

export default App
