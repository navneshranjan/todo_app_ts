import React from "react";
import "./App.css";
import InputFields from "./components/InputField/InputFields";
import { Todo } from "./model";

const App: React.FC = () => {
  const [todo, setTodo] = React.useState<string>("");
  const [todos, setTodos] = React.useState<Todo[]>([]);

  const handleAdd = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (todo) setTodos([...todos, { id: Date.now(), todo, isDone: false }]);
  };
  console.log("onAdd", todos);

  return (
    <>
      <div className="App">
        <span className="heading">Taskify</span>
        <InputFields todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
      </div>
    </>
  );
};

export default App;
