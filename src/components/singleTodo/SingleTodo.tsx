import React from "react";
import { Todo } from "../../model";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { MdFileDownloadDone } from "react-icons/md";

import "./index.css";
import TodoList from "../todolist/TodoList";

type Props = {
  todo: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

const SingleTodo = ({ todo, todos, setTodos }: Props) => {
  const [isedit, setIsedit] = React.useState<boolean>(false);
  const [editTodo, setEditTodo] = React.useState<string>(todo.todo);
  const handleDone = (id: number) => {
    console.log(":idid", id, todos);
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };
  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const handleEdit = (e: any, id: number) => {
    e.preventDefault();
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, todo: editTodo } : todo))
    );
    setIsedit(false);
  };

  return (
    <form className="single_todo" onSubmit={(e) => handleEdit(e, todo.id)}>
      {isedit ? (
        <input value={editTodo} onChange={(e) => setEditTodo(e.target.value)} />
      ) : todo.isDone ? (
        <s className="single_todo_text">{todo.todo}</s>
      ) : (
        <span className="single_todo_text">{todo.todo}</span>
      )}

      <div className="icons">
        <span
          className="icons"
          onClick={() => {
            if (!isedit && !todo.isDone) {
              setIsedit(true);
            }
          }}
        >
          <AiFillEdit />
        </span>
        <span className="icons" onClick={() => handleDone(todo.id)}>
          <MdFileDownloadDone />
        </span>
        <span className="icons" onClick={() => handleDelete(todo.id)}>
          <AiFillDelete />
        </span>
      </div>
    </form>
  );
};

export default SingleTodo;
