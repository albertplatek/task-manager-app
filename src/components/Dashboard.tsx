import { useEffect, useState } from "react";
import { useTasks } from "../hooks/useTask";
import { exportTasks } from "../utils/storage";

export default function Dashboard() {
    const [all, setAll] = useState<number>(0);
    const [done, setDone] = useState<number>(0);

    const {tasks} = useTasks();

    function getStats() {
        var d = 0;

        tasks.forEach(t => {
            if (t.done) d++;
        });

        setAll(tasks.length);
        setDone(d);
    }

    useEffect(getStats, [tasks]);

    const toDo = all - done;
    const progress = done / all * 100;

    return (
        <section className="dashboard">
            <div className="dashboard__header">
                <h2 className="dashboard__title">Dashboard</h2>
            </div>

            <div className="dashboard__stats">
                <div className="dashboard__stat">
                    <span className="dashboard__stat-value">{all}</span>
                    <span className="dashboard__stat-label">All</span>
                </div>

                <div className="dashboard__stat">
                    <span className="dashboard__stat-value">{done}</span>
                    <span className="dashboard__stat-label">Done</span>
                </div>

                <div className="dashboard__stat">
                    <span className="dashboard__stat-value">{toDo}</span>
                    <span className="dashboard__stat-label">To do</span>
                </div>
            </div>

            <div className="dashboard__progress">
                <div
                    className="dashboard__progress-bar"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <div className="dashboard__actions">
                <button
                    className="dashboard__export-button"
                    onClick={async () => await exportTasks(tasks)}
                >
                    Save
                </button>
            </div>
        </section>
    );
}
