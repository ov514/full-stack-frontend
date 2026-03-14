"use client";

import { useEffect, useState } from "react";
import { getTasks } from "../lib/taskService";

type Task = {
  id: number;
  title: string;
  isCompleted: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    getTasks().then((data) => {
      setTasks(data);
    });
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Task List</h1>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.isCompleted}
              readOnly
            />
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}