import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import "../App.css";
export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/",
  }),
  tagTypes: ["Todos"],

  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => "todos",
      providesTags: ["Todos"],
    }),

    addTodos: builder.mutation({
      query: (newTodo) => ({
        url: "todos",
        method: "POST",
        body: newTodo,
      }),
      invalidatesTags: ["Todos"],
    }),

    deleteTodos: builder.mutation({
      query: (id) => ({
        url: `todos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),

    editTodos: builder.mutation({
      query: (todo) => ({
        url: `todos/${todo.id}`,
        method: "PUT",
        body: todo,
      }),
      invalidatesTags: ["Todos"],
    }),
  }),
});
export const {
  useAddTodosMutation,
  useDeleteTodosMutation,
  useEditTodosMutation,
  useGetTodosQuery,
} = todoApi;
