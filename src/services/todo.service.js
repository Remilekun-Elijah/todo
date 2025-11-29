const BASE_URL = "https://todo-backend-oyu1.onrender.com";

export const getTodos = () => {
  return fetch(`${BASE_URL}/todo`);
};

export const createTodo = (todo) => {
  const payload = {
    name: todo,
    completed: false,
  };

  const option = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  return fetch(`${BASE_URL}/todo`, option);
};

export const deleteTodo = (todoId) => {
  const option = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  };

  return fetch(`${BASE_URL}/todo/${todoId}`, option);
};

export const deleteAllTodos = () => {
  const option = {
    method: "DELETE",
  };

  return fetch(`${BASE_URL}/todo`, option);
};

export const updateTodo = (todoId, payload) => {
  const option = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  return fetch(`${BASE_URL}/todo/${todoId}`, option);
};
