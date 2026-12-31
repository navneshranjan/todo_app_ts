import React from "react";
import "./App.css";
import InputFields from "./components/InputField/InputFields";
import TodoList from "./components/todolist/TodoList";
import { Todo } from "./model";

const App: React.FC = () => {
  const [todo, setTodo] = React.useState<string>("");
  const [todos, setTodos] = React.useState<Todo[]>([]);

  const handleAdd = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (todo) setTodos([...todos, { id: Date.now(), todo, isDone: false }]);
    setTodo("");
  };

  return (
    <>
      <div className="App">
        <span className="heading">Taskify</span>
        <InputFields todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
        <TodoList todos={todos} setTodos={setTodos} />
      </div>
    </>
  );
};

export default App;
