import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div>
      <div>
        <b>Bài 2: Danh sách công việc: </b>
Nhập công việc vào ô input và bấm nút "Thêm". Danh sách công việc hiển thị bên dưới. Mỗi công việc là một component con nhận dữ liệu từ props.
      </div >
      <div style={{ padding: "20px" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Nhập công việc"
        />
        <button onClick={addTask}>Thêm</button>
        <ul>
          {tasks.map((t, i) => (
            <TodoItem key={i} text={t} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoList;
