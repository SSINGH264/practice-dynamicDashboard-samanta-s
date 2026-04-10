const TaskList = () => {
    const tasks = [
        {taskName: "Bake Chocolate Cake", completed: true},
        {taskName: "Make Frosting", completed: true},
        {taskName: "Frost Cake", completed: false},
        {taskName: "Decorate Cake", completed: false},
        {taskName: "Eat The Delicious Cake You Baked!", completed: false},
    ];

    return (
        <ul className="tasks">
            {tasks.map((task) => (
                <li>
                {task.taskName} {task.completed ? "✅" : "❌"}
                </li>
            ))}
            </ul>
        );
        };

export default TaskList;