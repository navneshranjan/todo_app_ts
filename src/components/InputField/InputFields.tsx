import React, { FC } from "react";
import "./index.css";

interface inputFieldProps {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e: React.SyntheticEvent) => void;
}

const InputFields = ({ todo, setTodo, handleAdd }: inputFieldProps) => {
  return (
    <form className="input" onSubmit={handleAdd}>
      <input
        type="text"
        className="input_box"
        placeholder="Enter your task"
        value={todo}
        onChange={(e) => {
          setTodo(e.target.value);
        }}
      />
      <button className="input_submit" type="submit">
        Go
      </button>
    </form>
  );
};

export default InputFields;
