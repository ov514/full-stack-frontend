export default function Home() {
  const tasks = [
    "create project",
    "write documentation",
    "connect database",
    "develop API endpoints"
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task List</h1>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <input type="checkbox" /> {task}
          </li>
        ))}
      </ul>
    </div>
  );
}