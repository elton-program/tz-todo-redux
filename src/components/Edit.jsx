import React, { useEffect, useState } from "react";
import "../App.css";
import { useEditTodosMutation } from "../features/TodoSlice";
const Edit = ({ setEdit, editId, todo }) => {
  const [formData, setFormData] = useState({
    id: editId,
    title: todo?.title,
    completed: todo?.completed,
  });
  useEffect(() => {
    if (todo) {
      setFormData({
        id: todo.id,
        title: todo.title,
        completed: todo.completed,
      });
    }
  }, [todo]);
  const [todoEdit] = useEditTodosMutation();

  const handleChange = (e) => {
    if (e.target.type === "checkbox") {
      setFormData({
        ...formData,
        [e.target.name]: e.target.checked,
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await todoEdit(formData);
    setEdit(false);
  };

  return (
    <div className="box8">
      <form className="form2" onSubmit={handleSubmit}>
        <input
          className="input2"
          onChange={handleChange}
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
        />

        <input
          className="input3"
          onChange={handleChange}
          type="checkbox"
          name="completed"
          checked={formData.completed}
        />

        <div className="box9">
          <button className="btn6">Save</button>

          <button type="button" className="btn7" onClick={() => setEdit(false)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
