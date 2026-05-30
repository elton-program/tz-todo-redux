import React, { useState } from "react";
import "../App.css";
import { useAddTodosMutation } from "../features/TodoSlice";
const Add = ({ setAdd }) => {
  const [form, setForm] = useState({
    title: "",
    completed: false,
  });
  const [todoAdd] = useAddTodosMutation();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    await todoAdd(form);
    setAdd(false);
  };
  return (
    <div className="box5">
      <div className="box6">
        <form onSubmit={handleSubmit} className="form1">
          <input
            className="input1"
            type="text"
            name="title"
            placeholder="title"
            onChange={handleChange}
          />

          <div className="box7">
            <button className="btn4" type="submit">
              Add
            </button>

            <button className="btn5" onClick={() => setAdd(false)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add;
