import { useEffect, useState } from "react";
export default function Home() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    (async () => {
      const res = await fetch(
        "https://todos-server-iqy4.onrender.com/api/todos"
      );
      if (!res.ok) throw new Error("http Error");
      console.log("res", res);
      const data = await res.json();
      setTodos(data);
    })();
  }, []);
  return (
    <div>
      {JSON.stringify(todos)}
      {/* {todos.map((todo) => (
        <div key={todo.id}>{JSON.stringify(todos)}</div>
      ))} */}
    </div>
  );
}
