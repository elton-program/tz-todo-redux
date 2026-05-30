import React, { useState } from "react";
import { useDeleteTodosMutation, useGetTodosQuery } from "./features/TodoSlice";
import Add from "./components/Add";
import Edit from "./components/Edit";
import "./App.css";
const App = () => {
  const [add, setAdd] = useState(false);
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [fullTodo, setFullTodo] = useState(null);
  const {
    data: todos,
    isError,
    isLoading,
    isSuccess,
    error,
  } = useGetTodosQuery();
  const [deleteTodo] = useDeleteTodosMutation();
  if (isLoading) return <h1>Loading........</h1>;
  if (isError) return <h1>{error.message}</h1>;
  if (isSuccess)
    return (
      <div className="box1">
        <div className="box2">
          <h1 className="text1">Todos</h1>
          <button className="btn1" onClick={() => setAdd(true)}>
            Create Todo
          </button>
        </div>

        {add ? <Add setAdd={setAdd} /> : null}
        {edit ? (
          <Edit setEdit={setEdit} todo={fullTodo} editId={editId} />
        ) : null}

        <div className="box3">
          {todos.map((todo) => (
            <div key={todo.id} className="box4">
              <h3 className="text2">{todo.id}</h3>
              <h3 className="text3">{todo.title}</h3>
              <h3 className="text4">
                Completed: {todo.completed ? "Yes" : "No"}
              </h3>

              <button
                className="btn2"
                onClick={() => {
                  deleteTodo(todo.id);
                }}
              >
                Delete
              </button>

              <button
                className="btn3"
                onClick={() => {
                  setEditId(todo.id);
                  setFullTodo(todo);
                  setEdit(true);
                }}
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    );
};

export default App;
